---
tagline: Self-hosted CAPTCHA that stops form bots without image puzzles.
category: security
alternativeTo: [recaptcha, hcaptcha, cloudflare-turnstile, friendly-captcha]
ease: some-setup
easeNote: You sign in with the admin key Cloudgate created, make a site key, then add the widget and a server check to your website's form.
license: Apache-2.0
goodFor: Websites that want to stop form spam without Google, puzzles or per-request fees
features:
  - title: No image puzzles
    text: Visitors tick one box, or see nothing at all, while their browser solves a short check in about a second.
  - title: Protect every website from one place
    text: Make a site key for each website or form, each with its own secret, settings and statistics.
  - title: See what gets stopped
    text: A dashboard shows how many checks passed, were flagged or were blocked, with each event's browser and country.
  - title: Choose how strict to be
    text: Pick relaxed, balanced or strict, and decide whether automation tools, scripted clicks and AI agents are flagged or blocked.
  - title: Make it harder for suspicious traffic
    text: Rules give a tougher puzzle to visitors who ask too often or come from networks or countries you pick.
  - title: Get told when something happens
    text: Send alerts about blocked traffic and updates to Slack, Discord, Telegram or your own address.
  - title: Speaks your visitors' language
    text: The checkbox comes in English and nine other languages, and you can change its wording and colours.
switching:
  gain:
    - Your visitors' data goes to your server, not to Google or Cloudflare
    - No image puzzles for your visitors to solve
    - No monthly quota and no fee per check
    - The widget sets no cookies
  different:
    - Someone has to add the widget and a server check to your website's form
    - No risk score like reCAPTCHA v3 and no shared threat network like Cloudflare's
    - Your Cap server has to stay online, or forms can't be checked
    - A puzzle makes bots pay a cost; it can't make abuse impossible
faq:
  - q: Is Cap free?
    a: Yes, Cap is free and open source under the Apache 2.0 licence, with no paid edition and no fee per check. You pay only for the server it runs on.
  - q: Is Cap a good alternative to reCAPTCHA?
    a: Yes, if you want to stop form spam without sending your visitors to Google or making them solve image puzzles. Cap has no monthly quota, but it has no risk score like reCAPTCHA v3, so pick reCAPTCHA if you rely on that score.
  - q: Do my visitors have to solve puzzles with Cap?
    a: No, Cap never shows image puzzles. The visitor's browser solves a short proof-of-work task and a browser check in the background, which takes about a second on a computer and one to two seconds on a recent phone.
  - q: How do I switch from reCAPTCHA, hCaptcha or Turnstile to Cap?
    a: Switching to Cap means swapping the widget on your form for Cap's and pointing your website's server check at your Cap address with Cap's secret key. Cap's check accepts the same two fields as reCAPTCHA, hCaptcha and Turnstile, so code that only reads the yes-or-no answer needs little more than the new address and secret.
  - q: How do I sign in to Cap the first time?
    a: "You sign in to Cap with the admin key Cloudgate created, which is ADMIN_KEY on the stack's Variables tab ([user guide](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)). There is no username. Open your Cap address, paste the key, then choose Create site key and copy the site key and secret key it shows."
  - q: Does Cap use cookies or send data to other companies?
    a: No, Cap's widget sets no cookies, and the checks and their data stay on your server. By default the widget's files load from the jsDelivr network; Cap can serve them itself if you want no outside requests at all.
  - q: How do I back up self-hosted Cap?
    a: "Back up Cap's two volumes together: cap-data, with the statistics and events, and valkey-data, with your site keys, settings and rules. Keep a copy of the ADMIN_KEY variable too, because Cap uses it to lock the secrets it stores. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The Cap overview for one site key: totals for challenges, passed, flagged, blocked, failed and average solve time over the past 7 days, an hourly bar chart of passed, flagged and blocked checks, and charts of risk scores and solve times"
    caption: "The overview: how many checks passed, were flagged or were blocked this week."
    credit: { text: "Cap · Apache-2.0", url: "https://github.com/tiagozip/cap/blob/main/assets/shots/overview-light.png" }
  - src: screenshots/events.webp
    alt: "The Cap events page in dark mode, with tabs for allowed, flagged, failed, blocked and rate-limited checks, a chart of the past day and a list of checks showing the decision, risk score, browser and country of each"
    caption: "Every check, with its decision, browser and country."
    credit: { text: "Cap · Apache-2.0", url: "https://github.com/tiagozip/cap/blob/main/assets/shots/events-dark.png" }
  - src: screenshots/protection-settings.webp
    alt: "The Cap protection page in dark mode, with relaxed, balanced and strict presets, a difficulty slider, and flag or block choices for automation tools, scripted clicks, robotic movement and AI agents"
    caption: "Protection settings: how strict to be and what to block."
    credit: { text: "Cap · Apache-2.0", url: "https://github.com/tiagozip/cap/blob/main/assets/shots/protection-dark.png" }
---

Cap is a free, open-source, self-hosted CAPTCHA that stops spam bots on your forms without image puzzles, as an alternative to Google reCAPTCHA, hCaptcha and Cloudflare Turnstile. Instead of asking people to click traffic lights, it has the visitor's browser solve a short task in the background, usually in about a second, and checks that a real browser did it.

Everything runs on your own server, so your visitors' data is not sent to Google or Cloudflare, the widget sets no cookies, and there is no monthly quota or fee per check. A small online shop, for example, could put Cap on its contact and sign-up forms to stop fake accounts and spam messages, then see on the dashboard how many bots were blocked each day.

Cap has two parts: a small checkbox for your form and the Cap server, which hands out the tasks, confirms the answers and has a dashboard with statistics, protection settings and rules. Adding it to a website means pasting the widget into the form and adding one check on your website's server, so it suits sites where you or a developer can edit the form.

Cloudgate installs Cap on your server with a secure web address and creates its admin key for you.
