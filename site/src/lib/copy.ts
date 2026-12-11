import type { Template } from './catalogue';
import { userGuide } from './site';

/**
 * Copy more than one page states, so the app page, its Markdown copy and
 * llms-full.txt never answer the same question two ways. Plain language for
 * non-technical visitors (docs/plan.md): no ports, versions or licence jargon.
 * Most visitors have no server and have never heard of Cloudgate, so the
 * steps follow the Deploy button: account, server, setup, open.
 */

/**
 * The pages of Cloudgate's user guide an "After you deploy" section relies on, linked under it on the app page and
 * in its Markdown copy. Every page and heading here exists at cloudgate.octabyte.io/docs/guide/.
 */
export const AFTER_DEPLOY_GUIDE: { title: string; url: string }[] = [
  { title: 'Compose stacks', url: userGuide('compose-stacks') },
  { title: 'whole-stack backups and restore', url: userGuide('backups', 'back-up-a-whole-compose-stack') },
  { title: 'backup destinations', url: userGuide('destinations') },
  { title: 'your own domain over HTTPS', url: userGuide('domains') },
];

/** What happens after "Deploy <app>", in order. Also the app page's HowTo. */
export function HOW_IT_WORKS(template: Template): { name: string; text: string }[] {
  return [
    {
      name: 'Click Deploy and create your account',
      text: `Deploy takes you to Cloudgate. Create an account, or log in if you have one. ${template.name} itself is free.`,
    },
    {
      name: 'Choose a server',
      text: 'No server? Get one from Cloudgate: pick a size and a country, and Cloudgate gets it ready. Already have one? Connect it instead.',
    },
    {
      name: `Cloudgate sets up ${template.name}`,
      text: 'It prepares the server, makes the passwords the app needs and starts it. There is nothing to install and nothing to write down.',
    },
    {
      name: 'Open your app and sign in',
      text: 'Your app gets a free web address right away, secured with https when the server has a public address, as every server from Cloudgate does. Add your own domain, like app.yourshop.com, and Cloudgate secures it with https too.',
    },
  ];
}

/** The cost answer, said the same way on every page that answers it. */
export function costAnswer(appName?: string): string {
  const app = appName ? `${appName} is free. To run it` : 'The apps are free. To run them';
  return `${app} you need Cloudgate and a server. Use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing.`;
}

function sameName(a: string, b: string): boolean {
  const key = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '');
  return key(a) === key(b);
}

/** A template's own questions, then the general ones it does not already answer. */
export function appFaq(template: Template): { q: string; a: string }[] {
  const first = template.alternativeTo[0];
  const general = [
    {
      q: `Do I need technical skills to run ${template.name}?`,
      a: `No. Click Deploy, create your Cloudgate account and choose a server, and Cloudgate sets up ${template.name} and gives it its own web address. There is nothing to install on your computer.`,
    },
    { q: `What does ${template.name} cost?`, a: costAnswer(template.name) },
    {
      q: `Do I need my own server for ${template.name}?`,
      a: `No. When you deploy ${template.name}, hosted Cloudgate can provide a server. If you already rent one, you can connect it instead.`,
    },
    // An app listed against its own hosted service (Firecrawl against Firecrawl's cloud) would ask "from X to X".
    ...(first && !sameName(first.name, template.name)
      ? [
          {
            q: `Can I move my data from ${first.name} to ${template.name}?`,
            a: `It depends on what ${first.name} can export and what ${template.name} can import, which differs from app to app. Check both before you switch, starting with ${template.name}'s documentation.`,
          },
        ]
      : []),
  ];
  const topics = [
    /skill|technical|\bcode\b|developer/i,
    /cost|price|free|pay/i,
    /own server|need a server|which server/i,
    /move|import|migrat|switch|carry/i,
  ];
  const covered = new Set(
    template.faq.flatMap((item) => topics.map((topic, index) => (topic.test(item.q) ? index : -1)).filter((i) => i >= 0)),
  );
  return [...template.faq, ...general.filter((_, index) => !covered.has(index))];
}
