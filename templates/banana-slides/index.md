---
tagline: Self-hosted AI slides from an idea, an outline or an old deck.
category: ai
alternativeTo: [gamma, beautiful-ai]
ease: some-setup
easeNote: Open the app with the access code Cloudgate creates, then add a Gemini or other AI provider key in Settings; nothing is generated until you do.
license: AGPL-3.0-only
goodFor: Designed-looking decks made fast from a topic, outline or old presentation, then refined by chat
features:
  - title: Start from whatever you have
    text: Type one sentence, paste an outline or slide-by-slide notes, or upload an old PDF or PowerPoint to refresh.
  - title: Check the plan before the slides
    text: Review and edit the outline and each page's text first, by hand or by typing an instruction, before anything is drawn.
  - title: Get slides that look designed
    text: An AI image model draws every slide as a finished page in the style you pick, from preset templates, your own template image or a few words.
  - title: Change a slide by asking
    text: Type what to change, or select one part of a slide, such as a chart, and say how it should look instead.
  - title: Use your own documents
    text: Upload PDF, Word, Markdown or text files and it pulls out the key points and pictures to build the deck from.
  - title: Export the way you present
    text: Download PowerPoint, PDF or images, or a narrated video of the deck with subtitles.
switching:
  gain:
    - No subscription per person; you pay your AI provider only for what you generate
    - Your decks, uploads and documents stay on your own server
    - Slides drawn as finished designs, with parts you can change by asking
    - Old PowerPoint or PDF decks can be rebuilt in a fresh style
  different:
    - Slides are pictures, so text is editable in PowerPoint only through the Editable PPTX export, which is still in beta
    - Image generation costs money with most AI providers, and the best models are not cheap
    - Everyone shares one access code; there are no personal accounts or shared links with view counts
    - It is a release candidate, and a few labels still show in Chinese
faq:
  - q: Is Banana Slides free?
    a: Yes, Banana Slides is free, open-source software under the AGPL-3.0 licence, with no paid features in the self-hosted app. You pay for your server and for the AI provider that writes and draws the slides. Its makers ask closed-source commercial users to contact them, and offer a separate multi-tenant commercial version.
  - q: Is Banana Slides a good alternative to Gamma?
    a: Yes, if you want designed-looking slide decks from a prompt, an outline or your documents without a monthly seat price. It makes slides, not Gamma's web pages, has no share links or view analytics, and needs your own AI provider key. For slides you mostly edit as text in PowerPoint, Presenton is the closer fit.
  - q: Can I edit Banana Slides decks in PowerPoint?
    a: Partly. The normal PowerPoint export puts each slide in as a picture, so you can reorder and present the slides but not change their text. The Editable PPTX export, still in beta, rebuilds the text as real text boxes, though complex layouts can come out slightly different.
  - q: Which AI does Banana Slides use?
    a: Banana Slides uses Google Gemini by default, including its Nano Banana Pro image model, and you can switch to OpenAI or an OpenAI-compatible service, DeepSeek, Qwen, GLM, Kimi, MiniMax and others in Settings. You need an API key from that provider; its makers warn that Nano Banana Pro image calls are relatively expensive.
  - q: How do I sign in to Banana Slides the first time?
    a: Banana Slides has no user accounts. It asks for an access code before anything else, and Cloudgate creates that code and lists it among the app's variables. Share the code only with people who should use the app, then open Settings and add your AI provider key if you skipped it during setup.
  - q: Can I turn an old PowerPoint or Gamma deck into a new one?
    a: Yes. PPT Renovation takes an uploaded PDF or PowerPoint file and rebuilds it in a new style, optionally keeping the original layout. To bring over a Gamma deck, export it from Gamma as PDF first; the makers recommend PDF over PowerPoint uploads for the cleanest result.
  - q: How do I back up self-hosted Banana Slides?
    a: "Back up Banana Slides' two volumes: banana-slides-instance holds its database with your projects and settings, including AI keys you saved in the app, and banana-slides-uploads holds your uploaded files, slide images and exports. Keep a copy of the ACCESS_CODE and SECRET_KEY variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/outline-editor.webp
    alt: "The Banana Slides Edit Outline screen for a five-page spring menu launch deck for a bakery: the pasted outline on the left, and page cards on the right for the cover, customer feedback, five new pastries, pricing and margins, and the launch week plan, each with its bullet points"
    caption: "The outline step: check and reorder the pages, or change them by typing an instruction."
  - src: screenshots/slide-descriptions.webp
    alt: "The Banana Slides Edit Descriptions screen with five page cards marked Description Generated, each with a title, subtitle and bullet points and Edit and Regenerate buttons, and a Generate Images button at the top right"
    caption: "Each page's text is ready before the slides are drawn."
  - src: screenshots/new-deck.webp
    alt: "The Banana Slides start panel with four ways to begin, From Idea, From Outline, From Description and PPT Renovation, an outline text box with a 16:9 aspect ratio, and a row of preset style templates with an Upload Template option"
    caption: "Start from an idea, an outline, page notes or an old deck, and pick a style."
  - src: screenshots/ai-provider-settings.webp
    alt: "Banana Slides Settings showing the AI provider choices, with Gemini selected and OpenAI, DeepSeek, Qwen, GLM, Kimi, MiniMax and others listed, above the API base URL and API key fields"
    caption: "Choose the AI provider and paste its key in Settings."
---

Banana Slides is a free, open-source AI presentation maker you can self-host as an alternative to Gamma or Beautiful.ai. Give it a one-line idea, an outline, your notes or an old deck, and it plans the pages, writes the text, then draws every slide as a finished design with an AI image model.

You stay in control at each step: check the outline, adjust each page's text, then generate the slides and change any of them by typing what you want, or by selecting just one part of a slide. A bakery owner, for example, could paste five lines about a new spring menu, pick a style, and have a launch deck for staff and suppliers ready to tweak in minutes.

Finished decks download as PowerPoint, PDF or images, or as a narrated video with subtitles. Normal PowerPoint exports keep each slide as a picture; an editable export, still in beta, turns the text back into text boxes. You connect your own AI provider, Google Gemini by default or OpenAI, DeepSeek, Qwen and others, and pay it for what you generate.

Cloudgate installs Banana Slides on a server Cloudgate provides or one you connect, gives it a secure web address, and creates the access code that keeps strangers out. Your decks and documents stay on your server.
