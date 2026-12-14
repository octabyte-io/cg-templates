---
apps:
  enonic-xp:
    fit: "The closest to how Prismic works: developers build page components in code, as they build slices for Prismic, and editors drag them onto a live preview of the page, with page templates, workflow and scheduled publishing. Content goes to your front end over GraphQL, with ready-made support for Next.js. Its Content Studio editor is source-available rather than open source, with a few paid extras, and it needs at least 4 GB of memory."
    import: no
  crafter-cms:
    fit: "Open source and visual: editors change text and images on a live preview and drag components such as features or product cards onto a page, send changes for approval and publish now or on a date, while developers fetch the same content over REST and GraphQL. Every change is versioned in Git. It needs a large server with at least 8 GB of memory, and single sign-on is in its paid Enterprise edition."
    import: no
  dotcms:
    fit: "Its Universal Visual Editor lets marketers build pages by dragging components onto a headless front end such as Next.js, close to Prismic's page builder, and it adds several sites and languages, approval workflows and personalisation by persona, with REST and GraphQL APIs. It is source-available, not open source, and free in production only for organisations with total finances under $5 million a year. It needs about 4 GB of memory for Java, PostgreSQL and OpenSearch."
    import: no
  squidex:
    fit: "A headless CMS for structured content, with content types, components, assets, translations, workflows and scheduled publishing, delivered over REST and GraphQL, and open source under the MIT licence with every feature included. It has no visual page builder like Prismic's: editors fill in forms and check drafts through preview links on your site."
    import: no
  directus:
    fit: "Builds content types and an asset library in the browser on a SQL database you own, with REST and GraphQL APIs, roles down to single fields, and live preview and visual editing once a developer connects it to your site. It is not a drag-and-drop page builder like Prismic's. It is source-available, not open source, and its free Core plan allows 3 users, 25 collections and 5 Flows unless your organisation qualifies for Directus's free grant key."
    import: no
moving: |
  None of these apps imports from Prismic, so a developer moves the site. List your custom types and slices, then rebuild them in the app you choose: as content types and page components in code for Enonic XP, as content types and components for CrafterCMS and dotCMS, or as content types built in the browser for Squidex and Directus. Export your documents through Prismic's APIs, convert them and bring them in through the new app's API or CSV import, upload your images, change your front end's slice components to read from the new API, and check each page in preview before you switch over. Keep your page addresses the same, or add redirects, so links and search results still work.

  In Enonic XP, sign in at /admin as su with the password Cloudgate shows. In CrafterCMS, change the default admin password straight away, then create a project from a blueprint. In dotCMS, sign in at /dotAdmin as admin@dotcms.com with the password Cloudgate shows. In Squidex, the first person to sign up becomes the admin. In Directus, sign in with your admin email and the password Cloudgate created, and choose the Core plan unless you have a licence key.
faq:
  - q: "Which Prismic alternative has a page builder like Prismic's?"
    a: "Enonic XP, CrafterCMS and dotCMS. In all three, developers build the page components and editors place and arrange them on a live preview of the page, much like slices in Prismic's Page Builder. Squidex and Directus edit content in forms, with preview links or live preview on your site."
  - q: "Is there an open-source Prismic alternative?"
    a: "Yes. CrafterCMS's Community edition is open source under GPL-3.0 and has visual page building, and Squidex is open source under the MIT licence for structured content without a page builder. Enonic XP is partly open source: its platform is GPL-3.0 and its Content Studio editor is source-available. dotCMS and Directus are source-available, not open source."
  - q: "Can I import my Prismic content into these apps?"
    a: "Not directly. None of them has a Prismic importer, so a developer rebuilds your custom types and slices, exports your documents through Prismic's APIs, and brings them in through the new app's API or CSV import."
  - q: "Do these apps work with Next.js, like Prismic?"
    a: "Yes. Each delivers content through an API that a Next.js site can read: GraphQL for Enonic XP, REST and GraphQL for CrafterCMS, dotCMS, Squidex and Directus. Enonic XP has ready-made Next.js support with live preview, and dotCMS has React libraries for its visual editor."
  - q: "Which one should I choose?"
    a: "Choose Enonic XP if editors build pages from components the way they do in Prismic and you can accept a source-available editor and a 4 GB server. Choose CrafterCMS for the same kind of visual editing in an open-source CMS, if you can give it 8 GB of memory. Choose dotCMS if you also need personalisation and your organisation is under its $5 million limit. Choose Squidex or Directus if your content is mostly structured entries rather than designed pages."
cost: "Squidex is free and open source with every feature included. CrafterCMS's Community edition is free and open source too; single sign-on and clustering are in its paid Enterprise edition. Enonic XP is free to run, including its page editor, but its Content Studio editor is source-available and a few features, such as AI translation and content variants, need a paid licence. dotCMS is source-available under the Business Source License: free in production for organisations with total finances under $5 million a year, and free for testing and development for anyone; bigger organisations need a commercial licence. Directus is source-available: its free Core plan allows 3 users, 25 collections and 5 Flows, organisations with under $5M annual revenue and fewer than 50 employees can apply for a free grant key that removes those limits, and bigger organisations need a paid plan. To run any of them you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
developer: "Yes, for the website. Cloudgate installs the app on your server and editors can sign in straight away, but a developer builds the page components and the front end that reads content from the API, as with Prismic's slices. Moving your content from Prismic is developer work too."
---

Prismic is a hosted headless CMS and page builder for marketing websites. Developers define reusable sections, called slices, in code for frameworks such as Next.js, Nuxt and SvelteKit, and marketers assemble pages from them in Prismic's Page Builder. It runs only as a hosted service. When we checked Prismic's pricing page in December 2026, plans were priced per repository, from a free plan for one user and two locales to paid plans that add users, locales and bandwidth.

Teams look for a Prismic alternative when they need more users or languages than their plan allows, or want their content on a server they control. Enonic XP keeps Prismic's way of working, with page components built by developers and arranged by editors on a live preview, and runs on your own server with no fee per user or API call. CrafterCMS offers visual page building in an open-source CMS on a bigger server, the source-available dotCMS adds personalisation for organisations under its $5 million limit, and Squidex and Directus suit sites whose content is mostly structured entries.

To compare them by content API, database, licence and server size, see [the best self-hosted headless CMS compared](../../guides/best-self-hosted-headless-cms/).
