---
tagline: A community forum with Q&A, idea voting and blog comments in one.
category: communities
alternativeTo: [stack-overflow-for-teams, disqus]
ease: some-setup
easeNote: You sign up with the admin email you gave at setup, name your community, and add an email server so other members can confirm their address.
license: AGPL-3.0-or-later
goodFor: Organisations, open-source projects and schools that want a Q&A forum with idea voting on their own domain
features:
  - title: Run a discussion forum
    text: Organise topics in categories and sort them by active, popular or new, with tags to find related posts.
  - title: Answer questions once
    text: Mark the best reply to a question as the solution, so the next person finds the answer straight away.
  - title: Collect and rank ideas
    text: Members like the ideas they want, and you move each one from idea to planned, started and done.
  - title: Keep discussions useful
    text: The best replies rise to the top, and members can also vote to disagree.
  - title: Let people ask anonymously
    text: Allow anonymous questions and comments in the categories you choose.
  - title: Add comments to your blog
    text: Embed Talkyard comments on any website or blog, with no ads or tracking and the same accounts as your forum.
  - title: Chat in channels
    text: Use simple chat channels for quick conversations, with email notifications.
  - title: Control who sees what
    text: Put members in groups and set permissions for each category, or connect your own sign-in system.
switching:
  gain:
    - No fee per user when you host it yourself
    - Forum, Q&A, idea voting and blog comments under one account system
    - Your community's posts stay on your own domain and server
    - Blog comments with no ads or tracking
  different:
    - Chat is basic compared with a dedicated team chat app
    - No phone app; members use the website, which works on phones
    - Needs a fairly large server, and an email server for new members to confirm their address
    - Fewer business integrations than Stack Overflow for Teams
faq:
  - q: Is Talkyard free?
    a: Yes, Talkyard is free and open source under the AGPL-3.0 licence, and self-hosting it has no paid edition or locked features. You pay only for your server; Talkyard's makers also sell hosting at talkyard.io.
  - q: Is Talkyard a good alternative to Stack Overflow for Teams?
    a: Yes, if you want questions with accepted answers plus a full forum, idea voting and blog comments in one place. Talkyard has fewer business integrations than Stack Overflow for Teams, and you look after the server.
  - q: Can I use Talkyard for blog comments instead of Disqus?
    a: Yes, Talkyard can embed comments on any website or static blog, with no ads or tracking, and commenters use the same accounts as your forum. Talkyard has importer tools for Disqus and WordPress comments; its makers ask you to contact them in the Talkyard forum before you migrate.
  - q: How do I sign in to Talkyard the first time?
    a: Open Talkyard's web address, click Continue and sign up with the admin email address you entered at setup. That account becomes the forum's owner and admin, and a short guide then helps you name your community and pick its layout.
  - q: Do I need an email server for Talkyard?
    a: Yes, for anyone other than the owner. New members must confirm their email address, and notifications and password resets are sent by email, so add your SMTP details at setup or later. The first owner can sign up without it.
  - q: What server size do I need for Talkyard?
    a: Talkyard needs at least 2 GB of memory, and Cloudgate asks for a 4 GB server so it has room to run. It includes a search engine and several other parts, so it is heavier to run than a simple comments app.
  - q: How do I back up self-hosted Talkyard?
    a: "Back up Talkyard's PostgreSQL volume (pg-data), which holds every post, member and setting, and its uploads volumes (pub-files and priv-files), and keep a copy of the POSTGRES_PASSWORD and PLAY_SECRET_KEY variables. The search, cache and generated volumes can be rebuilt. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/forum-topic-list.webp
    alt: "The forum home of a gardening community called Northwind Gardeners, with category and sort buttons, a Create Topic button and a list of topics including a discussion, two questions with one marked solved and an idea, each with its excerpt, category, member avatars and reply count"
    caption: "The forum home: discussions, questions and ideas in one list."
  - src: screenshots/question-with-accepted-answer.webp
    alt: "A Talkyard question asking when is the best time to prune apple trees, marked solved, with the accepted reply highlighted in green and labelled Solution"
    caption: "A question with its accepted answer highlighted."
  - src: screenshots/idea-topic.webp
    alt: "A Talkyard idea topic about starting a shared seed library at the community hall, with 2 likes, a legend of idea statuses from idea to done, and two member replies"
    caption: "An idea that members like and that moves from idea to done."
---

Talkyard is free, open-source community forum software that combines discussions, Stack Overflow-style questions and answers, idea voting, simple chat and blog comments in one self-hosted app. It is an alternative to Stack Overflow for Teams for Q&A and to Disqus for blog comments, on your own domain.

Every topic has a type. Questions get an accepted answer that is marked solved, ideas collect likes and move from idea to planned, started and done, and discussions show the best replies first. You can allow anonymous questions in chosen categories and embed comments on your blog, with the same member accounts. A community garden group, for example, could answer members' pruning questions once, vote on which project to start next and add comments to its newsletter blog.

Talkyard works in any web browser, including on phones, and can connect to your own sign-in system. It has no phone app, its chat is basic, and new members need email to confirm their address. Other options are on the [Stack Overflow for Teams alternatives page](/alternatives/stack-overflow-for-teams/) and the [Disqus alternatives page](/alternatives/disqus/).

Cloudgate installs Talkyard with its database and search on a server Cloudgate provides or one you connect, and gives it a secure web address. Sign up with the admin email you gave at setup to become the owner.
