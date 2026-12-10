---
tagline: A drag-and-drop chatbot builder for your website and WhatsApp.
category: customers-sales
alternativeTo: [landbot, typeform, voiceflow]
ease: some-setup
easeNote: Setup asks for your email server's details, because Typebot signs you in with a code it emails you.
license: FSL-1.1-Apache-2.0
goodFor: Lead capture, quizzes and support chatbots on your website, with no per-chat fee
features:
  - title: Build a bot by dragging blocks
    text: Put messages, questions, buttons, conditions and variables on a canvas and connect them into a conversation.
  - title: Ask for any kind of answer
    text: Collect text, emails, phone numbers, dates, ratings, picture choices, file uploads and Stripe payments.
  - title: Start from a template
    text: Pick a ready-made bot for lead generation, lead scoring, a quiz, an NPS survey, customer support or FAQs.
  - title: Put it on your website
    text: Show the bot as a full page, a popup or a chat bubble, or share it as a link.
  - title: Chat on WhatsApp
    text: Run the same bot on WhatsApp through your own Meta WhatsApp Business account.
  - title: Connect your tools and AI
    text: Send answers to Google Sheets, webhooks, Zapier or Make, and add OpenAI steps with your own key.
  - title: See where people drop off
    text: Browse every answer, export them to CSV and see completion and drop-off on the flow itself.
  - title: Match your brand
    text: Choose fonts, colours, backgrounds and rounded corners, or add your own CSS.
switching:
  gain:
    - No monthly limit on chats and no price per conversation
    - Every answer your visitors give stays on your own server
    - All features are included when you host it yourself
    - Bots can live on your own web address
  different:
    - Landbot bots and Typeform forms cannot be imported; each one is rebuilt
    - WhatsApp needs your own Meta WhatsApp Business account, and AI steps your own API key
    - File uploads need S3-compatible storage, which is not included
    - Source-available, not open source; you can't resell it as a hosted chatbot service
faq:
  - q: Is Typebot free and open source?
    a: "Typebot is free to self-host with every feature included, but it is not open source. It is source-available (fair source) under the Functional Source License: the code is public and you pay only for your server, and you can use it for your own business and build bots for clients, but not sell Typebot hosting or a competing builder. Each release moves to the Apache-2.0 licence two years after it comes out."
  - q: Is Typebot a good alternative to Landbot?
    a: "Yes, Typebot is one of the closest self-hosted alternatives to Landbot: you build chatbots for your website and WhatsApp with the same drag-and-drop blocks, with no limit on chats. You bring your own WhatsApp Business account and AI keys, and there is no import from Landbot."
  - q: How do I sign in to self-hosted Typebot the first time?
    a: "Open the builder's address and enter the admin email you gave at setup; Typebot emails you a 6-digit sign-in code. There are no passwords, which is why setup asks for your email server's details. Sign-ups are closed, so other people join when you invite them."
  - q: Can I put a Typebot chatbot on my website?
    a: "Yes, you can embed a Typebot bot on any website as a full page, a popup or a chat bubble, or share it as a link. Published bots run on a second web address of their own, which Cloudgate sets up next to the builder's."
  - q: Can I import my Landbot bots or Typeform forms into Typebot?
    a: "No, Typebot has no importer for Landbot or Typeform. You rebuild each bot from blocks or from one of Typebot's ready-made templates; bots already made in Typebot can be exported and imported as files."
  - q: Can visitors upload files through a Typebot bot?
    a: "Yes, but file-upload questions and image uploads need S3-compatible storage, which this template does not include. Add your storage details to the stack's variables later to turn them on; every other block works without it."
  - q: How do I back up self-hosted Typebot?
    a: "Back up the PostgreSQL volume (typebot-db-data), which holds your bots, answers and workspaces, and keep a copy of the ENCRYPTION_SECRET and DB_PASSWORD variables. The Redis volume (typebot-redis-data) holds only working data. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/flow-editor.webp
    alt: "The Typebot flow editor for a lead scoring bot: a sidebar of bubble, input and logic blocks on the left, a canvas with a welcome message and a yes-or-no question about the visitor's company, and a test chat on the right"
    caption: "The flow editor: drag blocks onto the canvas and try the bot in the test panel as you build."
  - src: screenshots/results-analytics.webp
    alt: "The Typebot analytics view for the same bot, with 5 views, 5 starts and a 60% completion rate over the last 7 days, and drop-off percentages shown on the flow"
    caption: "Analytics: views, starts and completion rate, with the drop-off at each step of the flow."
---

Typebot is a self-hosted chatbot builder: you drag blocks onto a canvas to make chatbots and chat-style forms, put them on your website or WhatsApp, and keep every answer on your own server. It does the job of Landbot and of conversational form tools such as Typeform, without a price per chat.

A bot asks one question at a time, like a conversation, and can branch on the answers, score them or pass them to an AI step. A bakery could put a chat bubble on its website that asks about a wedding cake order, collects the date, the number of guests and an email address, and adds each enquiry to a Google Sheet. Ready-made templates cover lead generation, quizzes, NPS surveys and customer support.

Typebot works with Google Sheets, webhooks, Zapier, Make, Stripe and OpenAI, and runs on WhatsApp through your own Meta account. It is source-available under the Functional Source License (fair source), not open source.

### How Cloudgate installs Typebot

Cloudgate installs Typebot on a server Cloudgate provides or one you connect, with the database it needs, and gives it two secure web addresses: one for the builder where you make bots, one for the bots your visitors chat with. You sign in with the admin email and a code Typebot sends through your email server.
