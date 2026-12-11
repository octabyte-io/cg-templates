---
apps:
  matrix-synapse:
    fit: "Gives a group encrypted chat like WhatsApp groups, with rooms, direct messages, files, replies and reactions in Element's phone, desktop and web apps, on your own server. Accounts are ones the admin creates, not phone numbers, this setup has no voice or video calls, and the people you talk to need a Matrix account rather than WhatsApp."
    import: no
  tinode:
    fit: "Looks and works most like WhatsApp: one-to-one and group chats, broadcast channels, voice messages, photos and files, read receipts, and one-to-one voice and video calls, in a web app and free Android and iOS apps that connect to your server. People sign up with a username and password, not a phone number. Messages are not end-to-end encrypted, calls between different networks need a relay service it does not include, and phone notifications need extra setup."
    import: no
  tuwunel:
    fit: "The same Matrix chat as Synapse, with encrypted rooms and direct messages in Element's phone, desktop and web apps, on a lighter server that runs in very little memory. People sign up in Element with a registration token you share, not a phone number. This setup has no voice or video calls, there is no admin web panel, and the people you talk to need a Matrix account rather than WhatsApp."
    import: no
  movim:
    fit: "WhatsApp-style chat in the browser on the open XMPP network: one-to-one and group chats with replies, reactions and file sharing, and end-to-end encryption with OMEMO. People sign in with an XMPP address rather than a phone number, and the same account works in XMPP phone apps such as Conversations and Monal. Movim is only the web app: it needs an XMPP server such as Prosody or ejabberd, or a public one, and this template does not include one. Voice and video calls need extra setup on that server."
    import: no
moving: |
  WhatsApp chats do not move across, so start fresh. Choose your server's address with care, because it is part of every account, such as @alice:chat.example.com. Create an account for each person in the included admin panel and send them their username and password. Each person installs Element on their phone, enters your server's address and signs in. Then create a room for each group, invite its members, and keep a separate tool for calls. Tuwunel works the same way, except that people create their own accounts: share the registration token Cloudgate shows, and each person chooses Create account in Element, enters your server's address and the token. With Tinode, there is no admin panel for accounts: each person installs the Tinode app or opens the web address, signs up with a username and password, and you start the group chats from there. Anyone who can reach the address can sign up until you set up an email server to check sign-ups, and calls between people on different networks need a TURN relay service you add yourself.

  Movim works differently, because it is a web app for XMPP accounts. First decide where the accounts live: on an XMPP server you run, such as Prosody or ejabberd, or on a public XMPP server; Cloudgate installs Movim itself, not the XMPP server. Each person then opens your Movim address and signs in with their XMPP address and password, and can use the same account in an XMPP app on their phone, such as Conversations on Android or Monal on iPhone. Create a chatroom for each group and invite its members.
faq:
  - q: "Do I need a phone number to use Element and Synapse or Tinode?"
    a: "No. With Element and Synapse, your server's admin creates accounts with a username and password; with Element and Tuwunel, people sign up with a username, a password and the registration token you share; with Tinode, people sign up with a username and password. Nobody has to share a phone number."
  - q: "Are chats end-to-end encrypted like WhatsApp?"
    a: "In Element with Synapse or Tuwunel, yes: direct messages and private rooms are end-to-end encrypted by default, so only the people in them can read them. Movim supports end-to-end encryption with OMEMO in chats. Tinode is not end-to-end encrypted; messages are stored readable on your server."
  - q: "Should I choose Element and Synapse or Tinode?"
    a: "Choose Element and Synapse for end-to-end encrypted chat. Choose Tinode if you want something that looks and works more like WhatsApp, with one-to-one calls and broadcast channels, and you trust the server it runs on, since its messages are not end-to-end encrypted. Tuwunel gives the same Element experience as Synapse on a lighter server."
  - q: "Does Movim include a chat server?"
    a: "No. Movim is a web app for XMPP accounts, so people need an account on an XMPP server, either one you run, such as Prosody or ejabberd, or a public one. Cloudgate's template installs Movim and its database only."
---

WhatsApp is Meta's messaging app, used for one-to-one chats, group chats and calls, with each account tied to a phone number.

Groups such as clubs, charities and small teams look for an alternative when they do not want members to share phone numbers, want their messages on a server they control rather than Meta's, or want accounts they can add and remove themselves. A self-hosted Matrix server with Element gives them encrypted rooms and direct messages; in return, this setup has no calls, and the admin creates each account. Tinode is closer to WhatsApp in look and feel, with phone apps, channels and one-to-one calls, but without end-to-end encryption. Movim brings encrypted WhatsApp-style chat to the browser on the open XMPP network, for groups that already have, or will set up, an XMPP server.
