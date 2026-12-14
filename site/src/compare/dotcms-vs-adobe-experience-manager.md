---
app: dotcms
vs: adobe-experience-manager
vsUrl: https://business.adobe.com/products/experience-manager/adobe-experience-manager.html
title: "dotCMS vs Adobe Experience Manager (AEM)"
description: "dotCMS vs Adobe Experience Manager: dotCMS is source-available and free on your own server under $5 million a year; AEM is an Adobe enterprise licence."
lede: "dotCMS vs Adobe Experience Manager (AEM) comes down to licence and ecosystem: dotCMS is a source-available CMS you can host yourself, free in production for organisations with total finances under $5 million a year, while AEM is an enterprise licence sold by Adobe and tied to its marketing tools. dotCMS suits organisations that want visual editing, many sites, workflows and personalisation on their own server. AEM suits companies already invested in Adobe Experience Cloud."
checked: 2026-12
glance:
  - label: Price
    app: "Free under the BSL for organisations under $5 million a year; a commercial licence above that"
    vs: "No published price; sold as an enterprise licence through Adobe's sales team"
  - label: Hosting
    app: "Your own server, or dotCMS Cloud plans (Starter to Enterprise, prices on request)"
    vs: "AEM as a Cloud Service, or AEM 6.5 LTS on your own servers or Adobe Managed Services"
  - label: Source code
    app: "Source-available, Business Source License 1.1; each release becomes GPLv3 after four years"
    vs: "Proprietary"
  - label: Page editing
    app: "Universal Visual Editor, for server-rendered and headless front ends"
    vs: "AEM Page Editor or the newer Universal Editor"
  - label: Sites and languages
    app: "Many sites in many languages from one installation"
    vs: "Live Copies through Multi Site Manager, and language copies with translation"
  - label: Personalisation and testing
    app: "Personas and a rules engine; A/B testing and Content Analytics only on dotCMS Cloud"
    vs: "Connected to Adobe Experience Cloud's marketing and analytics products"
  - label: Content delivery
    app: "Velocity templates, or headless over REST and GraphQL"
    vs: "Part of Adobe Experience Cloud, with AEM Sites and AEM Assets"
  - label: Updates
    app: "You install them; several releases a week, plus long-term support lines"
    vs: "Cloud Service updated automatically, up to several times a month"
chooseApp:
  - "Your organisation is under $5 million a year and wants an enterprise-style CMS with no licence fee."
  - "You want the visual editor, push publishing, clustering and workflows in the self-hosted software, with no separate paid edition."
  - "Your developers build headless front ends, such as React or Next.js, and editors still want to edit pages visually."
  - "You want content and visitor data on your own server, with personas and rules for personalisation."
chooseVs:
  - "You already use Adobe Analytics, Target or other Adobe Experience Cloud products and want them closely tied to your site."
  - "You want AEM Assets and Adobe's marketing tools from one vendor."
  - "You want a cloud service that Adobe updates and scales for you."
  - "Your agency or team already builds on AEM and knows its Page Editor, Universal Editor and Multi Site Manager."
moving: "dotCMS has no importer from Adobe Experience Manager, so moving is a rebuild by a developer or agency. List your sites, languages and page templates, then rebuild each AEM component as a dotCMS content type with a Velocity template or a headless front end that reads content over REST or GraphQL. dotCMS imports content from CSV files, so export what you can from AEM, import it type by type, and move assets by hand or with a script, starting with the most visited pages. Add redirects from the old addresses. On Cloudgate, sign in at /dotAdmin as admin@dotcms.com with the password Cloudgate shows, then set up your sites, roles and approval workflows before you invite editors. AEM workflows, permissions and any Adobe Analytics or Target set-up do not carry over."
faq:
  - q: Is dotCMS better than Adobe Experience Manager?
    a: "dotCMS is better than Adobe Experience Manager when you want visual editing, many sites, approval workflows and personalisation rules on your own server, and your organisation is under the $5 million free-use limit. Adobe Experience Manager is better when your company runs on Adobe Experience Cloud and wants AEM Assets and Adobe's marketing tools tied to the site."
  - q: Is dotCMS free?
    a: "dotCMS is free in production for organisations whose total finances are under US$5 million for the last 12 months, and free for testing and development for anyone. Larger organisations need a commercial licence, while Adobe Experience Manager is always a paid enterprise licence. To run dotCMS you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Is dotCMS open source?
    a: "No. dotCMS is source-available under the Business Source License 1.1: its code is public, but production use above $5 million in total finances needs a commercial licence, and each release becomes GPLv3 only four years after it comes out. Adobe Experience Manager is proprietary."
  - q: How much does Adobe Experience Manager cost compared with dotCMS?
    a: "As of December 2026, Adobe does not publish a price for Adobe Experience Manager; you get a quote from its sales team. Self-hosted dotCMS has no licence fee under $5 million a year, so it costs the server, about 4 GB of memory, and dotCMS Cloud plans are priced on request."
  - q: Can I import my Adobe Experience Manager content into dotCMS?
    a: "No, not automatically. dotCMS has no importer for Adobe Experience Manager; it imports content from CSV files, so a developer rebuilds the components as content types and moves the content by hand or with a script."
  - q: Does dotCMS have personalisation and A/B testing like Adobe Experience Manager?
    a: "dotCMS has personas and a rules engine that change what a page shows for different visitors, in the self-hosted software. Its A/B testing and Content Analytics run only on dotCMS Cloud, and it has no marketing suite like the Adobe Experience Cloud products that Adobe Experience Manager connects to."
sources:
  - title: Introduction to AEM as a Cloud Service
    url: https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/overview/introduction
  - title: AEM Sites console
    url: https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/sites/authoring/sites-console/introduction
  - title: AEM 6.5 LTS release notes
    url: https://experienceleague.adobe.com/en/docs/experience-manager-65-lts/content/release-notes/release-notes
  - title: dotCMS pricing
    url: https://www.dotcms.com/pricing
  - title: dotCMS Business Source License FAQ
    url: https://www.dotcms.com/bsl-faq
  - title: dotCMS Universal Visual Editor
    url: https://dev.dotcms.com/docs/universal-visual-editor
  - title: dotCMS personalisation
    url: https://dev.dotcms.com/docs/author/personalization/personas-and-personalization/personalization
  - title: Importing content into dotCMS
    url: https://dev.dotcms.com/docs/author/content/import-and-export/importing-content
  - title: dotCMS source code and README
    url: https://github.com/dotCMS/core
---

### dotCMS and AEM pricing

As of December 2026, Adobe does not publish a price for Adobe Experience Manager. It is sold as an enterprise licence, usually alongside other Adobe Experience Cloud products, and you get a quote from Adobe's sales team. Building an AEM site is usually a project for a developer team or an agency.

dotCMS is priced in two ways:

- **Self-hosted under the Business Source License:** free in production when your organisation's total finances (revenue, budget or funding) are under US$5 million for the last 12 months. Testing and development are free for anyone. Agencies count each client's finances.
- **Commercial licence and dotCMS Cloud:** organisations above the limit need a commercial licence. dotCMS Cloud comes in Starter, Professional, Business and Enterprise plans, all priced on request, with a built-in CDN and firewall from Professional up.

A self-hosted dotCMS costs the server. dotCMS recommends at least 2 CPUs and 4 GB of memory, as the app, its database and its search engine use about 3 GB together.

### Licence: source-available against proprietary

dotCMS is not open source. Releases since February 2025 use the Business Source License 1.1, and each release becomes GPLv3 four years after it comes out. There is no longer a split between a free and a paid edition: the visual editor, push publishing, clustering and apps are in the software for everyone. AEM is proprietary software from Adobe.

### Editing pages in dotCMS and AEM

Both let editors work on the page itself. dotCMS's Universal Visual Editor lets authors drag content blocks onto a page and preview it by device, language and persona, on server-rendered sites and on headless front ends such as React or Next.js.

AEM opens a page in its Page Editor or, for pages built with it, the newer Universal Editor. Both tools run many sites and languages: dotCMS from one installation, AEM with Live Copies through its Multi Site Manager and language copies for translation.

### Workflows, publishing and personalisation

dotCMS has custom multi-step approval workflows, roles and permissions, and a version history. Push publishing sends content, files and whole sites to other dotCMS servers, now or on a schedule. Personas and a rules engine change what a page shows to different visitors, and dotAI can draft text and SEO metadata with an AI provider you choose.

AEM applies workflows to pages and creates Launches from its Sites console. Its strength is the rest of Adobe: deep integration with Adobe Experience Cloud for marketing and web analytics, and AEM Assets for digital assets. dotCMS has no such marketing suite, and its A/B testing and Content Analytics work only on dotCMS Cloud.

### Hosting and updates

dotCMS runs on your own server or on dotCMS Cloud. It ships several releases a week, with long-term support lines for teams that update less often, and you apply the updates yourself when you self-host. AEM runs as a Cloud Service that Adobe scales and updates up to several times a month, or as AEM 6.5 LTS on your own servers or Adobe Managed Services.
