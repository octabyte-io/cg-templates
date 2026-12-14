---
apps:
  opencms:
    fit: "The same kind of system: a Java CMS where editors change pages on the website itself and drag in images and other elements, with a sitemap editor, many sites and languages in one installation, galleries, full-text search and a headless JSON API. It has no personalisation or marketing suite, custom templates need Java developers, and clustering and LDAP sign-in are in Alkacon's paid OCEE add-on."
    import: no
  dotcms:
    fit: "Another Java CMS for several sites and languages, with a visual page editor that works on server-rendered and headless front ends, content types built in the admin, approval workflows, push publishing between servers, and personas and rules for personalisation. It is source-available, not open source: free in production only for organisations with total finances under $5 million a year. A/B testing is only in dotCMS Cloud, and it needs about 4 GB of memory."
    import: no
moving: |
  Neither app has an importer from Magnolia, so moving is a website rebuild. In OpenCms, sign in at /system/login as Admin with the password Cloudgate generated; the first start takes several minutes. Look at the demo website built on the Mercury template, decide whether to start from Mercury or have a developer or OpenCms agency build your own templates, then recreate your sites and their page trees in the sitemap editor. Move content by hand or with a script, set up editors and groups for each site, and add page aliases or redirects so your old addresses keep working.

  In dotCMS, sign in at /dotAdmin as admin@dotcms.com with the password Cloudgate shows. Rebuild your Magnolia content types in the admin, recreate your sites and languages, and have a developer build the templates in Velocity or a headless front end. Bring content in by hand, through the API or as CSV files, set up approval workflows, and add vanity URLs or redirects for your old addresses.
faq:
  - q: "Is OpenCms a good Magnolia alternative?"
    a: "Yes, for websites. Like Magnolia, OpenCms is a Java CMS with editing on the page and many sites and languages in one installation, and it is open source under the LGPL with no licence fee for its core."
  - q: "Can I import my Magnolia content into OpenCms?"
    a: "No. There is no importer from Magnolia, so content is moved by hand or with a script while the site is rebuilt."
  - q: "What does OpenCms charge for?"
    a: "Only extras. Its maker, Alkacon, sells support, training and a paid add-on, OCEE, for server clustering, LDAP or Active Directory sign-in and database replication. Everything else is free."
  - q: "Is dotCMS a good Magnolia alternative?"
    a: "Yes, for organisations with total finances under $5 million a year. Like Magnolia, dotCMS is a Java CMS with visual page editing, many sites and languages, workflows and personalisation, and its editor also works on headless front ends. It is source-available under the Business Source License, not open source, so larger organisations need a commercial licence for production."
  - q: "Should I choose OpenCms or dotCMS?"
    a: "Choose OpenCms if you want an open-source CMS with no revenue limit and a classic website rendered by the CMS. Choose dotCMS if you need personalisation or visual editing on a headless front end and your organisation is under its $5 million limit; it also needs a bigger server."
  - q: "What server does OpenCms need?"
    a: "About 4 GB of memory, because OpenCms runs on Java with a 2 GB memory allowance by default, next to its database."
cost: "OpenCms is free and open source under the LGPL; its maker, Alkacon, sells support and a paid add-on, OCEE, for clustering and LDAP sign-in. dotCMS is source-available under the Business Source License: free in production for organisations with total finances under $5 million a year, and free for testing and development for anyone; bigger organisations need a commercial licence. To run either you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
developer: "Yes, for your own design. Cloudgate installs the app and editors work in the browser, but custom templates are built by a developer: in Java for OpenCms, usually with an OpenCms agency, and in Velocity or a headless front end for dotCMS. OpenCms comes with its Mercury template and demo site to start from."
---

Magnolia is a Java content management system from Switzerland, sold as a commercial digital experience platform, with a free Community Edition. Organisations use it to run several websites and languages, with editors working on the page.

People look for a Magnolia alternative when they want that way of working without licence fees for the commercial platform. OpenCms is a Java CMS from Germany, open source under the LGPL, with editing on the page, a sitemap editor and many sites and languages in one installation. It suits public bodies, universities and agencies, though it has no personalisation or marketing suite and a smaller, mostly European community. dotCMS is the other Java choice here: source-available rather than open source, with visual editing that also works on headless front ends and personalisation with personas and rules, free in production for organisations with total finances under $5 million a year.
