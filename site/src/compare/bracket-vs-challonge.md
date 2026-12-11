---
app: bracket
vs: challonge
vsUrl: https://challonge.com/
title: "Bracket vs Challonge: formats, price, hosting"
description: "Bracket vs Challonge: Bracket is free, open source and self-hosted with no plan limits; Challonge is hosted, with more formats and sign-up. Compare features."
lede: "Bracket or Challonge comes down to hosting and formats: Bracket is free, open-source tournament software on your own server with no plans or participant caps, while Challonge is a hosted bracket maker with a free plan, a paid Premier plan and more formats. Bracket suits clubs and schools running groups, knock-outs or Swiss rounds on courts. Challonge suits organisers who need double elimination, online sign-up or entry fees."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid plan; you pay only for the server"
    vs: "Free plan with ads; paid Premier subscription removes ads and raises limits"
  - label: Hosting
    app: "On your own server"
    vs: "Challonge's own website only"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary"
  - label: Formats
    app: "Single elimination, round robin and Swiss"
    vs: "Single and double elimination, round robin, Swiss, free for all, leaderboard and racing formats"
  - label: Stages
    app: "Several stages per tournament, such as groups that feed a knock-out from group places"
    vs: "Two-stage tournaments: a group stage, then a final stage"
  - label: Courts and times
    app: "One button puts every match on a court and a start time; drag matches to move them"
    vs: "Stations (courts, tables, consoles) with optional auto-assign; start times set per match"
  - label: Player sign-up and fees
    app: "None; the organiser adds teams, or pastes a list"
    vs: "Public sign-up page, check-in and paid entry through the organiser's Stripe account"
  - label: Size limits
    app: "No limit on tournaments, teams or matches"
    vs: "Up to 256 participants on a free account, 512 in a Premier PRO Community"
chooseApp:
  - "You want no plans, ads or participant caps: self-hosted Bracket has none, so a bigger event costs nothing extra."
  - "You run a day of matches on several courts and want Bracket to build the whole timetable, with match length and breaks."
  - "You want groups that feed a knock-out from places such as 1st of Group A, in one tournament."
  - "You want your teams, players and results on your own server, under an open-source licence (AGPL-3.0)."
chooseVs:
  - "You need double elimination, free for all or racing formats, which Bracket does not have."
  - "Players should sign up themselves, check in, or pay an entry fee online; Challonge does all three and Bracket does none."
  - "You want communities with followers, announcements and player ratings across many tournaments."
  - "You'd rather not run a server: Challonge is ready in a browser and players can sign in with Discord or Facebook."
  - "You want to embed a live bracket on your own website with Challonge's embed code."
moving: "Bracket cannot import from Challonge, so start new tournaments in Bracket and keep finished Challonge brackets where they are. Copy your participant list from Challonge or a spreadsheet and paste it into Bracket, one team or player per line. Then build the stages, for example round-robin groups followed by a single-elimination knock-out, add your courts, match length and breaks, and schedule every match with one button. Share Bracket's public tournament page in place of the Challonge link. Double-elimination brackets, sign-up pages, check-in, entry fees and community ratings have no Bracket equivalent and do not carry over."
faq:
  - q: Is Bracket better than Challonge?
    a: "Bracket is better than Challonge for clubs and schools that run round-robin groups, knock-outs or Swiss rounds on courts and want a free, self-hosted tool with no plan limits. Challonge is better for organisers who need double elimination, online sign-up, check-in or paid entry."
  - q: Is Bracket free?
    a: "Yes. Bracket is free and open source under the AGPL-3.0 licence, with no paid plan and no limit on tournaments or teams, while Challonge has a free plan with ads and a paid Premier plan. To run Bracket you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Does Bracket support double elimination like Challonge?
    a: "No. Bracket supports single elimination, round robin and Swiss, and can chain them, such as groups followed by a knock-out. Challonge offers double elimination, so if you need it, Challonge is the better choice."
  - q: Can players sign up for a Bracket tournament like on Challonge?
    a: "No. In Bracket the organiser adds the teams and players, one by one or by pasting a list. Challonge can host a public sign-up page with check-in and paid entry, which Bracket does not have."
  - q: Can I import my Challonge tournaments into Bracket?
    a: "No. Bracket has no importer for Challonge. You can paste your Challonge participant list into Bracket, one name per line, and set up the stages and courts again."
  - q: Can Challonge schedule matches on courts like Bracket?
    a: "Partly. Challonge has stations, which can be courts or tables, can assign matches to them automatically, and lets you set a start time per match. Bracket schedules every unscheduled match on a court and a start time in one step, using your match length and breaks."
sources:
  - title: Challonge competition formats
    url: https://kb.challonge.com/en/article/learn-about-challonge-competition-formats-1f8j1cf/
  - title: Challonge communities and Premier PRO Community
    url: https://kb.challonge.com/en/article/how-to-setup-a-community-on-challongecom-ashyc9/
  - title: Challonge stations
    url: https://kb.challonge.com/en/article/how-to-create-and-assign-stations-j1xavx/
  - title: Challonge match times
    url: https://kb.challonge.com/en/article/how-to-set-times-for-matches-1jooy8g/
  - title: Challonge sign-up page
    url: https://kb.challonge.com/en/article/hosting-a-sign-up-page-hsknjd/
  - title: Challonge paid tournaments
    url: https://kb.challonge.com/en/article/hosting-paid-tournaments-6ifalx/
  - title: Challonge free for all tournaments
    url: https://kb.challonge.com/en/article/how-to-host-a-free-for-all-tournament-on-challonge-133o8hj/
  - title: Challonge getting started for hosts
    url: https://kb.challonge.com/en/article/welcome-to-challonge-heres-how-to-get-started-as-a-host-nz3bvg/
  - title: Bracket on GitHub
    url: https://github.com/evroon/bracket
  - title: Bracket usage guide
    url: https://docs.bracketapp.nl/docs/usage/guide
---

### Bracket and Challonge pricing

Bracket has no plans. It is free and open source, with no limit on tournaments, teams or matches, and no ads. Your cost is the server it runs on.

As of December 2026, Challonge has a free account and a paid subscription called Premier. Challonge's help pages say what Premier adds:

- **No ads** on your PRO Community and its tournaments, for you and your visitors.
- **Bigger tournaments**: up to 512 participants, against 256 on a free account and basic community.
- **No Challonge fee on paid entry**: free accounts pay a $0.75 service fee per transaction, Premier pays $0. Stripe's own card fees apply either way.
- **Free for all matches of up to 100 participants**, against 16 on a free account, plus larger match attachments and extra rating settings.

Challonge's pricing page would not load when we checked, so this page does not quote Premier's price. Check it on challonge.com before you decide.

### Tournament formats and stages

Bracket offers three formats: single elimination, round robin and Swiss. It draws each Swiss round from the results so far, and you can mark teams inactive to skip a round. You can chain stages, so round-robin groups fill a knock-out bracket from places such as 1st of Group A and 2nd of Group B.

Challonge has more formats: single and double elimination, round robin (once, twice or three times), Swiss, free for all and leaderboard, plus racing formats. Its two-stage tournaments run a group stage and then a final stage, and either can use single or double elimination, round robin or Swiss.

### Courts, schedules and the venue screen

This is where Bracket is strongest. You add courts, a match length and a break between matches, and one button puts every unscheduled match on a court and a start time. When a game runs late, you drag matches to another court or time. Each tournament gets a public page with the schedule and standings and your logo, and a full-screen mode for a TV at the venue.

Challonge has stations, which can be courts, tables or consoles, and can assign matches to them automatically. You set a start time match by match, and Premier adds a station queue view that shows current and upcoming matches full screen.

### Sign-up, payments and communities

Challonge is built around players taking part online. It can host a public sign-up page with a waiting list, check-in, and paid entry through the organiser's own Stripe account. Players need a Challonge account, and can sign in with Discord or Facebook. Communities add followers, announcements and player ratings, and brackets can be embedded on your own website.

Bracket has none of these. The organiser adds the teams and players, and everyone else follows the public page without an account. It has no entry fees, no phone app (it works in a phone's browser) and no import or export.

### Hosting and your data

Challonge runs only on Challonge's website, so there is nothing to install or maintain. Bracket runs on your own server, with its data in your own PostgreSQL database. You look after the server, its updates and its backups, and in return there are no ads or limits and your results stay with you.
