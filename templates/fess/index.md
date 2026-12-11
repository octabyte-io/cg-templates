---
tagline: Self-hosted search for your website, shared drives and intranet.
category: documents
alternativeTo: [glean, google-programmable-search]
ease: some-setup
easeNote: Sign in to the admin console, add the websites or folders to search, then start the first crawl.
license: Apache-2.0
goodFor: Offices that want one search for their website, shared drives and intranet, filtered by who is signed in
features:
  - title: Search everything in one place
    text: Fess crawls your websites, shared folders and databases and puts them all behind one search box.
  - title: Find words inside files
    text: It reads the text in PDFs, Word, Excel and PowerPoint files and ZIP archives, not just their names.
  - title: Show each person only what they may see
    text: Results follow roles and sign-in, with single sign-on through Active Directory, LDAP, SAML, OpenID Connect or Microsoft Entra ID.
  - title: Narrow results quickly
    text: Filters by date, size and file type, search suggestions and highlighted matches help people find the right document.
  - title: Add search to your own website
    text: Put a Fess search box on your existing website in place of Google's site search, with no ads.
  - title: Connect more sources
    text: Plugins add Slack, Google Workspace, Microsoft 365, SharePoint, Confluence, Jira, Box, Dropbox and Salesforce.
  - title: Ask questions in plain words
    text: An optional AI search mode answers questions from your documents and links to its sources.
  - title: See what people search for
    text: Search logs show the top searches and the ones that found nothing, and synonyms help people find the right word.
switching:
  gain:
    - No licence fee and no price per user
    - Your files, intranet pages and search history stay on your server
    - Your own website's search box with no ads
    - Works without AI; turn AI answers on only if you want them
  different:
    - Fewer ready-made connectors to cloud apps than Glean, and each takes some setup
    - You choose what to crawl and when, so new files appear after the next crawl
    - It needs a larger server than most apps, with at least 4 GB of memory
    - The search page looks plain until you change its theme
faq:
  - q: Is Fess free?
    a: Yes, Fess is free and open source under the Apache 2.0 licence, for personal and commercial use, with no paid edition and no price per user. Its makers sell optional support for setup and tuning; you pay only for your server.
  - q: Is Fess a good alternative to Glean?
    a: Yes, if what you need most is one search across your websites, shared folders and databases, with results that follow each person's permissions. Glean is an AI-first service with many more ready-made app connectors; Fess is a search engine first, with plugins for apps such as Slack, Google Workspace and Microsoft 365 and an optional AI answer mode.
  - q: Can Fess replace Google site search on my website?
    a: Yes, Fess crawls your website on your own server and gives you a search box to put on your pages, with no ads. Unlike Google's search box, it can also include pages and files that sit behind a login.
  - q: How do I sign in to Fess the first time?
    a: Open your Fess address with /admin at the end and sign in as admin with the password Cloudgate shows after install. Then add a website or folder under Crawler, and start the Default Crawler from the Scheduler page so your first results appear.
  - q: Does Fess have AI answers?
    a: Yes, Fess has an AI search mode that answers questions in plain language and lists the documents it used. It is off by default; an admin turns it on and connects an AI provider such as OpenAI, Google Gemini, Amazon Bedrock or a local Ollama model.
  - q: What server size do I need for Fess?
    a: Fess needs a large server with at least 2 CPUs, 4 GB of memory and 10 GB of disk, and its makers suggest 8 GB of memory for everyday use. Cloudgate picks a large size for this template; add more memory and disk as your index grows.
  - q: How do I back up self-hosted Fess?
    a: "Back up Fess's search data volume (fess-search-data), which holds your index, crawl settings and users, its dictionary volume (fess-search-dictionary) for synonyms and word lists, and its working files volume (fess-var). In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together ([how backups work](/guides/backup-and-restore/), [Cloudgate user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack))."
screenshots:
  - src: screenshots/search-results.webp
    alt: "The Fess search page for the word boiler, with four results from a plumbing firm's shared drive: Boiler service checklist, Supplier price list notes, Onboarding a new apprentice and Customer quote template, each with the matching words in bold, its file path, date and size, and filters by time, size and file type on the right"
    caption: "Search results from an office shared drive, with filters by date, size and file type."
  - src: screenshots/web-crawl-setup.webp
    alt: "The Fess admin console adding a website to search: a Web Crawling Config form with the name Company website and the site's address, tabs for Include and Exclude, Crawl Settings and Access and Status, and the Crawler menu listing Web, File System, Data Store, Label, Key Match and Document Boost"
    caption: "Adding a website to crawl in the admin console."
---

Fess is a free, open-source, self-hosted enterprise search server, an alternative to Glean for company search and to Google's search box on your own website. It crawls your websites, shared folders and databases, reads the text inside PDFs and Office files, and gives your team one search page for all of it.

You choose what Fess searches in its admin console: a company website, an intranet, a Windows shared folder or a database. Fess visits them on a schedule and keeps its index up to date, and the search page offers suggestions, filters by date and file type, and a cached copy of each result. A plumbing firm, for example, could let every engineer find the boiler service checklist, the expense policy or an old quote from a phone browser, instead of digging through folders on the office drive.

Results can follow who is signed in, through Active Directory, LDAP or single sign-on, so private files only show up for the people allowed to see them. Plugins connect Slack, Google Workspace, Microsoft 365 and more, and an optional AI mode answers questions with links to the source documents.

Cloudgate installs Fess and the search engine it runs on, on a server Cloudgate provides or one you connect, with a secure web address and a generated admin password.
