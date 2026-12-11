---
tagline: A self-hosted pastebin you use from the command line with curl.
category: developer-tools
alternativeTo: [pastebin]
ease: some-setup
easeNote: There is no web page or account; copy the upload token Cloudgate generated and send files to your address with curl or the rpaste tool.
license: MIT
goodFor: Developers and sysadmins sharing logs, snippets and files from the terminal or scripts
features:
  - title: Share a file or text with one command
    text: Send a file or a block of text to your address with curl and get a short link back, such as safe-toad.txt.
  - title: Links that expire
    text: Add an expiry, from minutes to years, and rustypaste deletes the file on its own once that time has passed.
  - title: One-shot links
    text: Make a file or a link that can be opened only once, for anything you don't want lying around.
  - title: Password-protected files
    text: Upload a file with a password rustypaste generates, so only people you give it to can download it.
  - title: Shorten long links
    text: Turn a long web address into a short link on your own domain, or have rustypaste fetch and host a file from another address.
  - title: Only you can upload
    text: Every upload needs your secret token, and a separate token lets you delete files from the server.
switching:
  gain:
    - No adverts and no account limits, on your own web address
    - Files, text and short links from one command, easy to use in scripts
    - Links can expire, work only once or need a password
    - Only people with your upload token can add files
  different:
    - There is no web page to paste into; you share from the command line or a third-party app
    - No syntax highlighting or preview; text is shown as plain text
    - No public archive or search like Pastebin's, and nothing is imported from it
    - Files are not encrypted, so whoever runs the server can read them
faq:
  - q: Is rustypaste free?
    a: Yes. rustypaste is free and open source under the MIT licence, with no paid edition or locked features. You pay only for the server it runs on.
  - q: Is rustypaste a good alternative to Pastebin?
    a: Yes, if you share from the command line. rustypaste shares text, files and short links from your own address with no adverts, and links can expire, work once or need a password. It has no web page, syntax highlighting or public archive, so if you want to paste in a browser, PrivateBin or MicroBin suit you better.
  - q: Does rustypaste have a web interface?
    a: "No. rustypaste has no web interface or user accounts: opening your address shows a short plain-text page with usage, and you upload with curl, the official rpaste command-line tool or a third-party client such as ShareX. Anyone with a link can download the file without signing in."
  - q: How do I upload my first file to rustypaste?
    a: "Send the file to your address with curl and your upload token: `curl -F file=@notes.txt -H \"Authorization: YOUR-TOKEN\" https://YOUR-ADDRESS/`. The token is the AUTH_TOKEN that Cloudgate generated, shown on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file). rustypaste answers with the file's link; add `-H \"expire: 1h\"` to make it expire after an hour."
  - q: How do I delete a file from rustypaste?
    a: "Send a DELETE request with the delete token: `curl -X DELETE -H \"Authorization: YOUR-DELETE-TOKEN\" https://YOUR-ADDRESS/notes.txt`. The token is the DELETE_TOKEN that Cloudgate generated, shown on the stack's Variables tab. Files with an expiry are also deleted on their own."
  - q: How large a file can I upload, and what server do I need?
    a: "Uploads are limited to 10 MB as Cloudgate sets it up, and you can raise that in rustypaste's settings file from the stack's [config files](https://cloudgate.octabyte.io/docs/guide/compose-stacks#edit-the-config-files-a-template-shipped). rustypaste is one small program that needs only a few megabytes of memory and no database, so the smallest server is enough; plan the disk for the files you keep."
  - q: How do I back up self-hosted rustypaste?
    a: "Back up rustypaste's one data volume (rustypaste-upload), which holds every uploaded file, short link and password, and keep a copy of the AUTH_TOKEN and DELETE_TOKEN variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together. See [How backups work](/guides/backup-and-restore/) and the user guide's [back up a whole Compose stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)."
screenshots: []
---

rustypaste is a free, open-source, self-hosted pastebin and file upload server that you use from the command line: you send a file, some text or a long link to your own address with one curl command and get back a short link to share. It is a self-hosted alternative to Pastebin for people who live in a terminal, and it is one small program that keeps files on disk with no database.

Links can expire after the time you choose, work only once, or need a password that rustypaste generates. It also shortens long web addresses and can fetch a file from another address and host it. A small web agency, for example, could send a client's server log to a developer with a link that expires in an hour, or have a build script post each night's test report and drop the link into the team chat.

There is no web page to paste into and no user accounts. Uploading needs a secret token, so strangers can't use your server, while anyone with a link can download. Besides curl, you can use the official rpaste tool or third-party apps such as ShareX on Windows.

Cloudgate installs rustypaste on a server Cloudgate provides or one you connect, gives it a secure web address and generates its upload and delete tokens.
