---
apps:
  freshrss:
    fit: "Does the core job of a feed reader with no feed limit: categories, list and reading views, starred articles, saved searches you can share as a feed, and sync with phone apps through the Google Reader and Fever APIs. It can also build feeds from sites without one. It has fewer automation rules than Inoreader, no AI features, and does not turn newsletters or social media posts into feeds out of the box."
    import: yes
  miniflux:
    fit: "A fast, minimalist reader with no feed limit: categories, starred articles, full-text search, full-article fetching, and regex filters and rewrite rules for each feed. It strips trackers and syncs with phone apps through the Google Reader and Fever APIs. It has fewer automation rules than Inoreader, no AI, no newsletter-to-feed address, no plugins and no official app."
    import: yes
  commafeed:
    fit: "A light, Google Reader-style reader: categories with unread counts, four layouts, starred articles, search, rules that mark articles as read, push notifications for new articles, and sync with phone apps through the Fever and Google Reader APIs. It has fewer rules and filters than Inoreader, no AI, no newsletter feeds and no official phone app."
    import: yes
  glean:
    fit: "Follows RSS and Atom feeds with no feed limit, refreshed every 15 minutes, in folders and tags, with a three-pane reader, full article text for feeds that send only a summary, and a Smart view that ranks unread articles by what you liked, with a read-later list and bookmarks in the same app. It has no phone app and no sync with reader apps, AI-based ranking needs a paid embedding API key, and its makers say it is not yet ready for production use."
    import: yes
  letterfeed:
    fit: "Replaces Inoreader's newsletter feeds without a subscription: it checks a mailbox you already have, every 15 minutes by default, and puts each newsletter's emails into its own Atom feed, optionally cut down to the main text. It is not a reader itself, so pair it with FreshRSS, Miniflux or CommaFeed, and the mailbox must allow IMAP access."
    import: no
  yarr:
    fit: "The lightest reader here, for one person: feeds in folders on one three-pane page, full-text search, Read here for the whole article, podcasts and videos played in the reader, and no feed limit. It has a single account, no AI features, rules or filters, no newsletter feeds, and no official phone app, though reader apps such as Reeder and Fluent Reader connect through its Fever API."
    import: yes
  fusion:
    fit: "A light, modern-looking reader for one person: feeds in groups, found from a site's address, with unread, starred and search, keyboard shortcuts and no feed limit, refreshed every 30 minutes by default. Reader apps such as Reeder, Unread and FeedMe connect through its Fever API. It has one password for everyone who signs in, no rules, filters, AI or newsletter feeds, and no official phone app."
    import: yes
  rss-monster:
    fit: "Comes close to Inoreader's tools for heavy readers: RSSMonster has Smart Folders that fill from a saved search, rules that drop, tag, bookmark or mark articles as read, regex filters, feeds made from web pages with no RSS, and searches shared as private feeds. Each person has their own account, and reader apps such as Reeder connect through its Fever API. Its AI features are off in this setup, and it has no newsletter feeds and no official phone app."
    import: yes
moving: |
  In Inoreader, export your subscriptions as an OPML file from its import and export settings. In FreshRSS, open Subscription management, then Import / export, and import the file; in Miniflux, use Import under Feeds; in CommaFeed, use the OPML tab on the Subscribe screen; in Glean, use Import OPML on its Manage Feeds page. Your feeds arrive with their folders as categories. Saved articles, rules and newsletter feeds do not come across, so rebuild the rules you rely on, as FreshRSS mark-as-read rules and saved searches as Miniflux's keep and block filters, or as CommaFeed's mark-as-read rules. Then turn on the Google Reader or Fever API and connect your phone reader app; Glean has no such API, so read it in your phone's browser. To keep receiving newsletters as feeds, point LetterFeed at the mailbox they arrive in, list each sender, and subscribe to the feeds it makes in your new reader. yarr imports the same OPML file, and phone reader apps that support the Fever API sign in with your yarr username and password. Fusion imports the same OPML file from Import OPML, and Fever API reader apps sign in with the user name fusion and your Fusion password. RSSMonster imports the same OPML file under Settings, then Feeds, with a preview step, and its filters and Actions can stand in for your Inoreader rules.
faq:
  - q: "Should I choose FreshRSS, Miniflux or CommaFeed?"
    a: "Choose FreshRSS if you want extensions, more views and feeds made from web pages. Choose Miniflux if you want the simplest, fastest reader, with privacy filtering built in. Choose CommaFeed if you want a Google Reader-style tree of categories with push notifications. All three are free and sync with phone reader apps."
  - q: "Is Glean a good Inoreader alternative?"
    a: "For someone who wants feeds ranked by what they like, with no subscription or feed limit, it can be: mark articles Like or Dislike and Glean's Smart view puts the ones you are most likely to want first, with read later and bookmarks in the same app. It is young, has no phone app or sync with reader apps, and its makers say it is not yet ready for production use, so FreshRSS or Miniflux are the safer choices for most people."
  - q: "How many feeds can I follow in FreshRSS or Miniflux?"
    a: "As many as you like. Neither has a feed limit; the only limit is your server. When we checked in November 2026, Inoreader's free plan stopped at 150 feeds."
  - q: "Can I read FreshRSS on my phone like Inoreader's app?"
    a: "Yes, through a third-party reader app. FreshRSS has no official app, but apps that support the Google Reader or Fever API, such as NetNewsWire, Reeder Classic, FeedMe and Readrops, sync your read and starred articles."
  - q: "Can FreshRSS follow newsletters and social media?"
    a: "Not out of the box. FreshRSS reads RSS and Atom feeds and can make feeds from web pages. Newsletters can come in through LetterFeed, which turns the emails in your mailbox into feeds, and social media posts need a separate tool such as RSS-Bridge."
  - q: "Where does yarr fit?"
    a: "yarr suits one person who wants the smallest, quietest reader: one login, few settings and a fast three-pane page, with OPML import from Inoreader. It has one account for everyone who signs in, phone apps connect only through its Fever API, and it has no rules, filters or AI features, so choose FreshRSS or Miniflux for a family or team."
  - q: "Where does Fusion fit?"
    a: "Fusion suits one person who wants a small reader that looks modern: feeds found from a site's address, sorted into groups and refreshed every 30 minutes by default, with a reading pane, stars, search and OPML import from Inoreader. It installs on a phone's home screen and comes in eight interface languages; pick yarr instead if you want podcasts and videos played in the reader. It has one password, phone apps connect only through its Fever API, and it has no rules, filters, newsletter feeds or AI, so choose FreshRSS or Miniflux for a family or team."
  - q: "Is RSSMonster closer to Inoreader than FreshRSS?"
    a: "In rules, yes. RSSMonster has Smart Folders from saved searches, filters that drop new articles, and Actions that tag, bookmark or mark matching ones as read. FreshRSS is older and better tested, with more phone reader apps known to work with it."
---

Inoreader is a hosted feed reader with web and phone apps. It gathers articles from the sites you follow and adds rules, filters, newsletter feeds and other tools for people who read a lot.

People look for an alternative because of the limits and the subscription. When we checked Inoreader's pricing page in November 2026, the free plan allowed 150 feeds, and the Pro plan cost $7.50 a month billed yearly, or $9.99 billed monthly, for up to 2,500 feeds. A self-hosted reader such as FreshRSS or Miniflux has no feed limit and no plans, and what you read stays on your own server, though both have fewer automation features. yarr and Fusion are the lightest choices for one person, each with a single login and almost nothing to set up. Glean, still young, ranks unread articles by what you liked and adds read later and bookmarks. For newsletter feeds, LetterFeed turns the emails in your own mailbox into feeds any of these readers can follow.
