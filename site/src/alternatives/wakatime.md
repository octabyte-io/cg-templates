---
apps:
  wakapi:
    fit: "Records your coding time from the same free WakaTime editor plugins and shows it per project, language, editor, operating system and machine, with a daily timeline, a year-long activity heatmap, an opt-in leaderboard, README badges and weekly email reports, and no limit on history. It implements only part of WakaTime's API and has fewer features: no goals, no team or organisation dashboards, no embeddable charts and fewer integrations, so some third-party WakaTime tools may not work with it."
    import: yes
moving: |
  Create your account on your Wakapi page, then open Settings, API Keys and copy your API key. In the `~/.wakatime.cfg` file on each computer you code on, set `api_url` to your Wakapi address followed by `/api` and `api_key` to that key. Your WakaTime editor plugins and `wakatime-cli` stay as they are and start sending to Wakapi.

  To bring your history across, open Settings, Integrations and import from WakaTime with your WakaTime API key or a WakaTime data export. Check that your past weeks appear on the dashboard afterwards. Wakapi can also pass every heartbeat on to WakaTime, so you can run both side by side while you decide. Once your account exists, turn off sign-up if the server is only for you or your team; invite codes still work.
faq:
  - q: "Does Wakapi work with the WakaTime plugins?"
    a: "Yes. Wakapi works with WakaTime's free, open-source editor plugins for VS Code, JetBrains IDEs, Vim, Neovim and many more, and with `wakatime-cli`. You change `api_url` in `~/.wakatime.cfg` to point at your Wakapi server and add your Wakapi API key."
  - q: "Can I import my WakaTime history into Wakapi?"
    a: "Yes. Wakapi imports from WakaTime under Settings, Integrations, using your WakaTime API key or a WakaTime data export. Check the result on your dashboard, because the import depends on WakaTime's API."
  - q: "Can I use Wakapi and WakaTime at the same time?"
    a: "Yes. Wakapi can relay each heartbeat it receives to WakaTime, so both keep recording while you compare them."
  - q: "What does WakaTime have that Wakapi doesn't?"
    a: "Goals, team and organisation dashboards, embeddable charts, more integrations such as GitLab, and a larger API. Wakapi covers personal and small-team coding stats, with a leaderboard, badges and weekly email reports."
  - q: "How much history does Wakapi keep?"
    a: "All of it. Wakapi keeps every heartbeat on your server with no history limit, while WakaTime's free plan shows only the last week on its dashboard."
cost: "Yes. Wakapi is free and open source under the MIT licence, with every feature included and no per-developer fee. To run it you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
developer: "No. Cloudgate installs Wakapi and gives it a secure web address. Each person then changes two lines in the `~/.wakatime.cfg` file on their computer, the server address and their API key, and keeps using the WakaTime plugins they already have."
---

WakaTime is a hosted service that tracks how long you spend coding. Free, open-source plugins for VS Code, JetBrains IDEs, Vim and other editors send small "heartbeats" while you work, and WakaTime turns them into a dashboard of time per project, language and editor, with goals, leaderboards and team reports.

Developers look for a WakaTime alternative because of its limits and its data. When we checked WakaTime's pricing page in December 2026, the free plan showed only one week of dashboard history, and paid plans ran from $9 a month for one person to $24 per developer a month for businesses. Every heartbeat also carries project and file names to WakaTime's servers. Wakapi keeps the same plugins but sends the heartbeats to a server of your own, with all your history kept for free. It is a smaller tool than WakaTime: you give up goals and team dashboards, and you look after the server yourself.
