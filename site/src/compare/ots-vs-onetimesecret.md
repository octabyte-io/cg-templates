---
app: ots
vs: onetimesecret
vsUrl: https://onetimesecret.com
title: "OTS vs Onetime Secret: price, encryption, files"
description: "OTS vs Onetime Secret: OTS encrypts each secret in your browser on your own server, with files; Onetime Secret is a hosted service with accounts and paid plans."
lede: "OTS or Onetime Secret comes down to where the secret is locked: OTS encrypts each password in the sender's browser and runs free on your own server, while Onetime Secret is mainly a hosted service that encrypts on its servers and adds accounts, receipts and paid team plans. OTS suits small teams that want one-time links and files on their own address at no cost. Onetime Secret suits teams that want a managed service with branding and sign-in."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition or locked features; you pay only for the server"
    vs: "Basic free; Identity Plus $35 and Team Plus $125 a month, or $356 and $1,200 a year"
  - label: Hosting
    app: "On your own server"
    vs: "Hosted in several regions, including the EU, US, Canada and New Zealand; its code can be self-hosted"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Open source, MIT"
  - label: Encryption
    app: "AES-256 in the sender's browser; the password stays in the link and never reaches the server"
    vs: "On Onetime Secret's servers, with an optional passphrase"
  - label: Files
    app: "Attach files to a secret, up to 64 MB in total"
    vs: "Its plans describe text secrets and list no file attachments"
  - label: Expiry
    app: "Five minutes to seven days as Cloudgate sets it up; burn a secret early"
    vs: "Up to 14 days on Basic, up to 30 days on paid plans"
  - label: Accounts and receipts
    app: "None; no list of sent secrets and no read receipt"
    vs: "Accounts with a dashboard and a receipt page per secret; SSO and roles on Team Plus"
  - label: Custom domain and branding
    app: "Your own web address; title, logo and footer links through a settings file"
    vs: "One custom domain free; unlimited domains and your logo from Identity Plus"
chooseApp:
  - "You want the server unable to read your secrets: OTS encrypts in the browser before anything is sent."
  - "You want to send files, such as a key file or a contract, along with the password."
  - "You want one-time links on your own web address with no plan, account or fee."
  - "You want an interface in 19 languages, QR codes for phones and a command-line tool for scripts."
chooseVs:
  - "You want a managed service with nothing to run, in a data region you choose."
  - "You want a receipt for each secret, so you can see whether it was read."
  - "You want a passphrase on top of the link, or secrets that last up to 30 days."
  - "You want accounts, team members, roles and single sign-on without hosting anything."
  - "You want to email links straight to recipients, or let people send secrets to you by a request link."
moving: "There is nothing to move, because secret links are used once. Set up OTS on an address your team will recognise, such as secrets.yourcompany.com, then show people how to paste a secret, attach any files, choose when it expires and send the link. Let any Onetime Secret links already sent be read or run out on their own. Onetime Secret accounts, receipts, passphrases, custom domains and team settings do not carry over: OTS has no accounts, so nobody signs in, and the only way to know a secret was read is that the recipient tells you or finds the link already used."
faq:
  - q: Is OTS better than Onetime Secret?
    a: "OTS is better than Onetime Secret for a team that wants one-time links on its own server, encrypted in the browser so the server cannot read them, with files and no account or fee. Onetime Secret is better for a team that wants a hosted service with receipts, passphrases, branding, custom domains and single sign-on."
  - q: Is OTS free?
    a: "Yes. OTS is free and open source under the Apache-2.0 licence, with no paid edition, and Onetime Secret's Basic plan is free too. To run OTS you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Onetime Secret cost compared with OTS?
    a: "As of December 2026, Onetime Secret's Basic plan is free, Identity Plus is $35 a month or $356 a year, and Team Plus is $125 a month or $1,200 a year; the EU region shows the same amounts in euros. Self-hosted OTS has no licence fee; you pay only for the small server it runs on."
  - q: Can the OTS or Onetime Secret server read my secrets?
    a: "The OTS server cannot, because OTS encrypts each secret with AES-256 in the browser and the password sits in the part of the link after the \"#\", which browsers never send. Onetime Secret encrypts secrets on its own servers; with a passphrase set, it says it cannot decrypt them without that passphrase."
  - q: Can I send files with OTS or Onetime Secret?
    a: "OTS can attach files to a secret, up to 64 MB in total, encrypted in the browser like the text. Onetime Secret's plans describe text secrets such as passwords and notes, and list no file attachments."
  - q: Does OTS tell me when a secret was read, like Onetime Secret?
    a: "No. OTS has no accounts and no read receipt, so you only know a secret was read if the recipient says so. Onetime Secret gives you a receipt page for each secret you send."
sources:
  - title: Onetime Secret pricing
    url: https://onetimesecret.com/en/pricing
  - title: Onetime Secret about and security
    url: https://onetimesecret.com/en/about/
  - title: Onetime Secret on GitHub
    url: https://github.com/onetimesecret/onetimesecret
  - title: OTS on GitHub
    url: https://github.com/Luzifer/ots
  - title: OTS README (v1.24.0)
    url: https://raw.githubusercontent.com/Luzifer/ots/v1.24.0/README.md
---

### OTS and Onetime Secret pricing

As of December 2026, Onetime Secret's hosted service has three plans. The pricing page shows them in euros for the EU region and in dollars elsewhere:

- **Basic**: free, with one custom domain, secrets that last up to 14 days, links sent by email, incoming secret requests and a REST API.
- **Identity Plus**: $35 a month billed monthly, or $356 a year, adding unlimited domains, your logo, 30-day expiry, unlimited members and no rate limits.
- **Team Plus**: $125 a month, or $1,200 a year, adding organisations with teams, roles and single sign-on.

OTS is free under the Apache-2.0 licence. There is no paid edition, no hosted plan to buy and no feature kept back. It is a very light app, so it runs on the smallest server Cloudgate offers.

### Where the encryption happens

This is the main technical difference. OTS encrypts each secret, and any files with it, in the sender's browser with 256-bit AES and a generated password. Only the encrypted data goes to the server. The password sits in the part of the link after the "#", which browsers never send, so your own server keeps only data it cannot read.

Onetime Secret encrypts secrets on its servers and keeps them encrypted at rest. If you add a passphrase, it stores only a hash of it and says it cannot decrypt the secret without the passphrase. OTS has no separate passphrase: anyone with the whole link can open it once.

### One-time links, files and expiry

Both delete a secret the first time it is opened. In OTS the reader presses a button before the secret is shown, so a chat app previewing the link does not use it up. Secrets can carry files up to 64 MB in total, and expire after anything from five minutes to seven days as Cloudgate sets it up. The sender can burn a secret before it is read, and the link or the opened secret can be shown as a QR code for a phone.

Onetime Secret keeps unread secrets for up to 14 days on Basic and 30 days on paid plans, can email the link for you, and gives you a receipt page for each secret you send.

### What Onetime Secret has that OTS lacks

- **A managed service** in several data regions, with nothing to run.
- **Accounts** with a dashboard of recent secrets and a receipt for each one.
- **A passphrase** you can add on top of the link.
- **Team controls**: members on Identity Plus, and organisations, roles and single sign-on on Team Plus.
- **Incoming secrets**: a request link others use to send you a secret.

If you want Onetime Secret's receipts on your own server instead, its open-source code is also in the catalogue as [Onetime Secret](../../templates/onetimesecret/).
