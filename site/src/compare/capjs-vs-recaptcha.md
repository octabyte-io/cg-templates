---
app: capjs
vs: recaptcha
vsUrl: https://cloud.google.com/security/products/recaptcha
title: "Cap vs reCAPTCHA: price, privacy and puzzles"
description: "Cap vs reCAPTCHA: Cap is a free, self-hosted CAPTCHA with no image puzzles or quota; reCAPTCHA is Google's service, billed past 10,000 checks a month."
lede: "Cap or reCAPTCHA comes down to who runs the check: Cap is a free, open-source CAPTCHA on your own server, with no image puzzles, no cookies and no monthly quota, while Google reCAPTCHA sends each check to Google and bills beyond 10,000 assessments a month. Cap suits websites that want to stop form spam without Google. reCAPTCHA suits sites that need a risk score, phone app SDKs or fraud checks such as password and carding defense."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no fee per check; you pay only for the server"
    vs: "10,000 assessments a month free; Premium $8 flat up to 100,000, then $1 per 1,000"
  - label: Hosting
    app: "On your own server: the Cap server and a Valkey database"
    vs: "Google's cloud only, managed through a Google Cloud project"
  - label: Source code
    app: "Open source, Apache 2.0"
    vs: "Proprietary"
  - label: What visitors see
    app: "One checkbox, a floating widget or nothing at all; never image puzzles"
    vs: "Nothing (score-based), or the \"I'm not a robot\" checkbox that may show image challenges"
  - label: Privacy and cookies
    app: "Checks go to your server; the widget sets no cookies"
    vs: "Checks go to Google; sets a necessary _GRECAPTCHA cookie"
  - label: Risk score
    app: "Pass or fail for your code; risk scores shown on the dashboard"
    vs: "A score from 0.0 to 1.0 with reason codes"
  - label: Phone apps
    app: "No app SDKs; the widget works on phone browsers"
    vs: "iOS and Android SDKs on every tier"
  - label: Fraud protection
    app: "Account protection for sign-ins is an experimental beta, off by default"
    vs: "Password, carding and chargeback defense on Premium and Enterprise"
chooseApp:
  - "You don't want your visitors' form checks sent to Google."
  - "You want no image puzzles: visitors tick one box, or see nothing, while the browser solves a short task in about a second."
  - "You want no monthly quota, no billing account and no fee per check."
  - "You want an open-source licence (Apache 2.0) and a dashboard of passed, flagged and blocked checks on your own server."
  - "You want to set the difficulty yourself, with rules that give harder puzzles to traffic you don't trust."
chooseVs:
  - "Your code relies on a risk score from 0.0 to 1.0 with reason codes, which Cap does not return."
  - "You need to protect iPhone or Android apps: reCAPTCHA has iOS and Android SDKs, and Cap has none."
  - "You want fraud checks beyond bots, such as password, carding and chargeback defense on reCAPTCHA Premium and Enterprise."
  - "You'd rather not run a server: Google keeps reCAPTCHA online, while your Cap server must stay up for your forms to work."
  - "Your traffic fits in 10,000 assessments a month, so reCAPTCHA costs you nothing."
moving: "There is no data to import: a CAPTCHA keeps no content to carry over. Sign in to Cap with the admin key Cloudgate created, click Create site key and copy the site key and secret key. On each form, replace the reCAPTCHA script and widget with Cap's widget, a script tag or the cap-widget package for React, Vue, Svelte and other frameworks. On your website's server, send the token to your Cap address's siteverify link instead of Google's: it takes the same secret and response fields as reCAPTCHA, so code that reads only the success answer needs just the new address and secret. Code that uses reCAPTCHA's score needs a new rule, because Cap returns none. Test the form, then delete the reCAPTCHA key in your Google Cloud project."
faq:
  - q: Is Cap better than reCAPTCHA?
    a: "Cap is better than reCAPTCHA for websites that want to stop form spam without image puzzles, without sending checks to Google and without a monthly quota. reCAPTCHA is better for sites that need a risk score, iPhone and Android app SDKs, or fraud checks such as password and carding defense."
  - q: Is Cap free?
    a: "Yes. Cap is free and open source under the Apache 2.0 licence, with no paid edition and no fee per check, while reCAPTCHA is free only up to 10,000 assessments a month. To run Cap you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does reCAPTCHA cost compared with Cap?
    a: "As of December 2026, reCAPTCHA is free up to 10,000 assessments a month. Its Premium tier then charges a flat $8 a month up to 100,000 assessments and $1 per 1,000 above that, and Enterprise is a yearly commitment at $1 per 1,000. Cap has no fee at any volume; you pay only for the server."
  - q: Do visitors have to solve image puzzles with Cap or reCAPTCHA?
    a: "Not with Cap, which never shows image puzzles: the visitor's browser solves a short proof-of-work task in about a second. reCAPTCHA's checkbox may show image challenges after the box is ticked, while its score-based keys show none."
  - q: Can I switch from reCAPTCHA to Cap without rewriting my server code?
    a: "Mostly. Cap's siteverify link takes the same secret and response fields as reCAPTCHA, so server code that reads only the success answer needs just Cap's address and secret, plus Cap's widget on the form. Code that uses reCAPTCHA's score needs a new rule, because Cap returns pass or fail."
  - q: Does Cap stop bots as well as reCAPTCHA?
    a: "Cap makes every attempt cost a bot time and computing power, and it can flag or block automation tools, scripted clicks and AI agents. It cannot make abuse impossible, and it has no global threat data like Google's, which feeds reCAPTCHA's risk score."
sources:
  - title: reCAPTCHA tier comparison and pricing
    url: https://docs.cloud.google.com/recaptcha/docs/compare-tiers
  - title: reCAPTCHA overview
    url: https://docs.cloud.google.com/recaptcha/docs/overview
  - title: reCAPTCHA key types
    url: https://docs.cloud.google.com/recaptcha/docs/keys
  - title: Migrate reCAPTCHA Classic keys to a Google Cloud project
    url: https://docs.cloud.google.com/recaptcha/docs/migrate-recaptcha
  - title: reCAPTCHA FAQ
    url: https://developers.google.com/recaptcha/docs/faq
  - title: Cap compared with reCAPTCHA
    url: https://trycap.dev/guide/alternatives/recaptcha
  - title: Migrating from reCAPTCHA to Cap
    url: https://trycap.dev/guide/alternatives/migrate-from-recaptcha
  - title: Cap server (capd) guide
    url: https://trycap.dev/guide/capd/
  - title: Cap compliance and privacy
    url: https://trycap.dev/guide/compliance
  - title: Cap licence
    url: https://github.com/tiagozip/cap/blob/main/LICENSE
---

### Cap and reCAPTCHA pricing

As of December 2026, Google sells reCAPTCHA in three tiers, priced in US dollars:

- **Essentials**: free up to 10,000 assessments per calendar month.
- **Premium**: needs a billing account in Google Cloud. The first 10,000 assessments a month are free, 10,001 to 100,000 cost a flat $8 a month, and above 100,000 it is $1 per 1,000 assessments, paid monthly as you go.
- **Enterprise**: a fixed monthly volume at $1 per 1,000 assessments, on a subscription of at least 12 months, with dedicated account management.

An assessment is one check of one visitor. Google keeps its newest reCAPTCHA features for keys in a Google Cloud project, and moving an older key into one needs billing turned on.

Cap has no licence fee, no quota and no paid edition. Your cost is the server: the Cap server idles at about 30 MB of memory, and its analytics use up to 256 MB while you look at the dashboard.

### Privacy, cookies and where the check runs

reCAPTCHA loads its script from Google and sends signals about each visitor to Google, which returns the verdict. Its FAQ says it sets a necessary cookie, _GRECAPTCHA, for its risk analysis.

Cap runs on your own server. The widget sends visitor data only to your Cap server and sets no cookies. By default the widget's files load from the jsDelivr network; Cap can serve them itself so no outside service is involved. The trade-off is that you look after the server, and it has to stay online for your forms to be checked.

### What your visitors see

reCAPTCHA has three kinds of website key. Score-based keys show nothing and never show a challenge. Checkbox keys show "I'm not a robot" and may follow it with image challenges. Policy-based challenge keys, on Premium and Enterprise, show challenges when the score falls below a level you set.

Cap never shows image puzzles. The visitor ticks one box, uses the floating widget or sees nothing in invisible mode, while the browser solves a short proof-of-work task and a check that it is a real browser. That takes about a second on a computer and one to two seconds on a recent phone. The checkbox comes in ten languages, and you can change its colours and wording.

### Scores, rules and fraud checks

reCAPTCHA returns a risk score from 0.0 to 1.0 with reason codes, and your code decides what to do with it. Premium and Enterprise add a policy engine, account defense, and password, carding and chargeback defense. reCAPTCHA also has iOS and Android SDKs for phone apps.

Cap gives your code a pass or a fail. On its dashboard you pick Relaxed, Balanced or Strict protection, choose whether automation tools, scripted clicks and AI agents are flagged or blocked, and add rules that give harder puzzles to traffic you don't trust, by request rate, country or network. Each event shows its risk score, browser and country. Account protection for sign-ins exists but is an experimental beta, and Cap has no phone app SDKs.

### Which suits your website

Pick Cap if you run forms such as contact, sign-up or comments and want spam stopped without Google, puzzles or a bill per check. Pick reCAPTCHA if you need its score in your sign-in logic, protect phone apps, or want Google's fraud checks and a service you don't have to run.
