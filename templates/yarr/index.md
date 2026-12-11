---
tagline: A small, fast self-hosted RSS reader for one person.
category: reading
alternativeTo: [feedly, inoreader]
ease: easy
easeNote: Sign in with the username you chose and the password Cloudgate shows you, then add your feeds or import them from an OPML file.
license: MIT
goodFor: One person who wants the lightest reader, with one login and nothing to manage
features:
  - title: Three panes, one quiet page
    text: Your feeds and folders on the left, new articles in the middle and the article you're reading on the right, on a computer, tablet or phone.
  - title: Follow any site with a feed
    text: Follow news sites, blogs, podcasts and YouTube channels that offer RSS, Atom or JSON feeds, and sort them into folders.
  - title: Read the whole article
    text: For feeds that send only a summary, Read here fetches the full text, and podcasts and videos play right in the reader.
  - title: Find anything you've read
    text: Search the text of every article, and filter to unread or starred ones.
  - title: Fresh without lifting a finger
    text: yarr checks your feeds in the background on the schedule you pick, so new articles are waiting when you open it.
  - title: Fast with the keyboard
    text: Move between articles, star them and mark them read with keyboard shortcuts, in a light, beige or night theme that can follow your system.
  - title: Read in a phone app
    text: Install yarr on your phone's home screen, or connect reader apps such as Reeder, Fluent Reader or Unread through its Fever API.
  - title: Move in with OPML
    text: Import the feeds you already follow from an OPML file, and export them whenever you like.
switching:
  gain:
    - No subscription and no limit on how many feeds you follow
    - What you read stays on your own server, with no ads
    - A very small app that's quick to open and has almost nothing to set up
    - Free and open source under the MIT licence
  different:
    - One account only, so it suits one person, not a family or team
    - No AI features, boards, rules or sharing
    - No official phone app; you use the web app or a Fever-compatible reader app
    - Few settings by design
faq:
  - q: Is yarr free?
    a: Yes, yarr is free and open source under the MIT licence, with no paid edition. You pay only for your server, and there is no limit on how many feeds you follow.
  - q: Is yarr a good alternative to Feedly or Inoreader?
    a: Yes, for one person who mainly wants to follow and read feeds without a subscription. yarr is deliberately small, with one account and few settings, and has no AI features, boards, rules or team sharing, which Feedly and Inoreader offer.
  - q: How do I sign in to yarr the first time?
    a: Sign in to yarr with the username you chose during setup (admin unless you changed it) and the password Cloudgate generated, which is shown as ADMIN_PASSWORD on the app's variables page. There is no sign-up page and no user management; yarr has exactly one account.
  - q: Can several people share one yarr?
    a: No, yarr has a single account, so everyone who signs in sees the same feeds. For a family or team, Miniflux or FreshRSS give each person their own account and feeds.
  - q: Can I import my feeds from Feedly or Inoreader?
    a: Yes, yarr imports OPML files. Export your subscriptions from Feedly or Inoreader as an OPML file, then import that file in yarr. You can export your yarr feeds as OPML the same way.
  - q: Does yarr work on a phone?
    a: Yes, yarr's web app adapts to a phone screen and can be added to the home screen. Reader apps such as Reeder, ReadKit, Fluent Reader, Unread and Fiery Feeds can connect through yarr's Fever API, though the project notes some apps may have compatibility issues.
  - q: How do I back up self-hosted yarr?
    a: "Back up yarr's one data volume (yarr-data), which holds its database with your feeds, folders and articles, and keep a copy of the ADMIN_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts it back. See [how backups work](/guides/backup-and-restore/) and Cloudgate's guide to [backing up a whole Compose stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)."
screenshots:
  - src: screenshots/reader.webp
    alt: "yarr's three panes in the light theme: the feed list with All Feeds and two folders, Local (Fieldnotes Garden Club, Oak Street Bakery, Weekend Cycling Log) and Work (Northwind Labs Engineering); the article list sorted by date with feed names and ages; and the reader showing the post How we cut our build time in half from Northwind Labs Engineering, with star, read, appearance, read here, open and next and previous buttons"
    caption: "Feeds, new articles and the reader side by side on one page."
---

yarr (yet another rss reader) is a free, open-source, self-hosted RSS reader for one person: a small, fast web app that collects new articles from the news sites, blogs, podcasts and YouTube channels you follow, in place of Feedly or Inoreader. It has one account and very few settings, so there is almost nothing to manage.

Feeds and folders sit on the left, new articles in the middle and the article you're reading on the right. Read here fetches the full text when a feed sends only a summary, and full-text search finds anything you've read. A bakery owner, for example, could follow supplier news, the local paper and a few baking blogs in one folder and read them in a few minutes each morning, starring the ones worth coming back to.

It works in any modern browser and on a phone's home screen, and reader apps such as Reeder and Fluent Reader connect through its Fever API. Bring your feeds from Feedly or Inoreader with an OPML file.

Cloudgate installs yarr on a server Cloudgate provides or one you connect and gives it a secure web address. Sign in with your username and the password Cloudgate shows you. If several people need their own feeds, choose [Miniflux](/templates/miniflux/) or [FreshRSS](/templates/freshrss/) instead.
