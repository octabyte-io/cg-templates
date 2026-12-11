---
tagline: Your 2FA codes on your own server, in any browser.
category: security
alternativeTo: [authy, google-authenticator, microsoft-authenticator]
ease: easy
easeNote: Right after setup, open the app's address and register; the first account becomes the administrator.
license: AGPL-3.0-only
goodFor: People and small teams who want backed-up 2FA codes on any device
features:
  - title: Keep every 2FA account in one place
    text: Store your two-factor accounts, sort them into groups and mark favourites.
  - title: Add accounts from a QR code
    text: Scan the QR code a website shows with your camera, upload a picture of it or type the details in.
  - title: Get your codes on any device
    text: Open 2FAuth in a phone or computer browser and copy the time-based, counter-based or Steam Guard code you need.
  - title: Bring your codes across
    text: Import accounts from Google Authenticator, Aegis, 2FAS and Ente Auth, and export them again whenever you like.
  - title: Share codes without sharing secrets
    text: Let a colleague generate the codes for an account without ever seeing its secret key.
  - title: Sign in with a security key
    text: Use a password, a security key such as a YubiKey, or single sign-on, and sign out automatically after a while.
  - title: Fill codes from your browser
    text: Extensions for Chrome and Firefox show your codes next to the sign-in page.
switching:
  gain:
    - Your 2FA codes are not locked to one phone, so a lost phone doesn't lock you out
    - Codes on your computer as well as your phone, in any browser
    - Several people can use one 2FAuth and share codes for team accounts
    - The secrets stay on your own server, not in someone else's cloud
  different:
    - There is no phone app; on a phone you use 2FAuth in the browser
    - You need your server reachable to get a code, and its backups are your job
    - Authy has no export, so Authy accounts have to be added again one by one
faq:
  - q: Is 2FAuth free?
    a: Yes, 2FAuth is free and open source under the AGPL-3.0 licence, with no paid edition. You pay only for the server it runs on.
  - q: Is 2FAuth a good alternative to Authy or Google Authenticator?
    a: Yes, if you want your 2FA codes on your own server and on every device. 2FAuth shows the same six-digit codes those apps do, in any phone or computer browser, but it has no phone app and needs your server to be reachable when you sign in somewhere.
  - q: Can I import my codes from Google Authenticator or Authy?
    a: You can import from Google Authenticator, not from Authy. Use Google Authenticator's export QR codes and 2FAuth reads every account in them; it also imports Aegis, 2FAS and Ente Auth exports. Authy has no export, so add each Authy account again by turning on 2FA anew on that website.
  - q: How do I sign in to 2FAuth the first time?
    a: There is no default password. Open your 2FAuth address followed by /register straight after setup and create your account; the first account becomes the administrator. You can then limit or close registration in the admin settings.
  - q: Is there a 2FAuth phone app?
    a: No, 2FAuth is a web app that works in your phone's browser as well as on a computer. There are also browser extensions for Chrome and Firefox that connect to your 2FAuth.
  - q: Can 2FAuth send password-reset emails?
    a: Not until you add your email settings. Without them, 2FAuth writes its emails to its log instead of sending them, so keep your password safe or add a security key as a second way in.
  - q: How do I back up self-hosted 2FAuth?
    a: "Back up 2FAuth's one data volume (twofauth-data), which holds its database with all your 2FA accounts, and keep a copy of the APP_KEY variable, which the app needs to read its encrypted data. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/app-screens.webp
    alt: "Five phone-sized 2FAuth screens side by side: a list of accounts such as Amazon, Apple, Dropbox and Google, a Google code with its countdown, scanning a QR code with the camera, selecting accounts to move, delete or export, and the options page"
    caption: "Your accounts, a one-time code, adding an account by QR code, managing accounts and the options."
    credit: { text: "2FAuth docs · CC BY-SA 4.0", url: "https://github.com/Bubka/2FAuth-Docs/blob/main/docs/static/2fauth_screenshots_light.png" }
  - src: screenshots/accounts-dark.webp
    alt: "The 2FAuth accounts grid in dark mode, with Facebook, Twitter, Instagram, Dropbox, Apple and Amazon accounts and their icons under a search bar and a group filter"
    caption: "All your 2FA accounts with their icons, in dark mode."
    credit: { text: "2FAuth docs · CC BY-SA 4.0", url: "https://github.com/Bubka/2FAuth-Docs/blob/main/docs/static/icon-dashboard.png" }
  - src: screenshots/browser-extension.webp
    alt: "The 2FAuth browser extension open over Google's 2-Step Verification page in Chrome, showing the one-time code for a Google account"
    caption: "The browser extension shows the code right next to the sign-in page."
    credit: { text: "2FAuth docs · CC BY-SA 4.0", url: "https://github.com/Bubka/2FAuth-Docs/blob/main/docs/static/webextension_light.png" }
---

2FAuth is a free, self-hosted 2FA authenticator: it keeps your two-factor accounts on your own server and shows their one-time codes in any browser, in place of a phone app such as Authy or Google Authenticator. You add an account by scanning the QR code a website gives you, and 2FAuth shows the six-digit code whenever you need to sign in.

Because the codes live on your server and not in one phone, a lost or broken phone no longer locks you out, and you can read the codes on your computer too. Several people can use one 2FAuth, and an account can be shared so a colleague can generate its codes without seeing its secret. A small shop, for example, can let two staff members sign in to its shared supplier and payment accounts without passing one phone around the counter.

2FAuth imports accounts from Google Authenticator, Aegis, 2FAS and Ente Auth, and works in phone and computer browsers, with extensions for Chrome and Firefox. You can sign in with a password or a security key.

Cloudgate installs 2FAuth on a server Cloudgate provides or one you connect and gives it a secure web address. Register straight away: the first account becomes the administrator. Keep regular backups, because your 2FA codes depend on them.
