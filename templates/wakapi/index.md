---
tagline: Self-hosted coding time stats from your WakaTime editor plugins.
category: developer-tools
alternativeTo: [wakatime]
ease: some-setup
easeNote: You create your account, then paste your Wakapi address and API key into the WakaTime plugin in each developer's editor.
license: MIT
goodFor: Developers and small dev teams who want coding-time stats with full history on their own server
features:
  - title: See where your coding time goes
    text: Time per project, language, editor, machine and operating system, for today, the past week, month or any dates you pick.
  - title: Keep the editor plugins you know
    text: Wakapi works with WakaTime's free plugins for VS Code, JetBrains IDEs, Vim and many other editors.
  - title: Follow your days and your year
    text: A daily timeline, an hour-by-hour breakdown and a year-long activity calendar show when you work.
  - title: Check every project
    text: A projects page lists everything you have worked on, with its own stats and first and last activity.
  - title: Get a weekly report
    text: Wakapi can e-mail each person a summary of their coding week.
  - title: Share what you choose
    text: Add a coding-time badge to a project page, join an opt-in leaderboard, or make chosen stats public.
switching:
  gain:
    - Your whole coding history, with no time limit on what the dashboard shows
    - File and project names stay on your server instead of a third party's
    - No subscription for each developer
    - It can keep sending your activity on to WakaTime while you try it
  different:
    - Fewer features than WakaTime, with no goals and no team or organisation dashboards
    - Fewer integrations, and only part of WakaTime's API, so some third-party WakaTime tools may not work
    - No phone app; the dashboard works in a browser
faq:
  - q: Is Wakapi free?
    a: Yes, Wakapi is free and open source under the MIT licence, with no paid features in the self-hosted version. You pay only for the server it runs on.
  - q: Is Wakapi a good alternative to WakaTime?
    a: Yes, if you mainly want to see how long you code per project, language and editor, with your full history on your own server. Wakapi does less than WakaTime, with no goals, no team dashboards and fewer integrations.
  - q: How do I connect my editor to Wakapi?
    a: "Install the WakaTime plugin for your editor, then set its server address to your Wakapi address followed by /api and use the API key from Wakapi's settings. Both go in the plugin's settings file (.wakatime.cfg), and your coding time then shows on the Wakapi dashboard."
  - q: How do I sign in to Wakapi the first time?
    a: "Wakapi has no default login: open your Wakapi address, go to sign up and create your account, and the first account created is the admin. Anyone with the address can sign up after that, so share it only with your team."
  - q: Can I import my WakaTime data into Wakapi?
    a: Yes, Wakapi has a WakaTime import under Settings, Integrations, that takes your WakaTime API key or a WakaTime data export. The import has been unavailable at times, so keep your WakaTime export until you have checked that your history arrived.
  - q: Can I use Wakapi and WakaTime at the same time?
    a: Yes, Wakapi can pass every bit of activity it receives on to WakaTime, so both dashboards stay up to date while you compare them.
  - q: How do I back up self-hosted Wakapi?
    a: "Back up Wakapi's one volume (wakapi-db-data), which holds its database with your accounts and coding history, and keep a copy of the PASSWORD_SALT and DB_PASSWORD variables; PASSWORD_SALT must never change, or nobody can sign in. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The Wakapi dashboard for the past 30 days, with a filter bar, summary cards for total coding time, top project, top language and top editor, a bar chart of time per project and pie charts of time by language and by editor"
    caption: "The dashboard: total coding time and how it splits across projects, languages and editors."
  - src: screenshots/activity.webp
    alt: "Wakapi's activity charts: a daily timeline of coding time stacked by project, an hour-by-hour breakdown and a year-long activity calendar"
    caption: "When you code, by day, by hour and across the year."
  - src: screenshots/projects.webp
    alt: "The Wakapi projects page listing four projects with their language icons and first and last activity dates, and a project search box"
    caption: "Every project you have worked on, with its first and last activity."
---

Wakapi is a free, open-source, self-hosted coding time tracker that works with WakaTime's editor plugins and replaces WakaTime's paid dashboard. It records how long you spend coding, and splits that time by project, language, editor, machine and operating system, all kept on your own server.

You keep the WakaTime plugin you already use in VS Code, a JetBrains IDE, Vim or another editor, and point it at your Wakapi address instead. The dashboard then shows your coding time for any date range, a daily timeline and a year of activity, with no limit on how far back you can look. A bakery with one developer building its online shop, for example, could see how many hours went into the shop this month compared with the stock system.

Wakapi has an import for your WakaTime history, and it can keep sending activity to WakaTime while you compare. It can also e-mail weekly reports and show a coding-time badge on a project page. It does less than WakaTime, with no goals or team dashboards, and there is no phone app, though the dashboard works in a phone's browser.

Cloudgate installs Wakapi on a server Cloudgate provides or one you connect, together with the database it needs, and gives it a secure web address. Open it, create your account, then connect your editor.
