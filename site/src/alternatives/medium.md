---
apps:
  ghost:
    fit: "The closest replacement if you write regularly and want readers to subscribe. Ghost gives you your own publication with a clean editor, an email newsletter and optional paid memberships at a price you set."
    import: yes
  wordpress:
    fit: "The most flexible choice. WordPress can be a simple blog or a whole website, with thousands of themes and plugins, but it has more settings to learn and no newsletter built in."
    import: partly
  halo:
    fit: "A blog on your own address with posts in a rich-text editor, categories and tags, built-in comments with moderation and several authors with roles, free under GPL-3.0. It has no newsletter or paid memberships built in, and most themes, plugins and docs are in Chinese."
    import: no
  typecho:
    fit: "The lightest choice: a small, fast blog where you write in Markdown, sort posts into categories and tags, add pages and moderate comments, with themes and plugins. It has no newsletter or paid memberships, fewer themes than WordPress, and its admin starts in Chinese until you switch the language to English."
    import: no
  kuno:
    fit: "The choice for a blog in more than one language: Markdown posts with each translation kept side by side, scheduled publishing, a reader interface in over 70 languages, built-in visitor statistics and RSS. It has no newsletter, paid memberships or comments, and no Medium import."
    import: no
  writefreely:
    fit: "The most minimal choice, and the closest to Medium's clean reading page: a distraction-free Markdown editor, no likes or feeds, a blog for each writer you invite, and blogs that people on Mastodon and other fediverse apps can follow. It is free under the AGPL and very light, but it has no themes beyond custom CSS, no comments, newsletter or paid memberships, and no Medium import."
    import: no
moving: |
  Download your Medium archive from its settings; it contains every story as an HTML file. Ghost can import a Medium export directly. For WordPress, copy posts across, which is quick for a small blog, or use a community import tool. Halo has no Medium import, so copy the stories you want to keep into its editor. Typecho has no importer either, so paste each story into its Markdown editor and upload the images again. Kuno has no Medium import either: paste each story into its Markdown editor, upload the images again, and add a translation for each language you publish in. WriteFreely has no Medium import either: paste each story into its editor as Markdown, upload the images somewhere you control, and share the blog's fediverse address so readers on Mastodon can follow it. Add a link from your Medium profile to your new site so readers can follow you.
faq:
  - q: "Can I still earn money from my writing without Medium?"
    a: "Yes, and you set the price. Ghost has paid memberships built in, with payments going to your own Stripe account. On WordPress you add a membership plugin. Halo, Typecho, Kuno and WriteFreely have no paid memberships built in."
  - q: "Will my posts still get read without Medium's audience?"
    a: "Medium's recommendations bring some readers, and you lose those. Your own site is found through search, your newsletter and social media, and every reader you gain is yours to keep."
  - q: "Which Medium alternative is best for a blog in several languages?"
    a: "Kuno. It keeps each post's translations side by side, gives every language its own web addresses and shows readers a language switch, with a translation helper in the editor. It has no newsletter, so choose Ghost if email subscribers matter more."
  - q: "Which Medium alternative can readers follow from Mastodon?"
    a: "WriteFreely. Each blog has a fediverse address, so people on Mastodon and other ActivityPub apps can follow it and share its posts, which gives you a built-in way to reach readers without Medium's recommendations. It has no email newsletter, so choose Ghost if you want subscribers by email."
---

Medium is a blogging platform where anyone can publish stories, and members pay a monthly fee to read beyond a few free articles. Writers in its Partner Program earn a share of membership revenue based on reading time.

Writers look for an alternative to own their work and their readers. On Medium your stories sit on Medium's domain and design, the paywall and its earnings follow Medium's rules, and changes to recommendations or payouts can cut your reach or income overnight. You cannot set your own subscription price. A self-hosted blog such as Ghost or WordPress puts your writing on your own domain, lets you build an email list you keep, and lets you charge readers directly if you want to.
