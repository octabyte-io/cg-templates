---
tagline: A self-hosted RSS reader with smart folders and reading rules.
category: reading
alternativeTo: [feedly, inoreader]
ease: easy
easeNote: Open the app, create the first account, which becomes the admin, then add your feeds or import them from Feedly or Inoreader.
license: MIT
goodFor: People who follow many news sites and blogs and want saved-search folders and rules
features:
  - title: Follow any site with a feed
    text: Subscribe to news sites and blogs, sort them into categories, tag articles and keep favourites.
  - title: Read the way you like
    text: Switch between a three-panel reader, full articles one after another or short summaries, in a light or dark theme, with keyboard shortcuts.
  - title: Smart folders that fill themselves
    text: Save a search, such as today's unread articles about a client, as a folder that picks up new matches on its own.
  - title: Rules for incoming articles
    text: Drop unwanted entries from a feed, or tag, bookmark, hide or mark read the articles that match words you choose.
  - title: Follow sites without a feed
    text: Point RSSMonster at a news page that has no RSS feed and pick out its articles, with a preview before you save.
  - title: Move in with OPML
    text: Import the feeds you already follow, check them in a preview before anything is saved, and export them again at any time.
  - title: Read in reader apps
    text: Connect a reader app such as Reeder through the Fever API, or install RSSMonster on your phone's home screen.
  - title: An account for everyone
    text: Each person has their own feeds, folders and reading history on the same server.
switching:
  gain:
    - No subscription and no limit on how many feeds you follow
    - What you read stays on your own server
    - Smart folders and rules without a paid plan
    - One server for your whole team or family
  different:
    - The AI features, such as story grouping, quality scores and a daily briefing, are not switched on in this setup
    - There is no official phone app; you use the web app or a third-party reader app
    - Anyone who can reach its address can create an account
    - It is a younger project than FreshRSS or Miniflux
faq:
  - q: Is RSSMonster free?
    a: Yes, RSSMonster is free and open source under the MIT licence, with no paid edition and no paid features. You pay only for your server, and there is no limit on how many feeds you follow.
  - q: Is RSSMonster a good alternative to Feedly or Inoreader?
    a: Yes, if you want a reader you own with saved-search folders and rules for incoming articles, and no subscription. In this setup it has no AI features, which Feedly and Inoreader offer on their paid plans, and it has no official phone app.
  - q: Can I import my feeds from Feedly or Inoreader?
    a: Yes. Export your subscriptions from Feedly or Inoreader as an OPML file, then choose Import OPML under Settings, Feeds in RSSMonster. A preview shows each feed, its category and whether it can be reached before anything is saved. Articles you read in the old reader do not come across.
  - q: Does RSSMonster have a phone app?
    a: No, there is no official RSSMonster phone app. The web app works on phones and can be added to the home screen, and reader apps that speak the Fever API, such as Reeder, sign in with your RSSMonster username and password.
  - q: How do I sign in to RSSMonster the first time?
    a: Open your RSSMonster address, select Create an account, and choose a username and password; the first account becomes the admin. There is no default password. Sign-up stays open afterwards, so anyone who can reach the address can make their own account.
  - q: Does self-hosted RSSMonster include its AI features?
    a: No, this setup runs RSSMonster as a classic feed reader with its AI features switched off. Story grouping, quality scores, recommendations and the daily briefing need a separate AI service that Cloudgate does not install.
  - q: How do I back up self-hosted RSSMonster?
    a: "Back up RSSMonster's data volume (rssmonster-data), which holds its database with every account, feed and article, and keep a copy of the JWT_SECRET and FEVER_CREDENTIAL_SECRET variables, because changing them signs everyone out and breaks reader-app sign-ins. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts it back. See [how backups work](/guides/backup-and-restore/) and Cloudgate's guide to [backing up a whole Compose stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)."
screenshots:
  - src: screenshots/reader.webp
    alt: "RSSMonster in Reader mode: a sidebar with Add new feed, Refresh feeds and Mark as read buttons, smart folders, Unread, Read and Favorites counts, tags and categories; a middle column of unread news articles with thumbnails; and an open article on the right with bookmark and Mark as read buttons"
    caption: "Reader mode: your feeds, the unread list and the open article side by side."
    credit: { text: "RSSMonster · MIT", url: https://github.com/pietheinstrengholt/rssmonster }
  - src: screenshots/expanded-dark.webp
    alt: "RSSMonster in Expanded mode with the dark theme, showing full articles one after another with their source, time and tags, next to the same sidebar of smart folders and categories"
    caption: "Expanded mode in the dark theme, for reading whole articles in one stream."
    credit: { text: "RSSMonster · MIT", url: https://github.com/pietheinstrengholt/rssmonster }
  - src: screenshots/smart-folders.webp
    alt: "RSSMonster Settings open on Smart Folders, editing a folder named Hot with checkboxes for unread, read and favourite articles, a date range, fields for tags, title, author and free text, sorting options and the generated search query"
    caption: "Build a smart folder from a search, and it fills itself as new articles arrive."
    credit: { text: "RSSMonster · MIT", url: https://github.com/pietheinstrengholt/rssmonster }
  - src: screenshots/opml-import.webp
    alt: "The RSSMonster Preview OPML import dialog listing feeds with their name, category, address and a status such as Available, Temporarily unavailable or Already subscribed, with checkboxes and an Import 20 subscriptions button"
    caption: "Check the feeds from your old reader before you import them."
    credit: { text: "RSSMonster · MIT", url: https://github.com/pietheinstrengholt/rssmonster }
---

RSSMonster is a free, open-source, self-hosted RSS reader that gathers every news site and blog you follow into one web page, in place of Feedly or Inoreader. New articles arrive on their own, and you read them in a three-panel reader, as full articles or as short summaries, with no limit on how many feeds you follow.

Its strength is sorting. Smart folders are saved searches that fill themselves, and rules can tag, hide or mark read the articles that match words you choose. A small marketing agency, for example, could keep a smart folder for each client that collects that day's unread stories mentioning the client's name, and drop job adverts from a trade-news feed before anyone sees them.

Each person gets their own account, feeds and reading history. RSSMonster works in any browser, can be added to a phone's home screen, and connects to reader apps such as Reeder. Bring your feeds from Feedly or Inoreader with an OPML file. RSSMonster also has AI features, but this setup leaves them off and runs it as a plain, quick reader.

Cloudgate installs RSSMonster on a server Cloudgate provides or one you connect, gives it a secure web address and keeps fetching your feeds in the background. Create the first account and it becomes the admin.
