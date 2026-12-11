---
tagline: One-time links for passwords and files that delete after reading.
category: security
alternativeTo: [privnote, onetimesecret]
ease: easy
easeNote: There is nothing to set up; open your web address, paste the secret, choose when it expires and copy the link.
license: MIT
goodFor: Small teams that want the simplest one-time link for passwords and files, with no sign-in
features:
  - title: Read once, then gone
    text: A message is deleted from the server the first time it is opened, and a second visit only says it was already deleted.
  - title: Expire on a timer
    text: Unread messages delete themselves after 24 hours, 48 hours or a week, whichever you choose.
  - title: Send files up to 50 MB
    text: Attach a file, such as a key file or a contract, to the message and it goes through the same one-time link.
  - title: Safe from link previews
    text: The recipient drags a slider to show the message, so a chat app that previews the link does not use it up.
  - title: Copy in one click
    text: Buttons copy the link for you and the message for the recipient.
  - title: Eight languages
    text: The pages follow the browser's language, with a menu for Arabic, English, French, German, Hebrew, Italian, Polish and Spanish.
  - title: Send from a terminal
    text: Ready-made shell commands let technical staff turn a file or a command's output into a one-time link.
switching:
  gain:
    - Links come from your own web address, and messages are kept on your own server
    - Files up to 50 MB go with the message, which Privnote does not offer
    - Nobody, sender or recipient, needs an account
    - It is free and open source, with no paid edition
  different:
    - Messages are not encrypted in the browser, so you have to trust whoever runs the server
    - There are no accounts, read receipts or list of the messages you have sent
    - Anyone who can reach your web address can create messages
    - Unread messages are kept in memory, so a server restart deletes them
faq:
  - q: Is Sup3rS3cretMes5age free?
    a: Yes. Sup3rS3cretMes5age is free, open-source software from Algolia under the MIT licence, with no paid edition, so you pay only for your server.
  - q: Is Sup3rS3cretMes5age a good alternative to Privnote or Onetime Secret?
    a: Yes, for sending a password or note as a link that works once and then deletes itself. It runs on your own web address, adds files up to 50 MB and needs no accounts. Unlike some alternatives it does not encrypt the message in the browser, and it has no read receipts or history of sent messages.
  - q: Can the server read my messages?
    a: Yes, in principle. Sup3rS3cretMes5age sends the message to your server over HTTPS and stores it there until it is read or expires; it is not encrypted in the browser first. That is fine when you run the server yourself, but if you need a server that cannot read secrets, choose an app such as [Yopass](/templates/yopass/) or [PrivateBin](/templates/privatebin/).
  - q: Do I or the person I send it to need an account?
    a: No. Sup3rS3cretMes5age has no accounts or admin login; open your web address, paste the secret, choose when it expires and press Submit. The recipient only needs the link and a web browser.
  - q: What happens after someone opens the link?
    a: The message is deleted from the server as soon as it is shown, and anyone who opens the link again sees "Message was already deleted". A message nobody opens is deleted when its 24 hours, 48 hours or week runs out, and a server restart also clears unread messages.
  - q: Is there anything to move from Privnote?
    a: No. One-time messages are read once and then gone, so there is nothing to import; start sending new links from your own address and let any Privnote links you already sent run out.
  - q: Can I send files with Sup3rS3cretMes5age?
    a: Yes. You can attach one file of up to 50 MB to a message, and the recipient downloads it from the same one-time link.
  - q: What size server does Sup3rS3cretMes5age need?
    a: The smallest one. Sup3rS3cretMes5age is a very light app that keeps messages in memory only until they are read or expire, so it runs on the smallest server Cloudgate offers and has no data to back up.
screenshots:
  - src: screenshots/create-message.webp
    alt: "Sup3rS3cretMes5age's Secret Message page, subtitled Send a secret one-time read only message, with an Upload Secret File button showing No file chosen, a text box holding the Wi-Fi network name and password for a bakery's back office and a note that the link works once, Time to expire set to 24h, and a blue Submit button on a dark purple background"
    caption: "Paste the secret, attach a file if you need to, choose when it expires and press Submit."
  - src: screenshots/one-time-link.webp
    alt: "Sup3rS3cretMes5age confirming Your message has been securely sent!, with the one-time link on the bakery's own web address in a box and a green Copy to Clipboard button"
    caption: "Copy the one-time link and send it by email, chat or text message."
  - src: screenshots/read-message.webp
    alt: "The recipient's view in Sup3rS3cretMes5age, Get your secret one-time read only message, showing the bakery Wi-Fi password in a text box with Copy to clipboard and Send a secret message buttons"
    caption: "The recipient sees the message once; it is deleted from the server as it is shown."
  - src: screenshots/already-deleted.webp
    alt: "The same Sup3rS3cretMes5age link opened a second time, with the text box reading Message was already deleted"
    caption: "Open the link again and the message is gone."
---

Self-hosted Sup3rS3cretMes5age is a free, open-source way to send passwords, notes and files up to 50 MB as links that open once and then delete themselves, an alternative to Privnote and Onetime Secret that runs on your own web address. It has no accounts at all: you open the page, paste the secret, choose when it expires and copy the link.

Instead of typing a login into an email or a chat, where it stays for years, you send a link that works once. A bakery, for example, can give a new shift manager the back-office Wi-Fi password: she opens the link, copies the password, and the message is already gone from the server. If nobody opens it, it deletes itself after 24 hours, 48 hours or a week.

The recipient drags a slider to show the message, so chat apps that preview links don't use it up. The pages are available in eight languages, and technical staff can create links from a terminal. Messages are not encrypted in the browser, and unread ones are lost if the server restarts, so it hands secrets over rather than storing them; keep a password manager for that.

Cloudgate installs Sup3rS3cretMes5age on a server Cloudgate provides or one you connect and gives it a secure HTTPS web address.
