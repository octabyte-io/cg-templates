---
app: twofauth
vs: authy
vsUrl: https://www.authy.com
title: "2FAuth vs Authy: price, devices and backups"
description: "2FAuth vs Authy: both are free, but 2FAuth keeps your 2FA codes on your own server with export; Authy is a phone app with Twilio's cloud backup."
lede: "2FAuth or Authy comes down to where your two-factor codes live: 2FAuth keeps them on your own server and shows them in any phone or computer browser, with export at any time, while Authy keeps them in a phone app backed up to Twilio's cloud, with no export. 2FAuth suits people and small teams who run a server and want codes on every device. Authy suits anyone who wants a free phone app that works offline and needs no server."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Free app"
  - label: Hosting
    app: "On your own server; your secrets never leave it"
    vs: "On your phone, with optional encrypted backups in Twilio's cloud"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary"
  - label: Devices
    app: "Any browser on a phone or computer, plus Chrome and Firefox extensions; no phone app"
    vs: "iPhone, iPad, Apple Watch and Android apps; desktop apps retired in March 2024"
  - label: Offline use
    app: "No; your 2FAuth server must be reachable to show a code"
    vs: "Yes; codes are generated on the phone, even in airplane mode"
  - label: Account and sign-in
    app: "An account on your own server, with a password, a security key or single sign-on"
    vs: "Tied to an active phone number"
  - label: Import and export
    app: "Imports Google Authenticator, Aegis, 2FAS and Ente Auth; exports at any time"
    vs: "No export, so accounts can't be moved to another app"
  - label: Sharing with a team
    app: "Several users; a colleague can generate an account's codes without seeing its secret"
    vs: "One person's account, synced between their own devices"
chooseApp:
  - "You want your 2FA secrets on your own server, not in a company's cloud."
  - "You want your codes on a computer as well as a phone, which Authy stopped offering when its desktop apps were retired."
  - "You want to be able to export your accounts and move to another authenticator later."
  - "Several people share accounts, and you want each to generate codes without seeing the secret key."
  - "You'd rather sign in with a security key or single sign-on than tie your codes to a phone number."
chooseVs:
  - "You want a phone app: Authy has apps for iPhone, iPad, Apple Watch and Android, while 2FAuth runs only in a browser."
  - "You need codes with no connection: Authy works offline, and 2FAuth needs its server reachable."
  - "You don't want to run, update and back up a server; Authy's free cloud backup does that part for you."
  - "You want the simplest setup: install the app, add your phone number and scan QR codes."
moving: "Authy has no export feature, so no app can import its accounts, and each one moves by hand. Set up 2FAuth and register straight away; the first account becomes the administrator. Then, one website at a time, sign in, open its two-factor settings, set up a new authenticator app (or turn two-factor sign-in off and on again) and scan the new QR code with 2FAuth. Check the code works and save the website's new recovery codes before you delete that account from Authy. Nothing else carries over, so keep Authy until every account is moved, then back up 2FAuth's data volume and its APP_KEY."
faq:
  - q: Is 2FAuth better than Authy?
    a: "2FAuth is better than Authy if you want your two-factor codes on your own server, on every phone and computer, with export at any time. Authy is better if you want a free phone app that works offline and needs no server to run."
  - q: Is 2FAuth free?
    a: "Yes. 2FAuth is free and open source under the AGPL-3.0 licence, with no paid edition, and Authy is a free app too. To run 2FAuth you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can I import my Authy codes into 2FAuth?
    a: "No. Authy has no export feature, so 2FAuth and every other authenticator app can't import its accounts. You move each account to 2FAuth by setting up two-factor sign-in again on that website and scanning the new QR code."
  - q: Does Authy have a desktop app?
    a: "No. Twilio retired the Authy desktop apps for Windows, macOS and Linux on March 19, 2024, so Authy now runs on phones, tablets and Apple Watch only. 2FAuth opens in any computer browser and has extensions for Chrome and Firefox."
  - q: Does 2FAuth work offline like Authy?
    a: "No. Authy generates codes on your phone without a connection, but 2FAuth shows codes from your server, so you need to reach it. Keep each website's recovery codes and back up 2FAuth's data in case the server is down."
  - q: Do I need a phone number for Authy or 2FAuth?
    a: "Authy needs an active phone number, and Twilio warns that changing it can lock you out of your account. 2FAuth needs no phone number: you sign in to your own server with a password, a security key or single sign-on."
sources:
  - title: Authy
    url: https://www.authy.com/
  - title: Twilio Authy on the App Store
    url: https://apps.apple.com/us/app/twilio-authy/id494168017
  - title: End of life of the Twilio Authy desktop apps
    url: https://www.twilio.com/en-us/changelog/end-of-life--eol--of-twilio-authy-desktop-apps
  - title: Authy backups and sync
    url: https://support.twilio.com/hc/en-us/articles/19753577267355-Enable-or-Disable-Backups-and-Sync-in-Authy
  - title: Authy phone number change process
    url: https://support.twilio.com/hc/en-us/articles/19753174870811-Phone-Number-Change-Process-for-Authy-and-How-Long-it-Takes
  - title: 2FAuth README
    url: https://github.com/Bubka/2FAuth/blob/v9.1.0/README.md
  - title: 2FAuth documentation
    url: https://docs.2fauth.app/
  - title: 2FAuth migration guide
    url: https://github.com/Bubka/2FAuth-Docs/blob/main/docs/Usage/migration.md
---

### 2FAuth and Authy pricing

As of December 2026, Authy is a free app on the App Store and Google Play, and its encrypted cloud backups cost nothing extra.

2FAuth is free and open source under the AGPL-3.0 licence, and every feature is in the free version. Your cost is the server it runs on. It is a small web app that keeps its data in one SQLite database by default.

So the choice is not about price. It is about where your codes live, which devices show them, and whether you can take them with you.

### Where your codes live

Authy generates codes on your phone. If you turn on backups, it stores an encrypted copy of your accounts in Twilio's cloud, locked with a backup password you choose. Twilio never receives that password, so it cannot recover it: lose it and you lose the backup. Your Authy account itself is tied to an active phone number.

2FAuth keeps your accounts in a database on your own server, and can encrypt the secrets in it. Nothing goes to a third party. The trade-off is that the server is yours to keep running, updated and backed up, and you need to reach it to read a code.

### Devices: browser or phone app

Authy has apps for iPhone, iPad, Apple Watch and Android, and syncs your accounts between your own devices. It works offline. Twilio retired the Authy desktop apps for Windows, macOS and Linux on March 19, 2024.

2FAuth has no phone app. It is a web app that fits a phone's screen as well as a computer's, and its Chrome and Firefox extensions show your codes next to the sign-in page. They connect to your 2FAuth server and don't work on their own.

### Moving in and out: import and export

Authy has no export. To leave it you set up two-factor sign-in again on each website, which is why switching away takes time.

2FAuth imports accounts from Google Authenticator's export QR codes and from Aegis, 2FAS and Ente Auth exports, and exports your accounts whenever you like. You can also add an account by scanning a QR code with your camera, uploading a picture of it or typing the details.

### Teams and sign-in

Authy is one person's account on their own devices. 2FAuth is multi-user: the first account is the administrator, who can open, limit or close registration. An account can be shared so a colleague generates its codes without ever seeing the secret key, which suits shared logins in a small team.

You sign in to 2FAuth with a password, a security key such as a YubiKey, or single sign-on through OpenID Connect, and it can sign you out automatically after a while or after you copy a code.
