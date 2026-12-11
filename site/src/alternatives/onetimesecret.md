---
apps:
  privatebin:
    fit: "Sends a password or private note as a link that can be opened once and then deletes itself, with an optional password and an expiry you choose, from five minutes to never. The text is encrypted in the sender's browser, so your server stores only data it cannot read. It has no team accounts, custom branding or single sign-on, and anyone who can open your address can create a link."
    import: no
  yopass:
    fit: "Made for exactly this job: paste a password or pick a small file, choose one hour, one day or one week, and get a link that opens once and then deletes the secret. It is encrypted in the sender's browser, so your server holds only data it cannot read, and the key can be sent apart from the link. It also has a command-line tool. Sign-in, branding and files over 1 MB need Yopass's paid business licence."
    import: no
  cryptgeon:
    fit: "Sends a password, note or a few files as a link that deletes itself after the number of views or minutes you choose, up to 100 views or six hours. It is encrypted in the sender's browser and kept only in memory, never written to disk, and it has a command-line tool. It has no accounts, receipts or way to cancel a sent link, and anyone who reaches your address can create notes."
    import: no
  microbin:
    fit: "Sends a password or private note as a link that deletes itself after one read, or a set number of reads, with an optional password, an expiry you choose and a QR code, and it can send files the same way. Encryption in the sender's browser is a choice you make for each secret, not always on. It has no accounts, so anyone who reaches your address can create links unless you set an uploader password."
    import: no
  sup3rs3cretmes5age:
    fit: "Sends a password, note or file up to 50 MB as a link that opens once, with an expiry of 24 hours, 48 hours or a week, and a slider the recipient drags so chat link previews don't use it up. Unlike PrivateBin, Sup3rS3cretMes5age does not encrypt in the browser, and it has no passphrase, receipt, accounts or branding; anyone who reaches your address can create links."
    import: no
  ots:
    fit: "Built only for one-time secrets: type a password or attach files, up to 64 MB in total, choose an expiry from five minutes to seven days, and send a link that works once. Unlike Onetime Secret, it encrypts the secret in the sender's browser, so your server stores only data it cannot read. It has no accounts, receipt link or separate passphrase, and anyone who reaches your address can create secrets."
    import: no
moving: |
  There is nothing to move, since secret links are used once. Set up PrivateBin on an address your team will recognise, such as secrets.yourcompany.com, then show people how to create a paste with burn after reading turned on. For passwords, add a paste password and send it by a different channel from the link. Let any Onetime Secret links already sent run out on their own. Yopass needs no setup either: open your address, paste the secret, choose how long it lasts, and send the link. For extra safety, send the short link and the decryption key by different channels. cryptgeon works the same way with no setup: open your address, type the secret, choose views or minutes, and send the link; set your own password on the note if you want to send it separately. With MicroBin, set Burn After to one read, choose encryption and add a password, then send the link and the password by different channels. OTS needs no setup at all: open your address, paste the secret or attach files, pick an expiry and send the link; the whole link opens the secret, so send it only to the person it is for. Sup3rS3cretMes5age needs no setup either: open your address, paste the secret or attach a file, choose how long it lasts and copy the link; unread messages are lost if the app restarts.
faq:
  - q: "Is Onetime Secret open source?"
    a: "Yes, its code is MIT-licensed and can be self-hosted. This page compares PrivateBin with Onetime Secret's paid hosted plans; PrivateBin also encrypts every note in the browser before it reaches the server."
  - q: "What happens if the reader closes the page?"
    a: "The note is gone. With burn after reading on, PrivateBin deletes it as soon as it is opened and warns the reader not to close the window."
  - q: "Can I stop strangers from creating links on my PrivateBin, Yopass or cryptgeon?"
    a: "Not with an account sign-in in the free apps: PrivateBin and cryptgeon have none, and Yopass keeps sign-in for its paid business licence. Anyone who reaches the address can create a link, so keep the address private or put a sign-in in front of it. MicroBin has no accounts either, but it can ask for an uploader password before anyone creates a link, or a password for the whole site. OTS has no sign-in for creating secrets either, and Sup3rS3cretMes5age has none and limits each visitor to 10 requests a second."
  - q: "Should I choose PrivateBin, Yopass, cryptgeon, MicroBin or OTS?"
    a: "Yopass if you mostly hand over passwords and logins: it is built only for one-time secrets, can send the key separately, and has a command-line tool. PrivateBin if you also share longer notes, code or logs, with expiry times up to never and optional discussions. cryptgeon if you want secrets kept only in memory, never on disk, and links that last a set number of views, up to 100. MicroBin if the same tool should also share code, files and short links, with encryption chosen for each secret. OTS if you send files of up to 64 MB with a secret and want nothing to set up and no paid tier."
---

Onetime Secret is a hosted service for sharing a password or private message as a link that works only once. Its free plan keeps secrets for up to 14 days, and its paid plans add custom branding, a 30-day expiry, team members and single sign-on.

People look for an alternative when they want secret links on their own web address without a monthly plan, or want to be sure the service cannot read what they send. A self-hosted PrivateBin creates one-time links at no cost, encrypts each note in the browser before it is sent, and lets you choose how long links last. Yopass does the same, built only for handing over passwords and small files, with the key sendable apart from the link, and cryptgeon keeps each encrypted note only in memory, for a set number of views or minutes. MicroBin sends secrets the same way, as one of several things it shares, alongside code, files and short links, and OTS sends a password with attached files of up to 64 MB, encrypted in the browser. Onetime Secret's own code is open source, so self-hosting it is another option.
