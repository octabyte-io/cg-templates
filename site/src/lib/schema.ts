import { licenceKind, type Template } from './catalogue';

type Faq = { q: string; a: string };
import { absolute, SITE_DESCRIPTION, SITE_NAME } from './site';

/**
 * JSON-LD builders. Structured data is how search engines and answer
 * engines read a page as facts rather than prose, so every page states
 * what it is: the site, a breadcrumb trail, a software application, a FAQ.
 */

type Json = Record<string, unknown>;

export const ORGANIZATION: Json = {
  '@type': 'Organization',
  '@id': 'https://github.com/octabyte-io#organization',
  name: 'Octabyte',
  url: 'https://github.com/octabyte-io',
  logo: { '@type': 'ImageObject', url: absolute('favicon.svg') },
  sameAs: ['https://github.com/octabyte-io', 'https://github.com/octabyte-io/cloudgate', 'https://github.com/octabyte-io/cg-templates'],
};

/** What kind of page a `WebPage` node says this is. */
export type PageType = 'WebPage' | 'CollectionPage' | 'AboutPage' | 'FAQPage' | 'ItemPage';

/**
 * Adds the page itself to a page's graph: a `WebPage` (or subtype) node tied to the site, its
 * breadcrumb, its main entity and its image, so an engine reads one connected set of facts rather
 * than loose nodes. `Base.astro` calls it for every indexable page.
 */
export function withPage(
  jsonLd: string | undefined,
  page: { type: PageType; url: string; name: string; description: string; image: string; dateModified?: Date },
): string {
  const doc = jsonLd
    ? (JSON.parse(jsonLd) as { '@graph': Json[] })
    : { '@context': 'https://schema.org', '@graph': [ORGANIZATION] };
  const nodes = doc['@graph'];
  const breadcrumb = nodes.find((node) => node['@type'] === 'BreadcrumbList');
  if (breadcrumb && !breadcrumb['@id']) breadcrumb['@id'] = `${page.url}#breadcrumb`;
  const main = nodes.find((node) => ['SoftwareApplication', 'Article', 'ItemList', 'HowTo'].includes(String(node['@type'])));
  if (main && !main['@id']) main['@id'] = `${page.url}#main`;
  if (!nodes.some((node) => node['@type'] === 'WebSite')) {
    nodes.push({ '@type': 'WebSite', '@id': `${absolute()}#website`, name: SITE_NAME, url: absolute() });
  }
  nodes.push({
    '@type': page.type,
    '@id': `${page.url}#webpage`,
    url: page.url,
    name: page.name,
    description: page.description,
    inLanguage: 'en',
    isPartOf: { '@id': `${absolute()}#website` },
    publisher: { '@id': ORGANIZATION['@id'] },
    primaryImageOfPage: { '@type': 'ImageObject', url: page.image, width: 1200, height: 630 },
    ...(breadcrumb ? { breadcrumb: { '@id': breadcrumb['@id'] } } : {}),
    ...(main ? { mainEntity: { '@id': main['@id'] } } : {}),
    ...(page.dateModified ? { dateModified: page.dateModified.toISOString() } : {}),
  });
  return JSON.stringify(doc).replace(/</g, '\\u003c');
}

export function websiteSchema(): Json {
  return {
    '@type': 'WebSite',
    '@id': `${absolute()}#website`,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: absolute(),
    inLanguage: 'en',
    publisher: { '@id': ORGANIZATION['@id'] },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${absolute('templates/')}?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]): Json {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absolute(crumb.path),
    })),
  };
}

/**
 * Inline Markdown as plain text, for structured data: links keep their text, and inline-code
 * backticks and asterisk bold or italic markers go. Underscores stay, because variable names such
 * as `QDRANT__SERVICE__API_KEY` use them, and so do literal asterisks such as `*arr`.
 */
export function plainText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*(?=\S)(.+?)(?<=\S)\*\*/g, '$1')
    .replace(/(?<![\w*])\*(?=\S)([^*]+?)(?<=\S)\*(?![\w*])/g, '$1');
}

export function faqSchema(faq: Faq[]): Json {
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: plainText(item.q),
      // Answers are written in Markdown; structured data states them as plain text.
      acceptedAnswer: { '@type': 'Answer', text: plainText(item.a) },
    })),
  };
}

export function itemListSchema(templates: Template[], name: string): Json {
  return {
    '@type': 'ItemList',
    name,
    numberOfItems: templates.length,
    itemListElement: templates.map((template, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: absolute(`templates/${template.id}/`),
      name: template.name,
    })),
  };
}

/** An `ItemList` of pages on this site, for list pages that link to other list pages. */
export function pageListSchema(name: string, pages: { name: string; path: string }[]): Json {
  return {
    '@type': 'ItemList',
    name,
    numberOfItems: pages.length,
    itemListElement: pages.map((page, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: absolute(page.path),
      name: page.name,
    })),
  };
}

/** Google's `applicationCategory` values, by catalogue category; anything unlisted is a business app. */
const APPLICATION_CATEGORY: Record<string, string> = {
  websites: 'BusinessApplication',
  'online-stores': 'ShoppingApplication',
  'team-chat': 'CommunicationApplication',
  communities: 'SocialNetworkingApplication',
  ai: 'BusinessApplication',
  automation: 'BusinessApplication',
  analytics: 'BusinessApplication',
  'docs-wikis': 'ReferenceApplication',
  documents: 'BusinessApplication',
  'project-management': 'BusinessApplication',
  design: 'DesignApplication',
  media: 'MultimediaApplication',
  reading: 'ReferenceApplication',
  'music-audio': 'MultimediaApplication',
  home: 'LifestyleApplication',
  'files-photos': 'UtilitiesApplication',
  passwords: 'SecurityApplication',
  'customers-sales': 'BusinessApplication',
  hr: 'BusinessApplication',
  'help-desk': 'BusinessApplication',
  finance: 'FinanceApplication',
  events: 'BusinessApplication',
  'point-of-sale': 'BusinessApplication',
  'inventory-assets': 'BusinessApplication',
  education: 'EducationalApplication',
  nonprofits: 'BusinessApplication',
  social: 'SocialNetworkingApplication',
  security: 'SecurityApplication',
  health: 'HealthApplication',
  research: 'ReferenceApplication',
  operations: 'BusinessApplication',
  'email-calendars': 'CommunicationApplication',
  monitoring: 'DeveloperApplication',
  'developer-tools': 'DeveloperApplication',
};

export function applicationCategory(template: Template): string {
  return APPLICATION_CATEGORY[template.category.id] ?? 'BusinessApplication';
}

export function softwareSchema(template: Template): Json {
  const sameAs = [...new Set([template.links.website, template.links.source].filter(Boolean))];
  return {
    '@type': 'SoftwareApplication',
    '@id': `${absolute(`templates/${template.id}/`)}#app`,
    name: template.name,
    description: template.description,
    url: absolute(`templates/${template.id}/`),
    applicationSubCategory: template.category.name,
    license: template.license,
    ...(template.alternativeTo.length
      ? { alternativeHeadline: `${licenceKind(template.license).openSource ? 'Open-source' : 'Self-hosted'} alternative to ${template.alternativeTo.map((p) => p.name).join(', ')}` }
      : {}),
    ...(template.screenshots.length
      ? {
          screenshot: template.screenshots.map((shot) => ({
            '@type': 'ImageObject',
            contentUrl: absolute(shot.path),
            caption: shot.caption ?? shot.alt,
            width: shot.width,
            height: shot.height,
            ...(shot.credit ? { creditText: shot.credit.text } : {}),
          })),
        }
      : {}),
    image: absolute(template.logo.path),
    applicationCategory: applicationCategory(template),
    operatingSystem: 'Linux, Docker',
    ...(template.version ? { softwareVersion: template.version } : {}),
    keywords: template.tags.join(', '),
    ...(sameAs.length ? { sameAs } : {}),
    ...(template.links.docs ? { softwareHelp: { '@type': 'CreativeWork', url: template.links.docs } } : {}),
    ...(template.updated ? { dateModified: template.updated.toISOString() } : {}),
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    provider: { '@id': ORGANIZATION['@id'] },
  };
}

export function howToSchema(template: Template, steps: { name: string; text: string }[]): Json {
  return {
    '@type': 'HowTo',
    name: `How to deploy ${template.name} with Cloudgate`,
    description: `What happens when you click Deploy: create a Cloudgate account, choose a server or get one from Cloudgate, and ${template.name} is set up and running at its own web address.`,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: plainText(step.name),
      text: plainText(step.text),
    })),
  };
}

/** One `@graph` document for a page's `<script type="application/ld+json">`. */
export function graph(...nodes: Json[]): string {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [ORGANIZATION, ...nodes] }).replace(
    /</g,
    '\\u003c',
  );
}

/**
 * A compare page's main entity: the two apps it compares, as an `ItemList`. The catalogue app points
 * at its own page's `SoftwareApplication` node; the rival states only its name and website.
 */
export function comparisonSchema(c: {
  app: Template;
  rival: { name: string; url?: string; template?: Template };
}): Json {
  const node = (t: Template) => ({
    '@type': 'SoftwareApplication',
    '@id': `${absolute(`templates/${t.id}/`)}#app`,
    name: t.name,
    url: absolute(`templates/${t.id}/`),
    applicationCategory: applicationCategory(t),
    operatingSystem: 'Linux, Docker',
    license: t.license,
  });
  return {
    '@type': 'ItemList',
    name: `${c.app.name} vs ${c.rival.name}`,
    numberOfItems: 2,
    itemListElement: [
      { '@type': 'ListItem', position: 1, item: node(c.app) },
      {
        '@type': 'ListItem',
        position: 2,
        item: c.rival.template
          ? node(c.rival.template)
          : { '@type': 'SoftwareApplication', name: c.rival.name, ...(c.rival.url ? { url: c.rival.url, sameAs: [c.rival.url] } : {}) },
      },
    ],
  };
}

/**
 * A guide's article and the apps it recommends. The `Article` states only what the page shows: its
 * heading, summary, the month its facts were checked (as `dateModified` when git has no later date)
 * and the apps it lists, each pointing at its own page's `SoftwareApplication` node. A how-to guide
 * lists no apps, so it is the `Article` alone, with no `ItemList` and no `about`.
 */
export function guideSchema(g: {
  slug: string;
  h1: string;
  description: string;
  modified: Date;
  apps: Template[];
  image: string;
}): Json[] {
  const url = absolute(`guides/${g.slug}/`);
  const node = (t: Template) => ({
    '@type': 'SoftwareApplication',
    '@id': `${absolute(`templates/${t.id}/`)}#app`,
    name: t.name,
    url: absolute(`templates/${t.id}/`),
    applicationCategory: applicationCategory(t),
    operatingSystem: 'Linux, Docker',
    license: t.license,
  });
  return [
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: g.h1,
      description: g.description,
      url,
      image: absolute(g.image),
      inLanguage: 'en',
      dateModified: g.modified.toISOString(),
      author: { '@id': ORGANIZATION['@id'] },
      publisher: { '@id': ORGANIZATION['@id'] },
      mainEntityOfPage: { '@id': `${url}#webpage` },
      ...(g.apps.length ? { about: { '@id': `${url}#apps` } } : {}),
    },
    ...(g.apps.length ? [{
      '@type': 'ItemList',
      '@id': `${url}#apps`,
      name: g.h1,
      numberOfItems: g.apps.length,
      itemListElement: g.apps.map((t, index) => ({ '@type': 'ListItem', position: index + 1, item: node(t) })),
    }] : []),
  ];
}
