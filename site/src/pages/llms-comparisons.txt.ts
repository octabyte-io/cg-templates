import type { APIRoute } from 'astro';
import { isSample } from '../lib/catalogue';
import { comparisons } from '../lib/compare';
import { SAMPLE_NOTE } from '../lib/machine';
import { absolute, SITE_NAME } from '../lib/site';

/** Every compare page, one line each: the list `llms.txt` links to. */
export const GET: APIRoute = () => {
  const compared = comparisons();
  const out = [
    `# ${SITE_NAME}: comparisons`,
    '',
    `> ${compared.length} side-by-side comparisons of an app in this directory and the tool it replaces or is weighed against. Each page has a Markdown copy at the same address with .md in place of the last slash.`,
    '',
    `Index: ${absolute('llms.txt')}`,
    '',
    ...(isSample ? [SAMPLE_NOTE, ''] : []),
    ...compared.map((c) => `- [${c.app.name} vs ${c.rival.name}](${absolute(`compare/${c.slug}/`)}): ${c.description}`),
    '',
  ];
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
