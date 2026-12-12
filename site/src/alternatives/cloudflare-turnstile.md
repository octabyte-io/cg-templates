---
apps:
  capjs:
    fit: "Works much like Turnstile: no image puzzles, just a checkbox or nothing at all, while the visitor's browser solves a short check in about a second. The checks run on your own server, and Cap's dashboard lets you pick relaxed, balanced or strict protection, block or flag automation tools and AI agents, and add rules for traffic you don't trust. It has no global threat network like Cloudflare's, and someone has to swap the widget and the server check on your forms."
    import: no
moving: |
  Sign in to Cap with the admin key Cloudgate created, click Create site key and copy the site key and secret. On your form, replace the Turnstile script and widget with Cap's widget, pointed at your Cap address and site key; Cap has checkbox, floating and invisible modes. On your server, send the token and Cap's secret to your Cap address's siteverify link instead of Cloudflare's: it takes the same secret and response fields as Turnstile, so code that reads only the success answer needs just the new address and secret. Test each form, then delete the widget in your Cloudflare dashboard.
faq:
  - q: "Is Cap invisible like Cloudflare Turnstile?"
    a: "Yes, it can be. Cap has an invisible mode with no checkbox at all, as well as a checkbox and a floating mode; in every mode the visitor's browser solves the check in the background, usually in about a second."
  - q: "Do I need Cloudflare to use Cap?"
    a: "No. Cap runs on your own server and works with any website, whoever hosts it or its DNS. Its checks never go through Cloudflare."
  - q: "What do I lose by leaving Turnstile for Cap?"
    a: "Cloudflare's shared view of threats across its network. Cap judges each visitor on your own server, with your rules, so it doesn't benefit from what Cloudflare sees on other sites, and your Cap server has to stay online for your forms to be checked."
developer: "Yes, a little. Cloudgate installs Cap and gives it a secure web address, but someone who can edit your website's code has to swap the Turnstile widget for Cap's on each form and point the server check at your Cap address."
---

Cloudflare Turnstile is Cloudflare's free CAPTCHA replacement: it checks visitors in the background, usually without asking them to do anything, and your website verifies the result with Cloudflare.

People look for a Turnstile alternative when they don't want every visitor's check to go through Cloudflare, want to see and change why a visitor was blocked, or have privacy-minded visitors whose browsers struggle with it. Turnstile is closed source and its verdicts can't be overridden. Cap, free and open source under the Apache 2.0 licence, gives the same puzzle-free experience from your own server, with a dashboard of every check and settings for how strict to be. It has no shared threat network, so it knows only what it sees on your sites.
