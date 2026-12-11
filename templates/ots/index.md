---
tagline: Passwords and files up to 64 MB, sent as encrypted links that open once.
category: security
alternativeTo: [onetimesecret, privnote]
ease: easy
easeNote: There is nothing to set up; open your web address, paste a password or attach a file, and send the link it gives you.
license: Apache-2.0
goodFor: Small teams and IT staff handing passwords and files to colleagues or clients
features:
  - title: Encrypt before it leaves
    text: Your browser locks the secret with a generated password before sending it, so the server only keeps data it cannot read.
  - title: Open once, then gone
    text: The secret is deleted from the server the first time it is read, and the reader is told to copy it then.
  - title: Safe from link previews
    text: The reader presses Show me the secret before anything is opened, so a chat app previewing the link doesn't use it up.
  - title: Attach files
    text: Send files with the secret, up to 64 MB in total, such as a key file or a signed contract.
  - title: Choose when it expires
    text: Unread secrets delete themselves after anything from five minutes to seven days, and you can destroy one early.
  - title: Hand it to a phone
    text: Show the link or the opened secret as a QR code, copy it, or download it as a file.
  - title: Your language, light or dark
    text: The interface comes in 19 languages and switches between light and dark themes.
switching:
  gain:
    - Secrets are encrypted in the browser, so even your own server never sees them
    - Links come from your own web address, with no plan, account or paid tier
    - Files up to 64 MB can go with the secret
    - Unread secrets are kept on your server's disk, so a restart doesn't delete them
  different:
    - There are no accounts, so there is no list of sent secrets and no read receipt
    - There is no separate passphrase; anyone with the whole link can open it once
    - Anyone who can reach your web address can create secrets
    - Secrets last a week at most as Cloudgate sets it up
faq:
  - q: Is OTS free?
    a: Yes. OTS is free, open-source software under the Apache-2.0 licence, with no paid edition or locked features, so you pay only for the server it runs on.
  - q: Can the OTS server read my secrets?
    a: No. OTS encrypts each secret with 256-bit AES in your browser before it is sent, and the password to open it sits in the part of the link after the "#", which browsers never send to the server. Anyone who has the whole link can open it once, so send it only to the person it is meant for.
  - q: Is OTS a good alternative to Onetime Secret?
    a: Yes, for sending passwords and files as links that work once and expire. OTS runs on your own web address with no plan, encrypts each secret in the browser rather than on the server, and can attach files. Unlike Onetime Secret, OTS has no receipt link or passphrase, so you can't see whether a secret was read.
  - q: Do I or the person I send it to need an OTS account?
    a: No. OTS has no accounts or admin login; open your web address, type the secret, choose when it expires and press Create the secret. The recipient only needs the link and a web browser.
  - q: What happens after someone opens an OTS link?
    a: OTS deletes the secret from the server as soon as the reader presses Show me the secret, so the link won't work a second time. If a link has already been used when your recipient opens it, someone else may have seen it. A secret that is never opened is deleted when its expiry time, at most a week, runs out.
  - q: Can I send files with OTS?
    a: Yes. You can attach files to a secret, up to 64 MB in total, and they are encrypted in your browser the same way as the text. The recipient downloads them once and is warned to trust the sender, because the files are not checked.
  - q: What size server does OTS need?
    a: The smallest one. OTS is a very light app that keeps encrypted secrets only until they are read or expire, so it runs on the smallest server Cloudgate offers.
screenshots:
  - src: screenshots/create.webp
    alt: "OTS's Create a new secret form holding a bakery's staff Wi-Fi network name, its password and an alarm panel code, with a file called opening-checklist.txt attached, a maximum size of 64 MiB, Expire in set to 1 day and a green Create the secret button"
    caption: "Type the secret, attach files if you need to, choose when it expires and create the link."
  - src: screenshots/share-link.webp
    alt: "OTS's Secret created page showing the one-time link on a bakery's own web address with copy, QR code and red burn buttons, a reminder not to open the link yourself, and the date and time an unread secret is deleted"
    caption: "Copy the link or show it as a QR code; the red button destroys the secret before anyone reads it."
  - src: screenshots/opened-secret.webp
    alt: "The recipient's Reading your secret view in OTS, showing the Wi-Fi password and alarm code with copy, download and QR code buttons, the attached opening-checklist.txt ready to download, and a warning that the secret can only be seen once"
    caption: "The recipient sees the secret and its files once, then they are gone from the server."
  - src: screenshots/how-it-works.webp
    alt: "OTS's This is how it works page, listing the steps: you enter a secret, your browser encrypts it with a generated password, only the encrypted secret is sent to the server, you pass on the link, the recipient can view it exactly once, and it is then deleted"
    caption: "A built-in page explains to recipients how their secret was protected."
---

Self-hosted OTS (One-Time Secrets) is a free, open-source way to send passwords, notes and files as encrypted links that open once and then delete themselves, an alternative to Onetime Secret and Privnote that runs on your own web address. Each secret is encrypted in your browser before it is sent, so the server only stores data it cannot read.

Instead of typing a login into an email or a chat, where it stays for years, you paste it into OTS, choose when it expires, from five minutes to seven days, and send the link. A bakery owner, for example, can give a new shift lead the staff Wi-Fi password and the alarm code, with the opening checklist attached: the link works once, and a QR code lets her open it straight on her phone.

Neither you nor the recipient needs an account, and the interface is available in 19 languages. Technical staff can also create secrets from a command-line tool. OTS hands secrets over; it does not store them, so keep a password manager for that.

Cloudgate installs OTS on a server Cloudgate provides or one you connect and gives it the secure web address it needs, because OTS only works over HTTPS. Unread secrets are kept on the server's disk, so a restart doesn't delete them.
