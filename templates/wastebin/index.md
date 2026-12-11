---
tagline: A minimal self-hosted pastebin with code highlighting and expiry.
category: developer-tools
alternativeTo: [pastebin]
ease: easy
easeNote: There is nothing to set up; open your web address, paste your text and share the link.
license: MIT
goodFor: Developers and small teams who share code, logs and notes by link
features:
  - title: Share code that reads well
    text: Pick from more than 170 languages and your paste shows with colours and line numbers, and a link can point to the exact lines.
  - title: Turn notes into a page
    text: Markdown pastes open as a formatted page with tables and task lists, with one click back to the source.
  - title: Choose when it disappears
    text: Let a paste expire after 10 minutes, an hour, a day, a week, a month or a year, or keep it.
  - title: Burn after reading
    text: Make a paste delete itself the first time someone opens it.
  - title: Lock it with a password
    text: Encrypt a paste with a password, so only people who have it can read the text.
  - title: Open it on a phone
    text: Show any paste's link as a QR code, copy the text or download it in one click.
  - title: Paste from a script
    text: Send text from your own scripts and tools through a simple web request and get the link back.
switching:
  gain:
    - No ads, no accounts and no paste limits on your own web address
    - Pastes can expire, burn after reading or need a password
    - Colours for more than 170 languages and formatted Markdown pages
  different:
    - There are no accounts, so there is no list of your pastes and no search
    - Text only; you cannot upload files or images
    - There is no admin screen to review or remove other people's pastes
    - Anyone who can open your web address can create pastes
faq:
  - q: Is wastebin free?
    a: Yes, wastebin is free and open source under the MIT licence, with no paid edition. You pay only for the server it runs on.
  - q: Is wastebin a good alternative to Pastebin?
    a: Yes, for sharing code and notes by link without ads. wastebin runs on your own web address, colours code in more than 170 languages and lets pastes expire, burn after reading or need a password. It has no accounts, public archive or search like Pastebin.com.
  - q: How is wastebin different from PrivateBin?
    a: wastebin focuses on readable code and Markdown, while PrivateBin focuses on secrecy. PrivateBin encrypts every note in the browser so the server never sees it; wastebin encrypts only pastes you give a password, and it does so on your server.
  - q: Do I need an account to use wastebin?
    a: No. wastebin has no accounts and no admin sign-in. Open your web address, paste your text and press paste; the browser that created a paste can delete it later.
  - q: Can I upload files to wastebin?
    a: No, wastebin shares text only, up to 1 MB per paste. For files, a file-sharing app suits better.
  - q: How do I back up self-hosted wastebin?
    a: "Back up wastebin's one data volume (wastebin-data), which holds every paste in a single database, and keep a copy of the WASTEBIN_SIGNING_KEY and WASTEBIN_PASSWORD_SALT variables, which password-protected pastes and delete links rely on. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies the volume to S3-compatible storage on a schedule ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack))."
  - q: What server size do I need for wastebin?
    a: The smallest one Cloudgate offers. wastebin is a single small program that keeps pastes in one compressed database file, so it needs very little memory.
screenshots:
  - src: screenshots/new-paste.webp
    alt: "The wastebin editor with a shop's opening checklist written in Markdown, and a side panel with a title, the language set to Markdown, expiry buttons from never to 1 year, and burn after reading and encrypt switches"
    caption: "Paste your text, pick the language, choose when it expires and add a password if needed."
  - src: screenshots/paste.webp
    alt: "A shared code paste in wastebin with line numbers and four highlighted lines, shown half in the light theme and half in the dark theme, with buttons for home, download, raw text, copy, QR code and theme"
    caption: "A code paste with highlighted lines, in light and dark mode."
    credit: { text: "wastebin · MIT", url: "https://github.com/matze/wastebin/blob/master/assets/screenshot.webp" }
  - src: screenshots/markdown-view.webp
    alt: "A Markdown paste in wastebin shown as a formatted page titled Opening checklist, with a numbered list and toolbar buttons to delete, download, view raw, copy and show a QR code"
    caption: "Markdown pastes open as a clean, formatted page."
---

wastebin is a free, open-source, self-hosted pastebin: a simple alternative to Pastebin for sharing code, logs and notes by link, without ads or accounts. You paste text, choose the language and when it should expire, and get a short link to send.

Code shows with colours and line numbers in more than 170 languages, and Markdown opens as a formatted page. A paste can delete itself after the first view or be locked with a password. A small web agency, for example, can send a client the exact lines of a settings file to change, set to expire in a week, instead of pasting it into an email.

wastebin shares text only, and it has no accounts, list of pastes or admin screen, so anyone who can open your web address can create a paste. Keep the address for your team rather than publishing it widely. It works in any browser, with a QR code to open a paste on a phone, and scripts can create pastes through a simple web request.

Cloudgate installs wastebin on a server Cloudgate provides or one you connect and gives it a secure web address, ready to use with nothing to set up.
