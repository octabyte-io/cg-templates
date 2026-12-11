---
tagline: Private chat, group rooms and a social feed on the open XMPP network.
category: social
alternativeTo: [whatsapp, discord, facebook]
ease: some-setup
easeNote: You need an XMPP (Jabber) account to sign in, from a public XMPP server or one you run yourself.
license: AGPL-3.0-or-later
goodFor: Families, clubs and privacy-minded groups who want chat and a small social feed on an open network
features:
  - title: Chat one to one
    text: Send messages, files and reactions, reply to a message, and correct or take back what you sent.
  - title: Talk in group rooms
    text: Join or create chatrooms for a club, a family or a project, and group them into Spaces.
  - title: Keep chats private
    text: Turn on end-to-end encryption (OMEMO) so only the people in the conversation can read it.
  - title: Share posts and stories
    text: Write blog-style posts, follow communities, comment and like, and share stories that last 24 hours.
  - title: Publish to the web
    text: Give a post a public web address that anyone can read, or switch its comments off.
  - title: Use it like an app
    text: Install Movim on your phone or computer from the browser and get push notifications.
  - title: Reach the wider network
    text: Talk to people on any other XMPP server, and use the same account in apps such as Conversations, Monal, Dino and Gajim.
switching:
  gain:
    - Your messages and posts go through servers you choose, not one company's
    - One account for chat, group rooms and a social feed
    - An open network, so people can join from many apps and servers
    - No ads and no algorithm choosing what people see
  different:
    - Everyone needs an XMPP account, so friends must sign up somewhere first
    - Movim has no app in the app stores; on phones it runs from the browser, or people use another XMPP app
    - Video calls and group conferences need extra setup on the XMPP server
    - A new install looks empty until contacts join and start posting
faq:
  - q: Is Movim free?
    a: Yes, Movim is free and open source under the AGPL-3.0 licence, with no paid edition. You pay only for your server, and the project is funded by donations.
  - q: Do I need an XMPP server to use Movim?
    a: Yes. Movim is a web app for XMPP (Jabber) and has no accounts of its own, so you sign in with an account from an XMPP server. That can be a free public XMPP server or your own, such as Prosody or ejabberd.
  - q: How do I sign in to Movim the first time?
    a: Open Movim's web address and sign in with your full XMPP address, such as lena@example.org, and its password. Movim then asks whether your profile should be public and opens your news feed. No admin account is created during setup.
  - q: Is Movim a good alternative to WhatsApp?
    a: Yes, for groups who want private chats, group rooms and encrypted messages on an open network instead of one company's service. The trade-off is that each person needs an XMPP account, and on phones Movim runs in the browser or people use another XMPP app.
  - q: Are Movim chats end-to-end encrypted?
    a: Yes, Movim supports OMEMO end-to-end encryption in chats, the same standard used by XMPP apps such as Conversations, Monal, Dino and Gajim.
  - q: Is there a Movim phone app?
    a: No, Movim has no app in the app stores, but you can install it from your phone's browser and get push notifications. Your XMPP account also works in phone apps such as Conversations on Android and Monal on iPhone.
  - q: How do I back up self-hosted Movim?
    a: "Back up Movim's PostgreSQL volume (movim-db-data), which holds its settings and the copy of your chats and posts Movim keeps, plus the image and emoji volumes (movim-images and movim-emojis), and keep a copy of the DB_PASSWORD variable. Your account and contacts live on your XMPP server, so back that up too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/chat-room.webp
    alt: "A Movim group chatroom called Allotment work days, with messages from Lena, Owen and Hana planning a Saturday work day, the list of rooms on the left and the message box at the bottom"
    caption: "A group chatroom for planning a club's work day."
  - src: screenshots/direct-chat.webp
    alt: "A one-to-one Movim chat between Lena and Owen Marsh, with the contact list on the left and a message box with buttons for attachments and emoji"
    caption: "A private one-to-one chat."
---

Movim is a free, open-source web app for XMPP (Jabber) that brings private chat, group rooms and a social news feed together in your browser, a self-hosted alternative to WhatsApp, Discord and Facebook groups. Because it uses the open XMPP network, people can talk to anyone on another XMPP server and use the same account in other XMPP apps.

You can chat one to one or in group rooms, share files, react to messages and turn on end-to-end encryption. Next to the chat there is a news feed with blog-style posts, communities and 24-hour stories, and a post can get a public web address. An allotment club, for example, could plan its work days in a group room, share photos of the harvest in a community feed and keep members' messages off big social networks.

Movim works in any modern browser and can be installed on a phone or computer from the browser, with push notifications. It does not include an XMPP server: everyone signs in with an XMPP account from a public server or one you run. Other options are on the [WhatsApp alternatives page](/alternatives/whatsapp/).

Cloudgate installs Movim and its database on a server Cloudgate provides or one you connect and gives it a secure web address. Open it and sign in with your XMPP address and password.
