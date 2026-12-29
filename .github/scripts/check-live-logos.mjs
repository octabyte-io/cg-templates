// Checks that every logo a packed catalogue names is live, exactly as a Cloudgate install
// fetches it (cloudgate ADR-0099): 200 with no redirect, the content type, the size and the
// sha256 of the file. An install that meets a logo it can't fetch shows a generic icon, so
// a catalogue is released only once this passes.
//
// Usage: node check-live-logos.mjs <catalogue.json> <logo address, ending in />
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';

const [indexFile, address] = process.argv.slice(2);
if (!indexFile || !address?.endsWith('/')) {
  console.error('Usage: node check-live-logos.mjs <catalogue.json> <logo address, ending in />');
  process.exit(2);
}

// A deploy takes a moment to reach every Pages edge, and Pages may keep a 404 for ten minutes.
const PASSES = 12;
const WAIT_MS = Number(process.env.WAIT_MS ?? 60_000);
const AT_ONCE = 8;
const MEDIA_TYPES = { svg: 'image/svg+xml', png: 'image/png' };

const index = JSON.parse(readFileSync(indexFile, 'utf8'));
if (index.format !== 3 || !index.templates?.length) {
  console.error(`${indexFile} is not a format-3 catalogue with templates in it.`);
  process.exit(1);
}

/** Why the logo is not live, or null when it is. */
async function problem({ sha256, size, type }) {
  try {
    const response = await fetch(`${address}${sha256}.${type}`, {
      redirect: 'manual',
      signal: AbortSignal.timeout(10_000),
    });
    const bytes = Buffer.from(await response.arrayBuffer());
    if (response.status !== 200) return `HTTP ${response.status}`;
    const served = response.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
    if (served !== MEDIA_TYPES[type]) return `served as ${served}`;
    if (bytes.length !== size) return `${bytes.length} bytes, not ${size}`;
    if (createHash('sha256').update(bytes).digest('hex') !== sha256) return 'another sha256';
    return null;
  } catch (error) {
    return error.message;
  }
}

let missing = [...new Map(index.templates.map(({ id, logo }) => [logo.sha256, { id, logo }])).values()];
const total = missing.length;
for (let pass = 1; ; pass++) {
  const queue = missing;
  const failed = [];
  let next = 0;
  await Promise.all(
    Array.from({ length: AT_ONCE }, async () => {
      while (next < queue.length) {
        const one = queue[next++];
        const why = await problem(one.logo);
        if (why) failed.push({ ...one, why });
      }
    }),
  );
  missing = failed;
  if (missing.length === 0) break;
  console.log(`Pass ${pass}: ${missing.length} of ${total} logos are not live yet.`);
  if (pass === PASSES) {
    for (const { id, logo, why } of missing) console.error(`✗ ${id}: ${logo.sha256}.${logo.type}: ${why}`);
    process.exit(1);
  }
  await sleep(WAIT_MS);
}
console.log(`✓ All ${total} logos are live at ${address}`);
