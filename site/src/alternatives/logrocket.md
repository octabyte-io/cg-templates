---
apps:
  traceway:
    fit: "Records session replays of websites and of Flutter, iOS and Android apps, linked to the errors, logs and traces from the same visit, with Core Web Vitals from every visit, visitor paths and error tracking grouped into issues. Recordings are kept 30 days by default and there is no session quota. LogRocket goes further on product analytics and AI summaries of sessions, and Traceway's browser or mobile SDK replaces LogRocket's in your app."
    import: no
moving: |
  There is no import from LogRocket, so past recordings stay there. Open Traceway's address and register; the first account creates the organization. Create a project, then swap LogRocket's SDK for Traceway's browser SDK for React, Vue, Svelte or plain JavaScript, or its Flutter, iOS, Android or React Native SDK, with the project token, and check that new sessions appear. Add OpenTelemetry to your backend too if you want each replay linked to its server traces. Recreate alerts for the errors you care about in Slack, a webhook or Telegram, then remove LogRocket.
faq:
  - q: "Does Traceway record sessions like LogRocket?"
    a: "Yes. Traceway records session replays for websites and for Flutter, iOS and Android apps, and links each one to the errors, logs and traces from the same visit."
  - q: "Is there a session limit in Traceway?"
    a: "No. Self-hosted Traceway has no session quota or fee. Recordings are kept 30 days by default and use disk space on your server."
  - q: "Does Traceway show page speed like LogRocket?"
    a: "Yes. Traceway's real user monitoring collects Core Web Vitals from every visit, and its endpoint pages show how fast your backend answers, with p50, p95 and p99 response times."
  - q: "Can Traceway replace Sentry as well as LogRocket?"
    a: "Yes. Traceway groups errors into issues with readable stack traces and mobile crash reports, so one app covers both jobs; see the [Sentry alternatives](/alternatives/sentry/) for how it compares."
developer: "Partly. Cloudgate installs Traceway on your server and gives it a secure web address, but a developer swaps LogRocket's SDK in your website or app for Traceway's, much as adding LogRocket needed."
---

LogRocket is a hosted session replay and frontend monitoring service: its SDK records what people do in your website or mobile app, so you can watch a session back with its errors, console logs and network requests, with product analytics and AI summaries on top. It prices by the sessions recorded each month, with 1,000 free and paid plans for more.

Teams look for a LogRocket alternative when the bill grows with every session they record, or when they would rather keep recordings of their users on their own servers. Self-hosted Traceway records session replays and frontend errors with no session quota, and it is also a full monitoring app, with error tracking, traces, logs and uptime checks, under the MIT licence. It has less product analytics than LogRocket. For error tracking on its own, see the Sentry alternatives.
