---
apps:
  capjs:
    fit: "Uses the same idea as Friendly Captcha: the visitor's browser solves a short proof-of-work puzzle instead of an image test, usually in about a second, and adds a check that a real browser did it. It runs on your own server for free, for any website, with a dashboard of passed, flagged and blocked checks, adjustable strictness and rules for suspicious traffic. You run and update the server yourself, and the widget and server check on your forms change."
    import: no
moving: |
  Sign in to Cap with the admin key Cloudgate created, click Create site key and copy the site key and secret. Replace the Friendly Captcha widget on each form with Cap's widget, pointed at your Cap address and site key, then change your website's server to send the token and Cap's secret to your Cap address's siteverify link. Test each form, then cancel your Friendly Captcha plan.
faq:
  - q: "Does Cap work like Friendly Captcha?"
    a: "Yes. Both have the visitor's browser solve a proof-of-work puzzle in the background instead of showing image puzzles. The difference is that Cap is open source and runs on your own server, while Friendly Captcha is a hosted service."
  - q: "Can I use Cap on a commercial website for free?"
    a: "Yes. Cap is open source under the Apache 2.0 licence, free for any website, commercial or not, with no fee per check. You pay only for your server."
developer: "Yes, a little. Cloudgate installs Cap and gives it a secure web address, but someone who can edit your website's code has to swap the Friendly Captcha widget for Cap's on each form and point the server check at your Cap address."
---

Friendly Captcha is a hosted bot-protection service that uses proof of work: the visitor's browser solves a small puzzle in the background, so nobody clicks on images. It is paid, with a free plan only for non-commercial use.

People look for a Friendly Captcha alternative when they like that approach but want it free for a business website, or want the checks to stay on their own server. Cap, open source under the Apache 2.0 licence, works the same way, with a dashboard, adjustable strictness and rules for suspicious traffic, on a server you run. The trade-off is that keeping that server online and up to date is your job.
