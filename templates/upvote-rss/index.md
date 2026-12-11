---
tagline: RSS feeds of only the top posts from Reddit and Hacker News.
category: reading
alternativeTo: [rss-app]
ease: easy
easeNote: There's nothing to sign in to; pick a site and a community, preview the posts and copy the feed link. Reddit feeds also need a free Reddit API app.
license: MIT
goodFor: People who want only the top posts from Reddit, Hacker News or Lemmy in their feed reader
features:
  - title: Feeds from social news sites
    text: Make a feed from a subreddit, Hacker News, a Lemmy or PieFed community, an Mbin magazine, Lobsters or popular GitHub projects.
  - title: Only the posts that matter
    text: Keep posts above a score, above a share of the community's usual score, or about the number of posts a day you choose.
  - title: Preview before you subscribe
    text: See the posts your settings let through, then copy the feed link into your reader.
  - title: The article inside the feed
    text: Each item can carry the linked article's clean text, its main picture, and the post's videos, images and galleries.
  - title: Top comments included
    text: Add the most upvoted comments to each item, and leave out pinned moderator comments if you like.
  - title: Optional AI summaries
    text: Put a short summary above each article, written by OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek or your own Ollama.
  - title: Score and reading time
    text: Each item shows the post's score, an estimated reading time and a link back to the discussion.
switching:
  gain:
    - Filters by upvotes, so a busy community sends only its best few posts a day
    - Article text, top comments and optional AI summaries inside each feed item
    - No plans and no limit on feeds; you pay only for your server
    - The communities you follow are known only to your own server
  different:
    - Works only with Reddit, Hacker News, Lemmy, Lobsters, PieFed, Mbin and GitHub, not any website
    - Reddit feeds need your own free Reddit API app
    - No widgets or bots; it makes feed links for a feed reader and nothing else
    - A small project kept up by one developer
faq:
  - q: Is Upvote RSS free?
    a: Yes, Upvote RSS is free and open source under the MIT licence. There is no paid edition and no limit on feeds; you pay only for your server, plus your AI provider if you turn on summaries.
  - q: Which sites does Upvote RSS work with?
    a: Upvote RSS makes feeds from Reddit, Hacker News, Lemmy, Lobsters, PieFed, Mbin and GitHub. For Hacker News you choose the front page, best, new, Ask or Show; for GitHub, popular projects by programming language and topic. It can't make feeds from other websites.
  - q: Do I need a Reddit account to use Upvote RSS?
    a: Only for Reddit feeds. Reddit asks for your own free API app, made at reddit.com/prefs/apps, and you give Upvote RSS its username, client ID and client secret during setup. Hacker News, Lemmy, Lobsters, PieFed, Mbin and GitHub work without any account.
  - q: Do I need a feed reader as well?
    a: Yes, Upvote RSS only makes the feeds. Paste each feed link into a reader such as FreshRSS or Miniflux, or a reader app on your phone, and the top posts arrive there with everything else you follow.
  - q: How do I sign in to Upvote RSS the first time?
    a: You don't sign in, because Upvote RSS has no accounts, so you open its web address and start building a feed; that also means anyone who knows the address can use it.
  - q: Is Upvote RSS a good alternative to RSS.app?
    a: Yes, for feeds from Reddit, Hacker News and similar communities. Upvote RSS filters by upvotes and can add the article, top comments and AI summaries, with no plans or feed limits. RSS.app covers far more websites and has widgets and bots, which Upvote RSS doesn't.
  - q: Can I move my feeds from RSS.app to Upvote RSS?
    a: There is nothing to import. Upvote RSS has no import or export, so you build each feed again by choosing the site and community, such as a subreddit, and then swap the new feed link into your reader in place of the RSS.app one.
  - q: How do I back up self-hosted Upvote RSS?
    a: "Upvote RSS keeps no accounts or database, only one cache volume (upvote-rss-cache) with saved articles and AI summaries, and your feeds live as links in your reader. Keep a copy of the Reddit client ID and secret if you use them. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([our guide](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies that volume to S3-compatible storage on a schedule, so summaries you paid for aren't made twice."
screenshots:
  - src: screenshots/feed-builder.webp
    alt: "The Upvote RSS page in three steps: Build your feed with Platform set to Reddit, Subreddit woodworking and a Posts Per Day filter of 3; Preview your posts with woodworking posts, their thumbnails, ages and scores such as 4.1k; and Copy RSS URL with the subreddit's icon, description and a blue Copy RSS URL button"
    caption: "Build a feed, preview the posts it lets through, and copy its link into your reader."
    credit: { text: "Upvote RSS · MIT", url: "https://github.com/johnwarne/upvote-rss/blob/v1.8.2/img/screenshot.png" }
---

Self-hosted Upvote RSS is a free, open-source tool that turns only the most upvoted posts from Reddit, Hacker News, Lemmy and similar sites into RSS feeds for your feed reader, in place of paid feed makers such as RSS.app. You pick a community, decide how many posts to let through, preview them and copy the feed link.

Its filters are what set it apart: keep posts above a score, or ask for about three posts a day and let it work out the cut-off from the community's recent history. Each item can include the article's text, the post's pictures and videos, the top comments and, if you connect an AI provider, a short summary. A small furniture maker, for example, could follow the woodworking subreddit and Hacker News's best posts in the same reader as their supplier newsletters, and see only the handful of posts most people voted for each day.

Upvote RSS makes feeds but doesn't read them: pair it with a reader such as [FreshRSS](/templates/freshrss/) or [Miniflux](/templates/miniflux/), or a reader app on your phone. Reddit feeds need your own free Reddit API app; the other sites need nothing.

Cloudgate installs Upvote RSS on a server Cloudgate provides or one you connect and gives it a secure web address. There are no accounts to manage.
