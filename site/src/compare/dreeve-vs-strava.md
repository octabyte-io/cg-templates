---
app: dreeve
vs: strava
vsUrl: https://www.strava.com
title: "Dreeve vs Strava: price, stats and privacy"
description: "Dreeve vs Strava: Dreeve is a free, self-hosted stats dashboard for your own workouts; Strava is a social app with a subscription. Compare price and features."
lede: "Dreeve or Strava comes down to deep personal stats against a social network: Dreeve is a free, open-source dashboard on your own server that turns your workout files into Eddington numbers, heatmaps and gear stats, while Strava records and syncs on its own, with a feed, kudos, segment leaderboards and a paid subscription. Dreeve suits one athlete who wants detailed numbers without a subscription. Strava suits people who want friends, challenges and phone apps."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no premium tier; you pay only for the server"
    vs: "Free account; subscription $11.99 a month or $79.99 a year (US prices, before tax)"
  - label: Hosting
    app: "On your own server; no hosted service"
    vs: "Strava's cloud only"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary"
  - label: Getting workouts in
    app: "Upload FIT, TCX or GPX files; optional connectors for Garmin, Polar, Wahoo, COROS and others"
    vs: "Record in Strava's app, or sync from most GPS watches, bike computers and apps"
  - label: Stats
    app: "Eddington number, heatmap, best efforts, monthly stats, milestones and a yearly Rewind, all free"
    vs: "Training history, advanced analysis, goals and Fitness Score on the subscription"
  - label: Social
    app: "None: no feed, kudos or followers; segment history is only your own"
    vs: "Feed, follows, kudos, clubs, challenges and global segment leaderboards"
  - label: Phone app
    app: "None; the dashboard works in a phone's browser and can be added to the home screen"
    vs: "Official iPhone and Android apps"
  - label: Accounts
    app: "One athlete per install"
    vs: "One account per person; a family plan covers four"
chooseApp:
  - "You want deep stats on your own training, such as your Eddington number, a heatmap of every route and best efforts, without a subscription."
  - "You want your whole training history, routes included, on your own server."
  - "You use several watches or bike computers and want all their files in one place."
  - "You want to track the distance and maintenance on each bike and pair of shoes."
  - "You want an open-source app (AGPL-3.0) with every feature free."
chooseVs:
  - "You want a feed, kudos, clubs, challenges and global segment leaderboards, none of which Dreeve has."
  - "You want new workouts to arrive on their own from your phone or watch, with no files to upload."
  - "You want official iPhone and Android apps to record with."
  - "Several people in your household want accounts: Dreeve is one athlete per install."
  - "You would rather not run a server, its updates and backups yourself."
moving: "Request your account download on Strava's website (Settings, My Account, then Download your account); Strava emails a link, which can take a few hours. Unzip the archive, decompress the activity files and upload them to Dreeve, or drop them in its import folder; duplicates are skipped, so running the import again is safe. This needs no Strava subscription. Kudos, comments, followers and Strava's segment leaderboards stay on Strava. Dreeve can also pull activities, segments, challenges and trophies straight from Strava's API, but since June 1, 2026 Strava requires a paid subscription for that, and this template is set up for file import."
faq:
  - q: Is Dreeve better than Strava?
    a: "Dreeve is better than Strava for one athlete who wants deep personal statistics, such as Eddington numbers, heatmaps, best efforts and gear tracking, free and on their own server. Strava is better for people who want a social feed, kudos, challenges, global segment leaderboards and automatic recording in its phone apps."
  - q: Is Dreeve free?
    a: "Yes. Dreeve is free and open source under the AGPL-3.0 licence, with no premium tier, while Strava keeps its route, analysis and leaderboard features for a paid subscription. To run Dreeve you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Strava cost compared with Dreeve?
    a: "As of December 2026, Strava's US prices are $11.99 a month or $79.99 a year for one person, and $139.99 a year for a family plan of four accounts, before tax. Dreeve has no subscription; you pay only for the server it runs on."
  - q: Can I import my Strava history into Dreeve?
    a: "Yes. Download your Strava archive, decompress the activity files and upload them to Dreeve, which needs no Strava subscription. Live sync with Strava's API also works in Dreeve, but Strava has required a paid subscription for API access since June 1, 2026."
  - q: Is Dreeve the same as Statistics for Strava?
    a: "Yes. Dreeve is the new name of Statistics for Strava, the same open-source project. Despite the old name, Dreeve now also imports FIT, TCX and GPX files and syncs from other services, so you can use it without Strava at all."
sources:
  - title: Strava subscription and plans
    url: https://www.strava.com/subscription
  - title: Strava pricing
    url: https://www.strava.com/pricing
  - title: Strava bulk export
    url: https://support.strava.com/hc/en-us/articles/216918437-Exporting-your-Data-and-Bulk-Export
  - title: Dreeve as a Strava alternative
    url: https://dreeve.app/strava-alternative
  - title: Dreeve on GitHub (README)
    url: https://github.com/dreeveapp/dreeve
  - title: Dreeve Strava import
    url: https://docs.dreeve.app/importing/strava-import
---

### Dreeve and Strava pricing

As of December 2026, a Strava account is free, and the free plan lets you record activities, join the community and use the safety features. Strava lists these plans in US dollars, before tax:

- **Individual**: $11.99 a month, or $79.99 a year, with a 30-day free trial.
- **Family**: $139.99 a year for four accounts, billed yearly only.
- **Student**: $39.99 a year for verified students, billed yearly only.
- **Strava + Runna**: $149.99 a year, with Runna's training plans, billed yearly only.

Routes with offline maps and suggestions, segment leaderboards and advanced training analysis are on the subscription.

Dreeve has no premium tier and no locked features. Your cost is the server it runs on.

### Stats on your own training

This is where Dreeve is strongest. It shows a dashboard of recent activities, weekly stats and training load, a list of every activity you can filter and sort, and a page for each workout with its route on a map and charts of speed, heart rate and elevation. On top of that come your Eddington number and how close the next one is, a heatmap of every route, best efforts, segments, a milestones timeline and a yearly Rewind. Gear pages follow the distance on each bike and pair of shoes and their maintenance. Automation rules can fill in gear, mark commutes and set sport types as new activities arrive.

On Strava, recording and the community are free, while training history, advanced analysis, goals and the Fitness Score are on the subscription.

### Social features

Strava is a large social network: you follow athletes anywhere, give kudos, join clubs and challenges, and compete on segment leaderboards.

Dreeve has none of that. It is a personal dashboard for one athlete, and its segment pages show only your own efforts. One install holds one athlete, so each person needs their own Dreeve. Once set up, its dashboard pages open for anyone who has the address; only the admin panel, where you upload files and change settings, needs a sign-in.

### Getting workouts in

Strava records in its own iPhone and Android apps and syncs from most watches and bike computers.

Dreeve has no phone app for recording. You upload FIT, TCX or GPX files from any device, and Dreeve skips duplicates. Its optional connectors, which run as separate containers, can sync from Garmin Connect, Polar Flow, Wahoo, COROS and others, and it can import from Strava's API if you have a Strava subscription. This template is set up for file import.
