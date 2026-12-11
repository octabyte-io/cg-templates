---
apps:
  presenton:
    fit: "Does Gamma's main job, a prompt or up to eight uploaded files turned into a full deck, with an outline you check first, built-in or branded templates, a drag-and-drop editor and an AI assistant for edits, then export as editable PowerPoint or PDF. It makes slides rather than Gamma's web-page style cards, has no public share links with view analytics, and needs your own AI provider, billed by use. It is still in beta."
    import: partly
  banana-slides:
    fit: "Turns an idea, an outline or uploaded documents into a deck, with an outline and slide descriptions you check first, then draws each slide as a finished design with an AI image model, which you change by typing an instruction or selecting part of a slide. Slides are pictures, so text is editable in PowerPoint only through its beta Editable PPTX export, and it has no Gamma-style web pages, share links or view analytics, one shared access code instead of accounts, and it is a release candidate."
    import: partly
moving: |
  There is no direct import from Gamma. Export the decks you want to keep from Gamma as PowerPoint or PDF files before you cancel. In Presenton, sign in as admin, open Settings and connect an AI provider with its API key, such as OpenAI, Gemini or Anthropic, or a model server you run; nothing is generated until you do. An exported deck can then be uploaded as a source document for a new deck, and your company's own PowerPoint can become a reusable template so new decks follow your brand. Add colleagues from the Users page; each gets a private workspace. Share finished decks as PowerPoint or PDF files.

  In Banana Slides, enter the access code Cloudgate shows you, then add a Gemini or other AI provider key in Settings. To bring an old Gamma deck across, export it as a PDF and start a new deck with PPT Renovation, which rebuilds it slide by slide in the style you pick. Everyone who uses it shares the same access code, and finished decks download as PowerPoint, PDF, images or a narrated video.
cost: "Yes, both apps are free and open source: Presenton under the Apache-2.0 licence and Banana Slides under the AGPL-3.0, whose makers ask closed-source commercial users to get their permission. Neither brings AI of its own, so the AI provider you connect bills you for the text and images it generates; Banana Slides draws every slide with an image model, which costs more per deck, while Presenton can also run on a local model. To run either you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
faq:
  - q: "Does Presenton include AI, like Gamma's credits?"
    a: "No. Presenton has no AI of its own. You connect a provider such as OpenAI, Google Gemini, Anthropic or OpenRouter with your API key, or a local model server such as Ollama, and the provider bills you for what you use."
  - q: "Can Presenton export to PowerPoint?"
    a: "Yes. Every deck exports as an editable PowerPoint (.pptx) file or as a PDF."
  - q: "Should I choose Presenton or Banana Slides instead of Gamma?"
    a: "Presenton if you want slides you can keep editing in PowerPoint, user accounts and the option of a local AI model. Banana Slides if you want each slide drawn as a finished design that you adjust by asking, can rebuild an old PDF or PowerPoint deck in a new style, and exports narrated video, but its slides are pictures and it is still a release candidate."
  - q: "Can Banana Slides import my Gamma decks?"
    a: "Partly. Export the deck from Gamma as a PDF, then start a new deck in Banana Slides with PPT Renovation, which reads the old slides and redraws them in the style you choose. It makes a new deck rather than an exact copy."
  - q: "Can I use my company's slide template?"
    a: "Yes. Presenton can turn your own branded PowerPoint into a reusable template, so new decks use your layouts, fonts and colours."
---

Gamma is a hosted AI tool that turns a prompt or document into a presentation, document or simple web page made of cards, with AI credits, sharing links, analytics on who viewed it and export to PowerPoint or PDF.

People look for an alternative because Gamma is a monthly subscription for each person, its AI use is metered in credits, and every deck and the documents behind it live on Gamma's servers. A self-hosted Presenton generates and edits decks on your own server with no seat price, using the AI provider you choose and pay for directly. Banana Slides is the choice for designed-looking slides drawn by an image model that you refine by typing what to change.
