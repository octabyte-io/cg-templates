---
tagline: Encrypted Matrix chat on a small server, with no separate database.
category: team-chat
alternativeTo: [slack, whatsapp, microsoft-teams]
ease: some-setup
easeNote: Sign in to Element as admin with the password Cloudgate shows, then share the registration token so people can create their own accounts.
license: Apache-2.0
goodFor: Teams, families and communities that want their own encrypted Matrix chat server on a small server
features:
  - title: Chat in rooms and direct messages
    text: Give each team, project or group its own room, and message anyone one to one, in the Element app that comes with it.
  - title: Keep conversations encrypted
    text: Element encrypts direct messages and private rooms end to end, so only the people in them can read them.
  - title: Talk to other Matrix servers
    text: Message people and join rooms on any other Matrix server, such as matrix.org or a partner's own server, without them joining yours.
  - title: Let people sign up with a token
    text: People create their own account in Element with a registration token you share, and nobody without it can sign up.
  - title: Run it on a small server
    text: Tuwunel keeps everything in its own built-in database, so it needs no separate database and little memory.
  - title: Use the app you like
    text: Element works in the browser and has apps for desktop and phones, and any other Matrix app can sign in too.
switching:
  gain:
    - Messages and files stay on your own server, with no price per user
    - Private chats are end-to-end encrypted
    - You can chat with people on other Matrix servers, not only your own team
    - Matrix is an open standard, so you are not tied to one app
  different:
    - Voice and video calls are not included in this setup
    - There is no admin web panel; the admin types commands in a chat room
    - No import of Slack, WhatsApp or Discord history, and no move from a Synapse server yet
    - Links to Slack, WhatsApp and other networks need extra "bridge" services that are not set up
faq:
  - q: Is Tuwunel free?
    a: Yes. Tuwunel is free and open source under the Apache-2.0 licence, with no paid edition, so you pay only for your server. The Element app that comes with it is free too.
  - q: What is the difference between Tuwunel and Synapse?
    a: "Tuwunel and Synapse are both Matrix servers, so they work with the same apps, such as Element, and talk to each other. Tuwunel is written in Rust, keeps everything in its own built-in database and runs on a small server; it is the official successor to conduwuit. Synapse is the reference Matrix server, with the widest feature coverage and admin tools; Cloudgate's Synapse setup adds a PostgreSQL database and an admin web panel and needs a bigger server. Tuwunel can't import a Synapse server's data yet."
  - q: Is Tuwunel a good alternative to Slack?
    a: Yes. Tuwunel with the Element app is a good alternative to Slack for teams that want rooms and direct messages with end-to-end encryption on their own server, and the option to chat with other organisations on Matrix. It has fewer ready-made integrations than Slack, no calls in this setup and no Slack history import, and admin work is done by typing commands rather than in a web panel.
  - q: How do I sign in to Tuwunel and add people the first time?
    a: "Open the Element address and sign in with the username admin and the password Cloudgate shows. To add people, send them the registration token from the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file): they choose Create account in Element and enter it. The admin can also create accounts by typing `!admin users create-user` followed by a name in the server's admin room."
  - q: Can I chat with people on other Matrix servers?
    a: Yes. Your Tuwunel server can message people and join rooms on any other Matrix server, such as matrix.org or a partner's own server. Every account has an address like @alice:chat.example.com, and the server part can't be changed after the first start.
  - q: Are there phone and desktop apps for Tuwunel?
    a: Yes. Any Matrix app works with Tuwunel, including Element for iPhone, Android, Windows, Mac and Linux, and the Element web app that comes with it. In a phone or desktop app, enter your Tuwunel address as the server and sign in with your account.
  - q: How do I back up self-hosted Tuwunel?
    a: "Back up Tuwunel's one data volume (tuwunel-data), which holds its database with every account, room and message, and the uploaded files, and keep a copy of the REGISTRATION_TOKEN and ADMIN_PASSWORD variables. In Cloudgate, a [whole-stack backup](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack) on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots: []
---

Tuwunel is a lightweight, self-hosted Matrix server for private, encrypted chat, as an alternative to Slack, Microsoft Teams or WhatsApp groups. It stores your accounts, rooms and messages, and Cloudgate pairs it with the Element app, which your team uses in the browser, on desktop or on a phone. Tuwunel is written in Rust, is the official successor to conduwuit, and keeps everything in its own built-in database, so it runs on a small server.

Matrix is an open standard, so your server isn't an island: people on it can message and share rooms with people on other Matrix servers. A family, for example, could keep its group chats on its own server, while a parent still joins a school's or a club's Matrix room with the same account.

Expect a little setup. People sign up in Element with a registration token you share, and admin work is done by typing commands in a chat room rather than in a web panel. Voice and video calls, bridges to other networks and single sign-on are not included.

Cloudgate installs Tuwunel and the Element web app on a server Cloudgate provides or one you connect, and gives each a secure web address. You sign in to Element as the admin straight away, and your messages stay on your server.
