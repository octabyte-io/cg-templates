---
apps:
  capjs:
    fit: "Stops form bots without image puzzles: visitors tick one box, or see nothing at all, while their browser solves a short proof-of-work check in about a second, and your website verifies the token with your own Cap server. It sets no cookies, sends nothing to Google and has no monthly quota, with a dashboard of passed, flagged and blocked checks for each site key. It has no risk score like reCAPTCHA v3 and no plug-ins for website builders, so the widget and the server check are added to your form's code."
    import: no
moving: |
  Sign in to Cap with the admin key Cloudgate created, click Create site key, and copy the site key and secret key it shows. On your form, replace the reCAPTCHA script and widget with Cap's widget, a script tag or the cap-widget package for React, Vue, Svelte and other frameworks, pointed at your Cap address and site key. On your website's server, send the token to your Cap address's siteverify link with Cap's secret instead of to Google's: it takes the same secret and response fields as reCAPTCHA, so code that reads only the success answer needs just the new address and secret. Code that uses reCAPTCHA v3's score needs a new rule, because Cap returns no score. Test the form, then remove the reCAPTCHA keys from your Google Cloud project.
faq:
  - q: "Do my visitors have to solve image puzzles with Cap?"
    a: "No. Cap has no image puzzles: the visitor ticks one box, or nothing at all in invisible mode, while the browser solves a short proof-of-work check in the background, usually in about a second on a computer and one to two seconds on a recent phone."
  - q: "Does Cap give a risk score like reCAPTCHA v3?"
    a: "No. Cap's check passes or fails, with no score for your code to weigh. Its dashboard shows a risk score for each event, and you can make the puzzle harder for traffic you don't trust, but if your sign-in flow depends on reCAPTCHA v3's score, keep that in mind before switching."
  - q: "Does Cap send my visitors' data to Google or set cookies?"
    a: "No. Cap's widget sets no cookies, and the checks go to your own Cap server rather than to Google. Turn on Cap's own widget files if you also want the widget's script served from your server instead of the jsDelivr network."
  - q: "Can proof of work really stop bots?"
    a: "It makes every attempt cost a bot time and computing power, which stops most form spam, but it can't make abuse impossible. Cap adds checks for automation tools and scripted clicks, and rules that give harder puzzles to visitors who ask too often."
developer: "Yes, a little. Cloudgate installs Cap and gives it a secure web address, but someone who can edit your website's code has to swap the reCAPTCHA widget for Cap's on each form and point the server check at your Cap address."
---

Google reCAPTCHA is Google's service for telling people from bots on websites: a checkbox, image puzzles when Google is unsure, or reCAPTCHA v3's invisible risk score. It now runs through a Google Cloud project, with a free monthly allowance of checks and billing beyond it.

People look for a reCAPTCHA alternative when they don't want every form visit sent to Google, when image puzzles put real visitors off, or when the quota and billing get in the way. Cap, free and open source under the Apache 2.0 licence, does the check on your own server: the visitor's browser solves a small proof-of-work puzzle instead of an image test, the widget sets no cookies, and there is no quota. In return there is no risk score, and your Cap server has to stay online for your forms to work.
