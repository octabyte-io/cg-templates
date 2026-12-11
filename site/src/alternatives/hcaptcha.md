---
apps:
  capjs:
    fit: "Stops form bots without image puzzles: the visitor's browser solves a short proof-of-work check, usually in about a second, and your website verifies the token with your own Cap server, with no quota and no paid tier. A dashboard shows passed, flagged and blocked checks for each site key, and you choose how strict it is. Its verification takes the same fields as hCaptcha's, though error fields differ, and someone has to add the widget and the server check to your forms."
    import: no
moving: |
  Sign in to Cap with the admin key Cloudgate created, click Create site key and copy the site key and secret. Replace the hCaptcha script and widget on your form with Cap's widget, pointed at your Cap address and site key. On your server, send the token and Cap's secret to your Cap address's siteverify link instead of hCaptcha's: it takes the same secret and response fields, so code that reads only the success answer barely changes, but any code that reads hCaptcha's error codes needs updating. Test each form before removing your hCaptcha keys.
faq:
  - q: "Does Cap show image puzzles like hCaptcha's free plan?"
    a: "No. Cap has no image puzzles at all: visitors tick one box, or see nothing in invisible mode, while their browser solves a short check in the background."
  - q: "Is Cap free for commercial websites?"
    a: "Yes. Cap is open source under the Apache 2.0 licence, with no paid edition and no fee per check for any kind of website. You pay only for the server it runs on."
  - q: "How hard is it to switch from hCaptcha to Cap?"
    a: "Usually a small code change. Cap's server check accepts the same secret and response fields as hCaptcha's, so you swap the widget on the form and change the verification address and secret; code that reads hCaptcha's error fields needs updating, because Cap's differ."
developer: "Yes, a little. Cloudgate installs Cap and gives it a secure web address, but someone who can edit your website's code has to swap the hCaptcha widget for Cap's on each form and point the server check at your Cap address."
---

hCaptcha is a hosted CAPTCHA service that tells people from bots on website forms. Its free plan shows visitors image puzzles when it is unsure, and its Pro and enterprise plans are paid.

People look for an hCaptcha alternative when image puzzles cost them sign-ups or messages, or when they would rather not send visitors' checks to a third party. Cap, free and open source under the Apache 2.0 licence, runs the check on your own server: the visitor's browser solves a small proof-of-work puzzle, nobody clicks on pictures, and there is no quota. In exchange you run the Cap server, and it must stay online for your forms to be checked.
