---
tagline: A self-hosted, distraction-free blog Mastodon readers can follow.
category: websites
alternativeTo: [medium]
ease: easy
easeNote: You choose the admin username at setup, sign in at /login with the password Cloudgate creates, then set your blog to Public when you want readers to find it.
license: AGPL-3.0-only
goodFor: Writers and small teams who want a minimal blog on their own domain that fediverse readers can follow
features:
  - title: Write without distractions
    text: A plain, auto-saving editor that takes Markdown, with drafts kept until you publish.
  - title: Reach readers on Mastodon
    text: Your blog joins the fediverse, so people on Mastodon and other fediverse apps can follow it and share your posts.
  - title: Clean pages for readers
    text: Posts are shown in a simple, readable layout, with no likes, notifications or news feed.
  - title: Tag posts and add pages
    text: Group posts with hashtags, and pin a post to turn it into a static page such as About or Contact.
  - title: Choose who can read
    text: Make each blog public, unlisted, private or password-protected.
  - title: Host a community of writers
    text: Invite other writers to their own blogs, and turn on the Reader to show every public post on the site in one place.
  - title: Bring your words with you
    text: Import plain-text and Markdown files as posts, and export your posts whenever you like.
switching:
  gain:
    - Your blog lives on your own domain and server, with no paywall prompts around your posts
    - Readers on Mastodon and the wider fediverse can follow you directly
    - A light app that needs few server resources
  different:
    - No built-in readership network or recommendations beyond the fediverse
    - No newsletter, paid memberships or comments
    - No themes or plugins; you change the look with your own CSS
    - No importer for Medium or Blogger, so posts move across as text or Markdown files
faq:
  - q: Is WriteFreely free?
    a: Yes, WriteFreely is free, open-source software under the AGPL-3.0 licence, with no paid features. You pay only for your server. Its makers also run Write.as, a paid hosted version of the same software.
  - q: Is WriteFreely a good alternative to Medium?
    a: Yes, if you want a clean place to write and read on your own domain, without paywall prompts or an algorithm deciding who sees your posts. What you give up is Medium's own audience and recommendations; WriteFreely readers find you through your address, RSS and the fediverse.
  - q: Can people follow my WriteFreely blog from Mastodon?
    a: Yes, WriteFreely uses ActivityPub, so people on Mastodon, Pleroma and other fediverse apps can follow your blog and share your posts. A WriteFreely blog needs to be set to Public for people to find it.
  - q: How do I sign in to WriteFreely the first time?
    a: "Cloudgate creates the admin account during setup, with the username you chose (editor unless you changed it) and a strong password shown on the app's Variables page. Open your WriteFreely address followed by /login and sign in; your first blog is at /your-username/."
  - q: Can other people sign up to my WriteFreely?
    a: Not by default. Cloudgate sets WriteFreely up with sign-ups closed, so only the admin can invite writers with an invite link. You can open sign-ups or let every writer send invites in WriteFreely's Admin panel.
  - q: Can I import my posts from Medium into WriteFreely?
    a: No, WriteFreely has no Medium importer. It imports plain-text and Markdown files as posts, so you can bring posts over once they are saved in one of those formats.
  - q: How do I back up self-hosted WriteFreely?
    a: "Back up both of its volumes from the same moment: the MariaDB database (writefreely-db-data), with your posts, blogs and accounts, and the data folder (writefreely-data), with WriteFreely's settings and the keys that sign your fediverse posts. Keep a copy of the DB_PASSWORD and DB_ROOT_PASSWORD variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together; see [backing up a whole stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)."
screenshots:
  - src: screenshots/blog.webp
    alt: "A WriteFreely blog called Notes from the Bakery, with the subtitle Early mornings, sourdough and running a small shop, listing three posts in a clean serif layout: Our winter menu is here with a #menu hashtag, Five things we learned in our first year, and Why we bake our sourdough overnight"
    caption: "A published blog: plain, readable pages with nothing competing for attention."
  - src: screenshots/editor.webp
    alt: "The WriteFreely editor, a blank white page with a Markdown draft titled A morning at the market stall and three paragraphs, the blog picker Notes from the Bakery at the top left and the publish arrow at the top right"
    caption: "The editor: just your words, saved as you type."
  - src: screenshots/reader.webp
    alt: "The WriteFreely Reader for a site called Northwind Notes, listing the latest public posts from every blog on the site, each marked with the blog it came from and a Read more link"
    caption: "The Reader, which you can turn on in the Admin panel, shows every public post on your site."
  - src: screenshots/blog-settings.webp
    alt: "A WriteFreely blog's Customize page, with title and description fields, Stats and Subscribers tabs, the blog's address, and the publicity options Unlisted, Private, Password-protected and Public, with Public selected"
    caption: "Each blog's settings, including who can read it."
---

Self-hosted WriteFreely is a minimalist, open-source blogging platform for writers: a clean, distraction-free alternative to Medium that runs on your own domain. You write in a plain editor that saves as you go, and readers get simple pages with no likes, notifications or news feed.

Each blog joins the fediverse, so people on Mastodon and similar apps can follow it and share your posts. One WriteFreely can hold a single personal blog or a small community of writers, each with their own blog, and an optional Reader page can show every public post on the site. A bakery, for example, could publish its seasonal menus and baking notes on its own web address, invite the head baker to write a second blog, and let regulars follow both from Mastodon.

WriteFreely keeps things deliberately small: there are no newsletters, paid memberships, comments, themes or plugins, and no phone app, though pages work in a phone's browser. Readers can also follow by RSS.

Cloudgate installs WriteFreely with its database on your server, gives it a secure web address and creates your admin account. New blogs start as unlisted; set yours to Public when you are ready to be found.
