// @ts-check
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';

/**
 * Which compare and alternatives files get a page of their own, and which are part of their app's
 * page (docs/adr/0005). A file that is merged is still written and checked the same way; its content
 * shows on `/templates/<app>/`, and its old address forwards there.
 *
 * Plain JavaScript that reads the files itself, because `astro.config.mjs` needs the answer for its
 * redirects before any page code runs.
 */

/** Compare pages with a page of their own: people reached them from search. Everything else is merged. */
const OWN_COMPARE = new Set([
  'actual-budget-vs-ynab',
  'adventurelog-vs-wanderlog',
  'audiobookshelf-vs-audible',
  'bluesky-pds-vs-mastodon',
  'campfire-vs-slack',
  'code-server-vs-github-codespaces',
  'cryptgeon-vs-privnote',
  'dashy-vs-start-me',
  'dawarich-vs-google-maps-timeline',
  'documenso-vs-docusign',
  'drupal-vs-acquia',
  'endurain-vs-strava',
  'fluxer-vs-discord',
  'fmd-server-vs-google-find-my-device',
  'forgejo-vs-github',
  'freshrss-vs-feedly',
  'gitea-vs-github',
  'globaleaks-vs-navex-ethicspoint',
  'glpi-vs-servicenow',
  'gramps-web-vs-ancestry',
  'guacamole-vs-citrix',
  'ihatemoney-vs-splitwise',
  'immich-vs-google-photos',
  'kobotoolbox-vs-surveycto',
  'la-suite-docs-vs-notion',
  'larapaper-vs-trmnl',
  'libretranslate-vs-google-translate',
  'listmonk-vs-mailchimp',
  'lubelogger-vs-fuelly',
  'many-notes-vs-obsidian',
  'mastodon-vs-x-twitter',
  'matomo-vs-google-analytics',
  'meshcentral-vs-teamviewer',
  'mybb-vs-xenforo',
  'nightscout-vs-t1pal',
  'nodedr-vs-toast',
  'ntfy-vs-pushover',
  'obsidian-livesync-vs-obsidian-sync',
  'odoo-vs-netsuite',
  'onlyoffice-vs-microsoft-365',
  'open-notebook-vs-notebooklm',
  'open-reception-vs-doctolib',
  'openseo-vs-semrush',
  'opentodo-vs-todoist',
  'openwa-vs-whatsapp-business-api',
  'otobo-vs-otrs',
  'overleaf-vs-overleaf-com',
  'paperless-ai-vs-paperless-gpt',
  'paperless-ngx-vs-docuware',
  'password-pusher-vs-privnote',
  'prestashop-vs-shopify',
  'redmine-vs-jira',
  'roundcube-vs-gmail',
  'rsshub-vs-rss-app',
  'seerr-vs-ombi',
  'send-vs-wetransfer',
  'sftpgo-vs-sharefile',
  'silverbullet-vs-obsidian',
  'super-productivity-vs-todoist',
  'trek-vs-wanderlog',
  'tube-archivist-vs-metube',
  'tududi-vs-todoist',
  'umami-vs-google-analytics',
  'unopim-vs-akeneo',
  'usertour-vs-appcues',
  'usesend-vs-resend',
  'webtrees-vs-ancestry',
  'woocommerce-vs-shopify',
  'wordpress-vs-wix',
]);

/** Alternatives pages that list one app but keep a page, for the same reason. Two apps or more always do. */
const OWN_SINGLE_ALTERNATIVES = new Set([
  'accuranker',
  'anydesk',
  'appcues',
  'archive-it',
  'auvik',
  'breeze',
  'contentdm',
  'dext',
  'drivvo',
  'fandom',
  'farmbrite',
  'flighty',
  'google-sheets',
  'kahoot',
  'lingq',
  'micro-blog',
  'microsoft-intune',
  'microsoft-visio',
  'obsidian-sync',
  'overleaf',
  'pantheon',
  'postdicom',
  'qr-code-generator',
  'radio-co',
  'radioking',
  'skylight',
  'stagetimer',
  'stripe-billing',
  'sweepy',
  'tebra',
  'termius',
  'tookan',
  'userflow',
]);

const siteRoot = process.cwd();
const templatesDir = path.resolve(siteRoot, process.env.TEMPLATES_DIR ?? '../templates');

/** @param {string} file @returns {any} */
function frontmatter(file) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(file, 'utf8'));
  return match ? (parseYaml(match[1]) ?? {}) : {};
}

const templateIds = existsSync(templatesDir)
  ? readdirSync(templatesDir).filter((id) => !id.startsWith('.') && existsSync(path.join(templatesDir, id, 'template.yaml')) && existsSync(path.join(templatesDir, id, 'index.md')))
  : [];

/** Merged compare pages: `<app>-vs-<rival>` to the app's template id. @type {Map<string, string>} */
export const mergedCompare = new Map();
/** Merged alternatives pages: the product id to the one template that replaces it. @type {Map<string, string>} */
export const mergedAlternatives = new Map();

// A sample build (no templates yet) has no compare pages and keeps every alternatives page.
if (templateIds.length) {
  const compareDir = path.join(siteRoot, 'src', 'compare');
  for (const name of existsSync(compareDir) ? readdirSync(compareDir).sort() : []) {
    const slug = name.replace(/\.md$/, '');
    if (!name.endsWith('.md') || OWN_COMPARE.has(slug)) continue;
    const { app } = frontmatter(path.join(compareDir, name));
    // A file without a known app fails the build in lib/compare.ts, with what to fix.
    if (templateIds.includes(app)) mergedCompare.set(slug, app);
  }
  /** @type {Map<string, string[]>} */
  const replacedBy = new Map();
  for (const id of templateIds) {
    for (const product of frontmatter(path.join(templatesDir, id, 'index.md')).alternativeTo ?? []) {
      replacedBy.set(product, [...(replacedBy.get(product) ?? []), id]);
    }
  }
  for (const [product, apps] of replacedBy) {
    if (apps.length === 1 && !OWN_SINGLE_ALTERNATIVES.has(product)) mergedAlternatives.set(product, apps[0]);
  }
}

/** Where a compare page's content is: its own page, or its section on the app's page. @param {string} slug */
export function comparePath(slug) {
  const app = mergedCompare.get(slug);
  return app ? `templates/${app}/#vs-${slug.slice(app.length + 4)}` : `compare/${slug}/`;
}

/** Where a product's alternatives are: their own page, or the section on the one app's page. @param {string} id */
export function alternativesPath(id) {
  const app = mergedAlternatives.get(id);
  return app ? `templates/${app}/#replace-${id}` : `alternatives/${id}/`;
}

/** A site path as written in content, such as `compare/plane-vs-jira/`, at the address it has now. @param {string} target */
export function currentPath(target) {
  const [, kind, id] = /^(compare|alternatives)\/([^/#]+)\/(?:#.*)?$/.exec(target) ?? [];
  if (kind === 'compare' && mergedCompare.has(id)) return comparePath(id);
  if (kind === 'alternatives' && mergedAlternatives.has(id)) return alternativesPath(id);
  return target;
}

/** Astro `redirects` for every merged page's old address. @param {string} base @returns {Record<string, string>} */
export function mergedRedirects(base) {
  const root = base.replace(/\/?$/, '/');
  return Object.fromEntries([
    ...[...mergedCompare].map(([slug, app]) => [`/compare/${slug}`, `${root}templates/${app}/`]),
    ...[...mergedAlternatives].map(([id, app]) => [`/alternatives/${id}`, `${root}templates/${app}/`]),
  ]);
}
