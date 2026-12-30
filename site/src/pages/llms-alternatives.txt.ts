import type { APIRoute } from 'astro';
import { alternativesPages, isSample, licenceKind, listNames } from '../lib/catalogue';
import { SAMPLE_NOTE } from '../lib/machine';
import { absolute, SITE_NAME } from '../lib/site';

/** Every alternatives page, one line each: the list `llms.txt` links to. */
export const GET: APIRoute = () => {
  const pages = alternativesPages();
  const out = [
    `# ${SITE_NAME}: alternatives`,
    '',
    `> The ${pages.length} paid tools the apps in this directory replace, with the apps that replace each one.`,
    '',
    `Index: ${absolute('llms.txt')}`,
    '',
    ...(isSample ? [SAMPLE_NOTE, ''] : []),
    ...pages.map(
      ({ product, apps }) =>
        `- [${apps.every((app) => licenceKind(app.license).openSource) ? 'Open-source' : 'Self-hosted'} ${apps.length === 1 ? 'alternative' : 'alternatives'} to ${product.name}](${absolute(`alternatives/${product.id}/`)}): ${listNames(apps.map((app) => app.name))}, for ${product.job}.`,
    ),
    '',
  ];
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
