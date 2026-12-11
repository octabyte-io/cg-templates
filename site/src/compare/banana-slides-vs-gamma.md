---
app: banana-slides
vs: gamma
vsUrl: https://gamma.app
title: "Banana Slides vs Gamma: price, AI, PowerPoint"
description: "Banana Slides vs Gamma: Banana Slides is a free, open-source AI slide maker you host, with your own AI key; Gamma is a hosted plan per user with AI credits."
lede: "Banana Slides or Gamma comes down to who runs the AI and how slides are made: Banana Slides is free, open-source software on your own server that draws each slide as an image with the AI provider you pay, while Gamma is a hosted service charged per user with monthly AI credits. Banana Slides suits people who want designed-looking decks with no seat price. Gamma suits people who want editable decks, documents and web pages shared by link, with nothing to host."
checked: 2026-12
glance:
  - label: Price
    app: "Free; you pay for the server and the AI provider you connect"
    vs: "Free with 400 one-time credits; Plus, Pro, Ultra and Business are paid per user"
  - label: Hosting
    app: "On your own server; also a desktop app and an online version run by its makers"
    vs: "Gamma's cloud only"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary"
  - label: AI
    app: "Bring your own key: Gemini by default, or OpenAI, DeepSeek, Qwen, GLM, Kimi and others"
    vs: "Built in, metered in credits: 1,500 a month on Plus, 4,000 on Pro, 20,000 on Ultra"
  - label: How slides are made
    app: "An image model draws each slide as a finished picture; change it by typing or selecting a part"
    vs: "Presentations, documents and web pages built from editable cards"
  - label: Export
    app: "PowerPoint (slides as images), Editable PPTX in beta, PDF, images and narrated MP4 video"
    vs: "PowerPoint, PDF and PNG; free exports carry a Made with Gamma badge"
  - label: Sharing and sign-in
    app: "One shared access code, no user accounts; share decks as files"
    vs: "User accounts and share links; detailed view analytics from Pro"
  - label: Maturity
    app: "Release candidate (0.9.0rc8)"
    vs: "Established hosted service, with a mobile app"
chooseApp:
  - "You want no per-user subscription, so adding colleagues costs nothing extra."
  - "You want your decks, uploads and documents stored on your own server."
  - "You want slides that look designed, drawn by an image model, and changed by asking or by selecting one part of a slide."
  - "You want to rebuild an old PowerPoint or PDF deck in a fresh style with PPT Renovation."
  - "You want to export a narrated video of the deck with subtitles."
chooseVs:
  - "You want AI included, with nothing to set up and no API key to manage."
  - "You want text you can edit directly in every slide; Banana Slides slides are pictures unless you use its beta Editable PPTX export."
  - "You share decks as web links and want to see who viewed them, or publish web pages on your own domain."
  - "You need personal accounts and a team workspace, not one access code everyone shares."
  - "You want an established service rather than a release candidate."
moving: "Banana Slides has no direct Gamma import. Before you cancel Gamma, export each deck you want to keep as a PDF or PowerPoint file. In Banana Slides, enter the access code Cloudgate shows you, then add a Gemini or other AI provider key in Settings; nothing is generated until you do. Start a new deck with PPT Renovation and upload the exported file, PDF being the makers' recommended format: it reads the old slides and redraws them in the style you pick, so you get a new deck rather than an exact copy. Gamma's web pages, share links, view analytics and unused credits do not carry over."
faq:
  - q: Is Banana Slides better than Gamma?
    a: "Banana Slides is better than Gamma for people who want designed-looking slide decks with no per-user fee, kept on their own server, using the AI provider they choose. Gamma is better for people who want AI included, editable cards, decks and web pages shared by link with view analytics, and an established service with nothing to host."
  - q: Is Banana Slides free?
    a: "Yes. Banana Slides is free and open source under the AGPL-3.0 licence, while Gamma charges each user for its paid plans. Banana Slides brings no AI of its own, so the provider you connect bills you for the text and slide images it generates. To run Banana Slides you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Gamma cost compared with Banana Slides?
    a: "As of December 2026, Gamma's help centre lists a free plan with 400 one-time credits, paid Plus, Pro and Ultra plans charged per user, and Business at $40 per member a month, billed yearly. Self-hosted Banana Slides has no licence fee; you pay for the server and for the AI you use, and its makers warn that the default Nano Banana Pro image model is relatively expensive."
  - q: Can I move my Gamma decks to Banana Slides?
    a: "Partly. Export your Gamma deck as a PDF, then start a new Banana Slides deck with PPT Renovation, which redraws the old slides in the style you choose. Banana Slides has no direct Gamma import, and Gamma's web pages, share links and analytics stay in Gamma."
  - q: Can I edit Banana Slides and Gamma decks in PowerPoint?
    a: "Gamma exports to PowerPoint, PDF and PNG. Banana Slides' normal PowerPoint export puts each slide in as a picture, so its text cannot be changed; its Editable PPTX export, still in beta, rebuilds the text as text boxes, though complex layouts can come out slightly different."
  - q: Is Banana Slides an open-source Gamma alternative?
    a: "Yes. Banana Slides is open source under the AGPL-3.0 and, like Gamma, turns a prompt, an outline or your documents into a presentation. It makes slides only, not Gamma's documents or web pages, and is a release candidate. For slides you mostly edit as text, Presenton is the other open-source Gamma alternative in the catalogue."
sources:
  - title: Gamma plans and credits
    url: https://help.gamma.app/en/articles/8077107-gamma-pricing
  - title: How credits work in Gamma
    url: https://help.gamma.app/en/articles/7834324-how-do-credits-work-in-gamma
  - title: Gamma for business
    url: https://help.gamma.app/en/articles/11594955-what-options-does-gamma-offer-for-business
  - title: Exporting from Gamma
    url: https://help.gamma.app/en/articles/8022861-what-s-the-easiest-way-to-export-my-gamma
  - title: Banana Slides README
    url: https://github.com/Anionex/banana-slides/blob/main/README_EN.md
  - title: Banana Slides creation modes
    url: https://docs.bananaslides.online/features/creation
  - title: Banana Slides export
    url: https://docs.bananaslides.online/features/export
---

### Banana Slides and Gamma pricing

As of December 2026, Gamma's help centre lists five plans:

- **Free**: 400 credits to start, which do not refresh, and up to 10 slides per prompt.
- **Plus**: 1,500 AI credits a month, up to 100 slides per prompt, and no Made with Gamma badge.
- **Pro**: 4,000 credits a month, detailed analytics, API access and up to 10 sites on custom domains.
- **Ultra**: 20,000 credits a month and up to 100 sites on custom domains; billed monthly only for now.
- **Business**: $40 per member a month, billed yearly, with 10,000 credits per member and single sign-on.

Plans are charged per user, and yearly billing is 28% cheaper than monthly. Gamma's pricing page has the current Plus, Pro and Ultra prices.

Self-hosted Banana Slides has no licence fee, no seat price and no paid features locked in the app. Your costs are the server and the AI provider you connect, which bills you for every outline, description and slide image. Image generation is the bigger cost: the makers warn that the default Nano Banana Pro model is relatively expensive. Banana Slides is licensed under the AGPL-3.0; its makers ask closed-source commercial users to contact them and offer a separate multi-tenant commercial version.

### Who runs the AI

Gamma includes its AI. Each generation uses credits, and paid plans can buy more when they run out.

Banana Slides has no AI of its own. It uses Google Gemini by default, with Gemini's Nano Banana Pro model drawing the slides, and Settings lets you switch to OpenAI or an OpenAI-compatible service, DeepSeek, Qwen, GLM, Kimi, MiniMax and others. Your files stay on your server, but what you send goes to the provider you pick.

### How the slides are made

Gamma builds presentations, documents and simple web pages from cards whose text and layout you edit directly.

Banana Slides works in three steps. You start from one sentence, an outline, slide-by-slide notes or an uploaded PDF or PowerPoint, check the outline, then check each page's text. Only then does an image model draw every slide as a finished picture in the style you choose: a preset template, your own template image or a few words. To change a slide, type what you want or select one part of it, such as a chart, and say how it should look.

### Export and editing

Gamma exports PowerPoint, PDF and PNG, and its free plan adds a badge to exports.

Banana Slides exports PowerPoint, PDF, images and a narrated MP4 video with subtitles. Because slides are pictures, the normal PowerPoint export cannot have its text changed. The Editable PPTX export, still in beta, rebuilds the text as text boxes, but complex layouts can shift. If you need slides you keep editing as text, [Presenton](../../templates/presenton/) is the closer open-source fit.

### Sharing, accounts and maturity

Gamma has user accounts, workspaces and share links, with detailed analytics on who viewed a deck from Pro, plus a mobile app.

Banana Slides has no user accounts: everyone who uses it enters the same access code, which Cloudgate creates. There are no share links or view counts; you send finished decks as files. It is a release candidate (0.9.0rc8), and a few labels in the English interface still show in Chinese.
