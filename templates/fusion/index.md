---
tagline: A lightweight self-hosted RSS reader with feed groups and no AI.
category: reading
alternativeTo: [feedly, inoreader]
ease: easy
easeNote: Sign in with the password Cloudgate shows you, then add your feeds or import them from an OPML file.
license: MIT
goodFor: One person who wants a light, modern reader with one password and phone-app sync
features:
  - title: Every feed in one list
    text: Follow news sites, blogs and newsletters that offer RSS or Atom feeds, and sort them into groups with unread counts.
  - title: Add a site, not a feed address
    text: Paste a website's address and Fusion finds its feed for you.
  - title: Unread, starred and search
    text: Switch between all, unread and starred articles, star the ones worth keeping, and search everything you've collected.
  - title: Read without leaving the list
    text: Open an article in a reading pane beside your list, then mark it read, star it or step to the previous or next one.
  - title: Fast with the keyboard
    text: Move through articles, star them and mark them read with Google Reader-style keyboard shortcuts.
  - title: Read in a phone app
    text: Install Fusion on your phone's home screen, or connect reader apps such as Reeder, Unread or FeedMe through its Fever API.
  - title: Move in with OPML
    text: Import the feeds you already follow from an OPML file, and export them whenever you like.
  - title: In your language
    text: Use Fusion in English, Chinese, German, French, Spanish, Russian, Portuguese or Swedish.
switching:
  gain:
    - No subscription and no limit on how many feeds you follow
    - What you read stays on your own server, with no ads and no AI picking for you
    - A small, quick app with one password and almost nothing to set up
    - Free and open source under the MIT licence
  different:
    - One login only, so it suits one person, not a family or team
    - No AI summaries, boards, rules or sharing
    - No official phone app; you use the web app or a Fever-compatible reader app
    - Fewer settings and extensions than FreshRSS
faq:
  - q: Is Fusion RSS reader free?
    a: Yes, Fusion is free and open source under the MIT licence, with no paid edition or cloud plan. You pay only for your server, and there is no limit on how many feeds you follow.
  - q: Is Fusion a good alternative to Feedly or Inoreader?
    a: Yes, for one person who wants to follow and read feeds without a subscription. Fusion has one login, no AI features by design, and no boards, rules or team sharing, which Feedly and Inoreader offer.
  - q: How do I sign in to Fusion the first time?
    a: Open Fusion's web address and enter the password Cloudgate generated, shown as FUSION_PASSWORD on the app's variables page. There is no user name, sign-up page or setup wizard; Fusion has a single login.
  - q: Can I import my feeds from Feedly or Inoreader?
    a: Yes, Fusion imports OPML files. Export your subscriptions from Feedly or Inoreader as an OPML file and use Import OPML in Fusion; feeds without a group land in Imported Without Group. Starred articles and boards don't move with the file.
  - q: Does Fusion work on a phone?
    a: Yes, Fusion's web app adapts to a phone screen and can be installed on the home screen. Reader apps that support the Fever API, such as Reeder, Unread and FeedMe, sign in with your Fusion address, the user name fusion and your Fusion password; if an app asks for a Fever address, add /fever to the end.
  - q: Can several people share one Fusion?
    a: No, Fusion has a single login, so everyone who signs in sees the same feeds. For a family or team, [Miniflux](/templates/miniflux/) or [FreshRSS](/templates/freshrss/) give each person their own account and feeds.
  - q: How do I back up self-hosted Fusion?
    a: "Back up Fusion's one data volume (fusion-data), which holds its database with your feeds, groups, articles and starred items, and keep a copy of the FUSION_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts it back. See [how backups work](/guides/backup-and-restore/) and Cloudgate's guide to [backing up a whole Compose stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)."
screenshots:
  - src: screenshots/article-list.webp
    alt: "Fusion in the light theme: a sidebar with search, Unread, Starred and All counts and feeds grouped into Default, Blog and Newsletter with unread counts, and Manage Feeds and Settings at the bottom; the main list shows the Blog group's unread articles with All, Unread and Starred tabs, a Mark all as read button, and each article's title, summary, feed name and date, with mark-read, star and open-original buttons on the one under the pointer"
    caption: "Feeds in groups on the left and unread articles from the chosen group on the right."
    credit: { text: "Fusion · MIT", url: "https://github.com/0x2E/fusion/blob/v1.3.2/assets/article_list_light.png" }
  - src: screenshots/article-reader.webp
    alt: "Fusion's reading pane open over the dimmed article list, showing a blog post with its title, feed name, date and site link, Mark as read, Star and Original buttons at the top, and Previous and Next buttons at the bottom"
    caption: "Read an article beside your list, then star it or move to the next one."
    credit: { text: "Fusion · MIT", url: "https://github.com/0x2E/fusion/blob/v1.3.2/assets/article_detail_light.png" }
---

Fusion is a free, open-source, self-hosted RSS reader for one person: a lightweight web app that gathers new articles from the news sites, blogs and newsletters you follow, in place of Feedly or Inoreader. It has one password, no AI features by design and very few settings, so there is little to manage.

Feeds sit in groups on the left with their unread counts, and articles open in a reading pane beside the list. Paste a website's address and Fusion finds its feed; star what's worth keeping and search everything you've collected. A bakery owner, for example, could put supplier news, the local paper and a few baking blogs in one group and clear them in a few minutes each morning with the keyboard shortcuts.

Fusion works in any modern browser and can be installed on a phone's home screen, and reader apps such as Reeder, Unread and FeedMe connect through its Fever API. Bring your feeds from Feedly or Inoreader with an OPML file.

Cloudgate installs Fusion on a server Cloudgate provides or one you connect and gives it a secure web address. Sign in with the password Cloudgate shows you. For an even smaller single-person reader, see [yarr](/templates/yarr/); if several people need their own feeds, choose [Miniflux](/templates/miniflux/) or [FreshRSS](/templates/freshrss/).
