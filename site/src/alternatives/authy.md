---
apps:
  twofauth:
    fit: "Shows the same six-digit codes as Authy for your two-factor accounts, in any phone or computer browser and in extensions for Chrome and Firefox, with groups, favourites, sign-in with a security key, and codes a colleague can generate without seeing the secret. Your secrets stay on your own server and can be exported at any time. It has no phone app, needs your server reachable when you sign in somewhere, and cannot import from Authy."
    import: no
moving: |
  Authy has no export, so each account moves by hand. Open your 2FAuth address followed by /register straight after setup and create your account; the first account becomes the administrator. Then, one website at a time, sign in, open its two-factor settings, set up a new authenticator app or turn two-factor sign-in off and on again, and scan the QR code it shows with 2FAuth. Check that 2FAuth's code works and save the website's new recovery codes before you remove that account from Authy.

  Add a security key as a second way into 2FAuth, and back up its data volume and the APP_KEY variable, because your codes now depend on them.
faq:
  - q: "Can I export my codes from Authy?"
    a: "No. Authy has no export feature, so no other app can import its accounts. You move each account by setting up two-factor sign-in again on the website and scanning the new QR code with 2FAuth."
  - q: "Does Authy still have a desktop app?"
    a: "No. Twilio retired the Authy desktop apps for Windows, macOS and Linux on 19 March 2024. 2FAuth runs in any browser, so your codes open on a computer as well as a phone."
  - q: "Is there a 2FAuth app for my phone?"
    a: "No. 2FAuth is a web app that works in your phone's browser and fits its screen, and extensions for Chrome and Firefox show your codes next to sign-in pages on a computer."
  - q: "What happens if my 2FAuth server is down?"
    a: "You can't read your codes until it is back, because they live on your server rather than on each phone. Keep the recovery codes each website gives you, and back up 2FAuth's data volume and its APP_KEY."
  - q: "Can my team share 2FA codes in 2FAuth?"
    a: "Yes. Several people can use one 2FAuth, and an account can be shared so a colleague can generate its codes without ever seeing its secret key."
---

Authy, from Twilio, is a free authenticator app: it shows the six-digit codes websites ask for when you sign in, and backs your accounts up to Twilio's cloud under your phone number, so they come back on a new phone.

People look for an alternative because Authy has no export, so its codes cannot be moved to another app, and because Twilio retired its desktop apps in March 2024, leaving Authy on phones only. Some also prefer not to keep the keys to every account they own with one company. A self-hosted 2FAuth keeps your two-factor accounts on your own server, shows their codes in any browser on a phone or computer, and lets you export them whenever you like.
