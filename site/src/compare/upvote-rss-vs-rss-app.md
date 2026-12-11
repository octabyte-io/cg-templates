---
app: upvote-rss
vs: rss-app
vsUrl: https://rss.app
title: "Upvote RSS vs RSS.app: Reddit feeds and price"
description: "Upvote RSS vs RSS.app: Upvote RSS is a free, open-source maker of top-post feeds from Reddit and Hacker News; RSS.app is a paid feed service for any site."
lede: "Upvote RSS or RSS.app comes down to how wide you need to reach: Upvote RSS is free, open-source software on your own server that makes feeds of only the most upvoted posts from Reddit, Hacker News, Lemmy and similar sites, while RSS.app is a hosted service that makes feeds from almost any page, with plans for 2 to 500 feeds. Upvote RSS suits people who want a few top posts a day in their reader. RSS.app suits people who need feeds from many kinds of sites, widgets or bots."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition and no feed limit; you pay only for the server"
    vs: "Free for 2 feeds; Basic $8.32, Developer $16.64, Pro $83.32 a month on yearly billing"
  - label: Hosting
    app: "On your own server; a public copy at upvote-rss.com leaves out Reddit"
    vs: "RSS.app's cloud"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: Which sites
    app: "Reddit, Hacker News, Lemmy, Lobsters, PieFed, Mbin and popular GitHub projects only"
    vs: "Almost any page or social profile, including subreddits, Reddit searches and users"
  - label: Filtering
    app: "By minimum score, share of the community's usual score, or about N posts a day"
    vs: "Allow and block keyword lists and advanced filters on paid plans"
  - label: What each item holds
    app: "Score, reading time, the article's clean text, media, top comments and optional AI summaries"
    vs: "The posts from the source; translation on Developer and Pro"
  - label: Output
    app: "RSS feed links for any feed reader"
    vs: "RSS feeds, website widgets, email digests, alerts, webhooks and an API on Pro"
  - label: Accounts
    app: "None; anyone with the address can build feeds"
    vs: "An RSS.app account; team members on Pro"
chooseApp:
  - "You follow busy subreddits or Hacker News and want only the top few posts a day, picked by upvotes."
  - "You want the linked article's text, the top comments or a short AI summary inside each feed item."
  - "You want as many feeds as you like with no plan, no feed cap and no ads."
  - "You want the communities you follow known only to your own server."
  - "You want open-source code under the MIT licence."
chooseVs:
  - "You need feeds from blogs, news sites, shops or social profiles beyond the social news sites Upvote RSS covers."
  - "You want to show feeds on your website as widgets, or get new posts as email digests or alerts."
  - "You want webhooks, an API or team members on a paid plan."
  - "You would rather not set up a Reddit API app or run a server."
moving: "There is nothing to import, because RSS.app feeds are addresses on its service. For each RSS.app feed that follows Reddit, Hacker News or a Lemmy community, open your Upvote RSS address, pick the site and community, choose a filter such as about three posts a day, preview the posts and copy the new feed link into your feed reader in place of the RSS.app one. Reddit feeds first need your own free Reddit API app, whose username, client ID and client secret you give Upvote RSS during setup. Feeds from other kinds of sites, and RSS.app widgets, digests, alerts and webhooks, have no match in Upvote RSS, so keep RSS.app or use a broader feed maker such as RSSHub for those."
faq:
  - q: Is Upvote RSS better than RSS.app?
    a: "Upvote RSS is better than RSS.app for people who want only the most upvoted posts from Reddit, Hacker News, Lemmy and similar sites, with article text, top comments and no feed limit, for free. RSS.app is better for people who need feeds from almost any website, or widgets, email digests and webhooks."
  - q: Is Upvote RSS free?
    a: "Yes. Upvote RSS is free and open source under the MIT licence, with no paid edition and no feed limit, while RSS.app's free plan has 2 feeds. To run Upvote RSS you need Cloudgate and a server, which hosted Cloudgate can provide; AI summaries, if you turn them on, cost whatever your AI provider charges."
  - q: How much does RSS.app cost compared with Upvote RSS?
    a: "As of December 2026, RSS.app is free for 2 feeds, and its paid plans show $8.32, $16.64 and $83.32 a month on yearly billing for 15, 100 and 500 feeds. Upvote RSS has no fee at any number of feeds; you pay only for its server, which can be the smallest one."
  - q: Can Upvote RSS filter Reddit posts by upvotes?
    a: "Yes. Upvote RSS keeps posts above a minimum score, above a share of the community's usual score, or about the number of posts a day you choose. RSS.app turns a subreddit, search or user into a feed, and its Reddit page does not mention filtering by score."
  - q: Do I need a Reddit account to use Upvote RSS?
    a: "Only for Reddit feeds. Upvote RSS needs your own free Reddit API app, made at reddit.com/prefs/apps, while Hacker News, Lemmy, Lobsters, PieFed, Mbin and GitHub work without any account. RSS.app needs only an RSS.app account."
  - q: Do I need a feed reader as well?
    a: "Yes, for both. Upvote RSS and RSS.app make feeds; you read them in a feed reader such as FreshRSS, Miniflux or a reader app on your phone."
sources:
  - title: RSS.app pricing
    url: https://rss.app/pricing
  - title: RSS.app
    url: https://rss.app
  - title: RSS.app Reddit RSS feeds
    url: https://rss.app/rss-feed/create-reddit-rss-feed
  - title: Upvote RSS
    url: https://www.upvote-rss.com
  - title: Upvote RSS README (v1.8.2)
    url: https://github.com/johnwarne/upvote-rss/blob/v1.8.2/README.md
  - title: Upvote RSS licence
    url: https://github.com/johnwarne/upvote-rss/blob/v1.8.2/LICENSE
---

### Upvote RSS and RSS.app pricing

As of December 2026, RSS.app prices its plans by the number of feeds, in US dollars:

- **Free**: 2 feeds, refreshed every 24 hours, up to 5 posts per feed, 1 widget, with a link to RSS.app and ads.
- **Basic**: $8.32 a month on yearly billing, 15 feeds, refreshed every 60 minutes, up to 25 posts per feed.
- **Developer**: $16.64 a month, 100 feeds, refreshed every 15 minutes, up to 50 posts per feed, plus translation.
- **Pro**: $83.32 a month, 500 feeds, 10 team members and API access.

The pricing page says yearly billing saves $20, $40 and $200 a year on the three plans, and each paid plan includes 5 AI credits a month.

Upvote RSS has no plans and no paid features. It is one light app with no database, so it runs on the smallest server, and the cost is the same at 5 feeds or 500. If you turn on AI summaries, your AI provider charges for them, or you use your own Ollama server.

### Which sites each covers

This is the biggest difference. RSS.app takes a link to a blog, news site or social profile and makes a feed, and it can turn any subreddit, Reddit search or Reddit user into a feed.

Upvote RSS covers a short list of sites: Reddit subreddits, Hacker News (front page, best, new, Ask and Show), Lemmy and PieFed communities, Mbin magazines, Lobsters, and popular GitHub projects by language and topic. It cannot make feeds from other websites.

### Filtering by upvotes

Upvote RSS exists to let a busy community through slowly. Each feed has one of three filters:

- **Score**: only posts above a minimum score.
- **Threshold**: only posts above a share of the community's usual score, worked out from the past month's hot posts (not for Lobsters).
- **Posts per day**: about the number of posts a day you choose, based on the community's recent history.

You preview the posts a filter lets through before you copy the feed link. You can also leave out old posts and, for Reddit, NSFW posts.

RSS.app's paid plans filter by allow and block keyword lists and advanced filters.

### What goes into each feed item

Upvote RSS can fill each item with the linked article's clean text and main picture, the post's videos, images and galleries, the most upvoted comments, the post's score, an estimated reading time and a link back to the discussion. If you connect OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek or your own Ollama, it adds a short summary above each article. Feeds with article text and summaries can be slow to build.

RSS.app does more with a feed once it exists: website widgets, email digests, alerts, webhooks, bundles of several feeds and, on Pro, an API.

### Reddit, accounts and upkeep

Upvote RSS needs your own free Reddit API app for Reddit feeds, and Reddit's API rules apply; the public copy at upvote-rss.com does not offer Reddit at all. Upvote RSS has no accounts, so anyone with its address can build feeds. It is a small project kept up by one developer. RSS.app handles accounts, sources and upkeep for you.
