import type { APIRoute } from 'astro';
import { alternativesPages, getTemplates, GITHUB_REPO, isSample, licenceKind, popularSwaps, usedCategories } from '../lib/catalogue';
import { HOW_IT_WORKS } from '../lib/copy';
import { comparisons } from '../lib/compare';
import { guides } from '../lib/guides';
import { appLine, markdownUrl, SAMPLE_NOTE, sitePages } from '../lib/machine';
import { absolute, cloudgate, deployUrl, HOSTED_URL, SITE_DESCRIPTION, SITE_NAME, userGuide } from '../lib/site';

/** The llmstxt.org index: what the site is, then where to read more. */
function body(): string {
  const templates = getTemplates();
  // The example app in the site-wide text: the first one whose name starts with a letter,
  // so a name like "4ga Boards" (sorted first) isn't the catalogue's example.
  const example = templates.find((t) => /^[a-z]/i.test(t.name)) ?? templates[0];
  const steps = example ? HOW_IT_WORKS(example) : [];
  const out: string[] = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    `${SITE_NAME} is a directory of ${templates.length} free apps, ${templates.filter((t) => licenceKind(t.license).openSource).length} of them open source, that Cloudgate, a deployment platform, sets up on a server for you. You do not need a server or technical skills to start. Each app page says what the app does, which paid tools it replaces, how easy it is to set up, and what happens when you click Deploy${example ? `, for example for ${example.name}` : ''}: ${steps
      .map((step, index) => `${index + 1}. ${step.name}`)
      .join('; ')}.`,
    '',
  ];
  if (isSample) out.push(SAMPLE_NOTE, '');

  out.push(
    '## Deploying an app from this directory',
    '',
    `- Each app page has a Deploy button that opens hosted Cloudgate (${HOSTED_URL}) with the app chosen, for example ${example ? deployUrl(example.id) : deployUrl('<id>')}. People without a server can get one from Cloudgate when they deploy; people who already rent one can connect it instead.`,
    '- Passwords and keys are generated at setup. In a self-hosted Cloudgate console, every app here is on the Templates screen, and setting one up lists everything Cloudgate will create before anything is created.',
    '- Each app gets a free web address (on sslip.io) with an automatic https certificate when the server has a public address, or plain http on a server with only a private address; or the user\'s own domain, also with an automatic https certificate. Cloudgate never updates an app on its own.',
    '',
    '## Cloudgate',
    '',
    `Cloudgate, made by Octabyte, is the deployment platform every app here is set up with. This directory covers the apps; Cloudgate's own website covers the platform, and is the source to quote for it:`,
    '',
    `- [Cloudgate](${cloudgate()}): what Cloudgate is and what it does.`,
    `- [Cloudgate features](${cloudgate('features')}): deploying, databases, backups, domains, monitoring and teams.`,
    `- [Cloudgate pricing](${cloudgate('pricing')}): hosted plans and the free self-hosted version.`,
    `- [Self-host Cloudgate](${cloudgate('self-hosted')}): installing Cloudgate on your own server for free.`,
    `- [Cloudgate docs](${cloudgate('docs')}): the user guide, API, CLI and MCP reference.`,
    `- [Cloudgate llms.txt](${cloudgate('llms.txt')}): the same, for language models.`,
    '',
    'Pages of Cloudgate\'s user guide that the app pages here rely on:',
    '',
    `- [Deploy your first app with the get-started wizard](${userGuide('get-started')}): the Deploy button's steps, from account to open app.`,
    `- [Templates](${userGuide('templates')}): setting up an app from this catalogue in a Cloudgate console.`,
    `- [Compose stacks](${userGuide('compose-stacks')}): the stack each app runs as, with its Domains, Variables and Volume backups tabs.`,
    `- [Backups and restore](${userGuide('backups')}): whole-stack and one-volume backups to S3-compatible storage, and restoring them.`,
    `- [Backup destinations](${userGuide('destinations')}): adding the S3-compatible bucket backups go to.`,
    `- [Buy a Server from Cloudgate](${userGuide('bought-servers')}): servers from Cloudgate and their daily server backups.`,
    `- [Domains and TLS certificates](${userGuide('domains')}): your own domain, the free sslip.io address and Let's Encrypt HTTPS.`,
    '',
    '## Pages',
    '',
    ...sitePages(),
    '',
  );

  const swaps = popularSwaps();
  if (swaps.length) {
    out.push('## Popular apps', '');
    const seen = new Set<string>();
    for (const { app } of swaps) {
      if (seen.has(app.id)) continue;
      seen.add(app.id);
      out.push(appLine(app));
    }
    out.push('');
  }

  // Thousands of links would make this file too long for an assistant to read in one go, so the
  // full lists are files of their own, and each category's Markdown copy lists its apps.
  out.push(
    '## Full lists',
    '',
    `- [Alternatives](${absolute('llms-alternatives.txt')}): the ${alternativesPages().length} paid tools the apps here replace, each with its alternatives page and the apps on it.`,
    `- [Comparisons](${absolute('llms-comparisons.txt')}): all ${comparisons().length} "app vs paid tool" pages, one line each.`,
    `- [Apps](${absolute('templates.json')}): all ${templates.length} apps as JSON, with links to each page, Markdown copy and logo. For one kind of app, use its category below.`,
    '',
  );

  const guideList = guides();
  if (guideList.length) {
    out.push('## Guides', '');
    for (const g of guideList) {
      out.push(`- [${g.h1}](${absolute(`guides/${g.slug}/`)}): ${g.description} Markdown: ${absolute(`guides/${g.slug}.md`)}`);
    }
    out.push('');
  }

  out.push('## Categories', '', 'Each link is a Markdown list of the category\'s apps, with what each one does and replaces.', '');
  for (const category of usedCategories()) {
    out.push(`- [${category.name}](${absolute(`categories/${category.id}.md`)}): ${category.lede} (${category.count} ${category.count === 1 ? 'app' : 'apps'})`);
  }
  out.push('');

  out.push(
    '## Optional',
    '',
    `- [Everything in one file](${absolute('llms-full.txt')}): every app page, alternatives page, comparison and guide as Markdown.`,
    `- Markdown copy of each app page: ${absolute('templates/')}<id>.md${example ? `, for example [${example.name}](${markdownUrl(example)})` : ''}.`,
    `- [Source on GitHub](${GITHUB_REPO}): every app's template folder; add an app with a pull request.`,
    '',
  );
  return out.join('\n');
}

export const GET: APIRoute = () =>
  new Response(body(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
