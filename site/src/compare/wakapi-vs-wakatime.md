---
app: wakapi
vs: wakatime
vsUrl: https://wakatime.com
title: "Wakapi vs WakaTime: price, features, hosting"
description: "Wakapi vs WakaTime: Wakapi is free, open source and self-hosted, with all your coding history; WakaTime is a cloud service that charges for history and teams."
lede: "Wakapi or WakaTime comes down to history, cost and features: Wakapi is a free, open-source server that keeps all your coding stats on your own machine with no history limit, while WakaTime is a cloud service whose free plan shows one week and whose paid plans add goals and team reports. Wakapi suits developers and small teams who want plain coding-time stats they own. WakaTime suits teams that want goals, team dashboards, more integrations and no server to run."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with every feature; you pay only for the server"
    vs: "Free plan; Basic $9 and Premium $14 a month; Team $21 and Business $24 per developer a month"
  - label: Hosting
    app: "On your own server"
    vs: "WakaTime's cloud; the pricing page offers no self-hosted edition"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary service; the editor plugins are open source"
  - label: Dashboard history
    app: "All of it, with no time limit"
    vs: "1 week on Free, 2 weeks on Basic, your complete history from Premium"
  - label: Editor plugins
    app: "WakaTime's own plugins and wakatime-cli, pointed at your Wakapi address"
    vs: "Open-source plugins for VS Code, JetBrains IDEs, Vim and many more editors"
  - label: Goals and teams
    app: "No goals and no team or organisation dashboards"
    vs: "Goals on every plan; team reports on Team; SSO, OIDC and SCIM on Business"
  - label: Leaderboards and sharing
    app: "Opt-in public leaderboard, README badges and public stats you choose"
    vs: "Public leaderboard; private leaderboards on paid plans; badges and embeddable charts"
  - label: Data export
    app: "No export button; a script in the repository downloads your heartbeats as CSV"
    vs: "Export and download your stats on Premium and above"
chooseApp:
  - "You want your whole coding history on the dashboard without paying for it."
  - "You don't want project and file names sent to a third party: every heartbeat stays on your server."
  - "You want no per-developer fee for a small team."
  - "You want to keep the WakaTime plugins you already use: only two lines in .wakatime.cfg change."
  - "You need an open-source licence (MIT) you can read and audit."
chooseVs:
  - "You use goals: WakaTime has programming goals on every plan, and Wakapi has none."
  - "You manage a team and want team dashboards, exportable team reports or private leaderboards."
  - "You rely on WakaTime's integrations, embeddable charts or its fuller API; Wakapi implements only part of WakaTime's API, so some third-party tools may not work."
  - "Your company needs single sign-on with SCIM provisioning, which WakaTime's Business plan includes."
  - "You want a managed service with no server to look after."
moving: "Create your account on your Wakapi page and copy your API key from Settings, API Keys. On each computer you code on, set api_url in ~/.wakatime.cfg to your Wakapi address followed by /api, and api_key to that key; your WakaTime plugins and wakatime-cli stay as they are. To bring your history across, open Settings, Integrations and import from WakaTime with your WakaTime API key or a WakaTime data export, then check that your past weeks appear on the dashboard, because the import depends on WakaTime's API. Wakapi can also relay each heartbeat to WakaTime, so both record while you compare them. WakaTime goals, team settings and integrations do not carry over."
faq:
  - q: Is Wakapi better than WakaTime?
    a: "Wakapi is better than WakaTime for developers who want free coding-time stats with no history limit and their data on their own server. WakaTime is better for teams that need goals, team dashboards, more integrations and a managed service."
  - q: Is Wakapi free?
    a: "Yes. Wakapi is free and open source under the MIT licence, with no paid features in the self-hosted version, while WakaTime charges from $9 a month for full features. To run Wakapi you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Does Wakapi work with the WakaTime plugins?
    a: "Yes. Wakapi works with WakaTime's free, open-source editor plugins and wakatime-cli. You set api_url in ~/.wakatime.cfg to your Wakapi address followed by /api and use your Wakapi API key."
  - q: Can I import my WakaTime data into Wakapi?
    a: "Yes. Wakapi imports WakaTime history under Settings, Integrations, using your WakaTime API key or a WakaTime data export. Check your Wakapi dashboard afterwards, because the import depends on WakaTime's API."
  - q: How much does WakaTime cost compared with Wakapi?
    a: "As of December 2026, WakaTime is free with one week of dashboard history, Basic is $9 and Premium $14 a month, and Team and Business are $21 and $24 per developer a month, billed monthly. Wakapi has no licence fee; you pay only for its server."
  - q: Can I use Wakapi and WakaTime at the same time?
    a: "Yes. Wakapi can relay every heartbeat it receives to WakaTime, or you can list both servers in ~/.wakatime.cfg, so Wakapi and WakaTime both keep recording while you decide."
sources:
  - title: WakaTime pricing
    url: https://wakatime.com/pricing
  - title: WakaTime editor plugins
    url: https://wakatime.com/plugins
  - title: Wakapi README
    url: https://github.com/muety/wakapi/blob/master/README.md
  - title: Wakapi default configuration
    url: https://github.com/muety/wakapi/blob/master/config.default.yml
  - title: Wakapi
    url: https://wakapi.dev
---

### Wakapi and WakaTime pricing

As of December 2026, WakaTime has five plans:

- **Free**: 1 week of dashboard history, 1 programming goal and the public leaderboard.
- **Basic**: $9 a month ($99 a year), with 2 weeks of history, 3 goals and private leaderboards for 5 developers.
- **Premium**: $14 a month ($153.96 a year), with your complete coding history, unlimited goals and stats export.
- **Team**: $21 per developer a month ($231 per developer a year), for up to 100 developers, with exportable team reports.
- **Business**: $24 per developer a month ($264 per developer a year), for 100 to 1,000 developers, with SSO, OIDC and SCIM provisioning.

Wakapi has no licence fee and no paid features in the self-hosted version. Your cost is the server. Wakapi is a single small program that stores its data in SQLite by default, with MySQL, MariaDB and Postgres also supported.

### Same plugins, different server

Both tools track coding time the same way. An editor plugin sends small "heartbeats" while you work, and the server turns them into time per project, language, editor and machine. WakaTime's plugins are open source, and Wakapi accepts them: you change `api_url` in `~/.wakatime.cfg` to your Wakapi address and keep coding as before.

The difference is where the heartbeats go. With WakaTime, project and file names go to WakaTime's cloud. With Wakapi, they stay on a server you choose, and you look after its updates and backups.

### History and dashboards

Wakapi shows all your history, with a daily timeline, an hour-by-hour breakdown, a year-long activity calendar and a projects page. WakaTime's dashboard shows one week on its free plan and two on Basic; Premium and above show your complete history.

### What WakaTime has that Wakapi lacks

Wakapi's own README calls it "a small subset of WakaTime" with fewer features:

- **Goals.** WakaTime has programming goals on every plan; Wakapi has none.
- **Teams.** WakaTime has team reports, private leaderboards and single sign-on for companies. Wakapi has no team or organisation dashboards.
- **Integrations and API.** WakaTime has more integrations, embeddable charts and a fuller API. Wakapi implements part of WakaTime's API, so some third-party WakaTime tools may not work with it.
- **Export.** WakaTime Premium lets you download your stats. Wakapi has no export button; a script in its repository saves your heartbeats as CSV.

Wakapi does have an opt-in public leaderboard, README badges, weekly email reports and sign-in with OpenID Connect.
