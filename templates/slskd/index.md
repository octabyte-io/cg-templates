---
tagline: A self-hosted Soulseek client you use from any web browser.
category: music-audio
ease: some-setup
easeNote: Sign in as admin with the password Cloudgate shows, then enter your own Soulseek username and password on slskd's Options page.
license: AGPL-3.0-only
goodFor: Soulseek users who want their client running all day on a server and reachable from any browser
features:
  - title: Search the Soulseek network
    text: Run several searches at once, then filter and sort the results and dismiss the ones you don't want.
  - title: Download in a couple of clicks
    text: Downloads are grouped by user and folder, with speed and queue position, and you can cancel, retry or clear them.
  - title: Share your own folders
    text: Choose folders to share with other Soulseek users, leave out what you don't want shared, and rescan on a schedule.
  - title: Browse, chat and message
    text: Browse other users' shared files, join chat rooms and send private messages, much as in the official Soulseek client.
  - title: Set limits for uploads
    text: Control upload speed and slots, put users in groups with their own limits, and block users you don't want to serve.
  - title: Connect other tools
    text: Run webhooks or scripts when a download finishes, and give other apps access through API keys.
faq:
  - q: Is slskd free?
    a: Yes. slskd is free, open-source software under the AGPL-3.0 licence, with no paid edition or paid features. You pay only for your server.
  - q: Do I need a Soulseek account to use slskd?
    a: Yes. slskd is a client for the Soulseek network, so it needs your own Soulseek username and password before it can search, download or share. Soulseek accounts are free; a new one is created the first time a new username and password sign in to the network. Enter them on slskd's Options page, under System.
  - q: How do I sign in to slskd the first time?
    a: Sign in with the username admin and the password Cloudgate shows after setup. Cloudgate replaces slskd's well-known default sign-in (slskd / slskd), so the web page isn't open to anyone who knows it. This sign-in is for slskd's web page only; your Soulseek account is entered separately.
  - q: How is slskd different from Nicotine+ or SoulseekQt?
    a: slskd runs on a server and you use it in a web browser, while Nicotine+ and SoulseekQt are desktop apps that run on the computer in front of you. With slskd your searches, downloads and shares keep going when your own computer is off, and you can check on them from a phone. All three are free.
  - q: Will every download work?
    a: No, not every one. With this setup slskd connects out to other Soulseek users, but they can't open a connection to it, so transfers with users who are also behind a firewall can fail. Most searches and downloads still work, and what you can find always depends on what other users share.
  - q: Where do my downloads go, and is sharing legal?
    a: Finished downloads are saved on your server inside slskd's data, and nothing is shared until you choose folders to share. You are responsible for what you download and share; the slskd project does not support sharing copyrighted works without permission.
  - q: How do I back up self-hosted slskd?
    a: Back up slskd's one volume (slskd-data), which holds its settings, including your Soulseek account, its databases and your downloads. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts it back.
screenshots: []
---

slskd is a free, open-source, self-hosted Soulseek client that you use from a web browser instead of a desktop app. It does what the desktop Soulseek clients do: search the Soulseek peer-to-peer network, download from and share with other users, browse their shared files, join chat rooms and send private messages. Because it runs on a server, it keeps working all day, whether or not your own computer is on.

A record collector, for example, could start a search for a rare live recording from a laptop at work, queue the download, and check later from a phone that it finished. Downloads are grouped by user and folder, and you choose which of your own folders to share and how much upload speed to give.

slskd needs your own Soulseek account, which is free, and finds only what other users share. Other users can't open a connection to it in this setup, so some transfers with firewalled users may fail. You are responsible for what you download and share. It can run scripts or webhooks when a download finishes, and other apps can use it through API keys: [Shelfmark](/templates/shelfmark/), for example, can search Soulseek for books and audiobooks through slskd.

Cloudgate installs slskd on a server Cloudgate provides or one you connect, gives it a secure web address, and replaces its default sign-in with a generated password.
