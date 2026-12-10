---
tagline: An AI diagram generator that draws editable draw.io diagrams.
category: design
alternativeTo: [lucidchart, eraser]
ease: some-setup
easeNote: Connect an AI provider before drawing, either your own key in the app's settings or one key for everyone in the admin panel; if you add a key for everyone, set access codes first.
license: Apache-2.0
goodFor: Teams that want AI to draft flowcharts and cloud diagrams they keep editing in draw.io, with the AI provider they choose
features:
  - title: Describe a diagram, get a diagram
    text: Type a sentence such as "a flowchart for our refund process" and the AI draws it on a real draw.io canvas as you watch.
  - title: Cloud and architecture diagrams
    text: Built-in AWS, Azure, Google Cloud and Kubernetes icons, plus sequence, entity-relationship and BPMN process diagrams.
  - title: Redraw a sketch, screenshot or PDF
    text: Upload a photo of a whiteboard, a screenshot of an old chart or a PDF, and the AI turns it into a diagram you can edit.
  - title: Change it by chat or by hand
    text: Select a few shapes and ask the AI to change just those, or drag, rename and restyle them yourself; the shapes the AI changed are outlined.
  - title: Every AI change can be undone
    text: Each change is saved as a version with a thumbnail, so you can compare it with the canvas, restore it or undo it.
  - title: Pick your AI provider
    text: Works with 25 providers, including OpenAI, Anthropic, Google, Azure OpenAI, DeepSeek, OpenRouter and local models through Ollama.
  - title: Export to draw.io, PNG or SVG
    text: Save a .drawio file to keep editing in draw.io later, or export a PNG or SVG picture for a document or slide.
switching:
  gain:
    - Free and open source, with no fee per person or limit on AI diagrams set by the app
    - Choose your AI provider, or run a local model so nothing leaves your own servers
    - The result is a normal draw.io diagram you can open and edit anywhere draw.io runs
    - Every AI change is a version you can compare, restore or undo
  different:
    - You need an AI provider's key or your own model, and you pay that provider for what you use
    - How good a diagram looks depends on the model; small models tend to draw broken diagrams
    - No accounts, comments, shared team library or live editing together; diagrams stay in each person's browser
    - Cannot import Lucidchart or Eraser files
faq:
  - q: Is Next AI Draw.io free?
    a: Yes, Next AI Draw.io is free and open source under the Apache 2.0 licence, with no paid edition. You pay for your server and for the AI provider you connect, billed by that provider for what you use; a local model through Ollama costs nothing per diagram.
  - q: Is Next AI Draw.io a good alternative to Eraser's DiagramGPT?
    a: Yes, for turning a description into a flowchart or cloud architecture diagram. Next AI Draw.io runs on your own server with the AI provider you choose and gives you an editable draw.io diagram. It has no team workspace, docs, comments or live collaboration like Eraser, and it cannot import Eraser files.
  - q: How do I set up Next AI Draw.io the first time?
    a: "Open your Next AI Draw.io address and connect an AI provider; there are no user accounts. Either each person opens Settings in the chat panel and enters their own API key, which stays in their browser, or you open /admin, sign in with the admin password Cloudgate shows you, and add a provider and its models under Models so everyone can draw without a key."
  - q: How do I stop other people from using my AI key?
    a: Set access codes before you share the address. Once you add a key in the admin panel, anyone who can open the address can spend it, so enter one or more codes under Access in /admin; people then need a code to chat. The panel's usage limits work only with an AWS DynamoDB table, which this template does not set up.
  - q: Can I use a local AI model instead of a paid one?
    a: Yes, Next AI Draw.io works with Ollama and any OpenAI-compatible server, such as vLLM or LM Studio. Pick a capable model that supports tool calls; the project recommends 32B parameters or more, because small models tend to produce broken diagrams.
  - q: Where does Next AI Draw.io save my diagrams?
    a: In your own web browser, not on the server. Export a .drawio file to keep a copy, move a diagram to another computer or share it, and export PNG or SVG pictures for documents. A PDF comes from the draw.io menu through your browser's print window.
  - q: How do I back up self-hosted Next AI Draw.io?
    a: "Back up its one data volume (next-ai-draw-io-data), which holds the admin panel's settings, including the AI providers' API keys and access codes; diagrams live in each person's browser, so keep exported .drawio files too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
  - q: "Can I move my Lucidchart diagrams to Next AI Draw.io?"
    a: "Not directly: Next AI Draw.io has no documented Lucidchart importer. It opens .drawio files, images, PDFs and text files, so you can upload a screenshot or PDF of a Lucidchart diagram and ask the AI to redraw it as an editable draw.io diagram."
screenshots:
  - src: screenshots/editor-aws-architecture.webp
    alt: "The Next AI Draw.io editor with an AWS architecture diagram on the draw.io canvas: a User figure with an arrow to an orange EC2 icon inside an AWS group, and arrows from EC2 to a green S3 bucket, a teal Bedrock icon and a magenta DynamoDB icon. The chat panel on the right shows the hand-drawn sketch that was sent with the request Replicate this in aws style, a version card reading v1 Drew the diagram, 6 shapes, 4 connectors with Undo change and Show XML, and a message box reading Ask for a change, or select shapes to edit them."
    caption: "A rough sketch redrawn as an AWS architecture diagram, with the change saved as a version."
  - src: screenshots/flowchart-from-image.webp
    alt: "A troubleshooting flowchart redrawn from a picture: a pink Lamp doesn't work box, yellow decision diamonds Lamp plugged in? and Bulb burned out?, and green boxes Plug in lamp, Replace bulb and Repair lamp joined by Yes and No arrows, with the original picture and a v1 version card in the chat panel"
    caption: "Upload a picture of a flowchart and get an editable draw.io copy."
  - src: screenshots/start-screen.webp
    alt: "The Next AI Draw.io start screen headed What would you like to draw?, with a prompt box, a Server model picker, five example cards (Paper to diagram, Animated diagram, AWS architecture, Replicate a flowchart, Creative drawing) and buttons to open a .drawio file or start with a blank canvas"
    caption: "Describe a diagram, try a built-in example, or open a .drawio file."
  - src: screenshots/admin-settings.webp
    alt: "The Admin Settings page with sections Models, Replies, Access, Optional Features, Call Logs and Usage Limits; the Models section reads Models every user can use, no personal API key needed with an Add provider button, and the Access section has an Access Codes field"
    caption: "In the admin panel, add AI models for everyone and set access codes."
---

Self-hosted Next AI Draw.io is a free, open-source AI diagram generator: you describe a diagram in a sentence and it draws a real draw.io diagram, a simple alternative to Lucidchart's AI and Eraser's DiagramGPT. You keep editing the result by hand, as in draw.io, or by asking the AI for changes.

It draws flowcharts, cloud architecture diagrams with AWS, Azure, Google Cloud and Kubernetes icons, sequence and entity-relationship diagrams and process maps. It can also redraw a whiteboard photo, a screenshot or a PDF. A small IT support firm, for example, could photograph a client's office network sketched on a whiteboard, get a clean diagram back, then ask the AI to "add the new printer and label the Wi-Fi" before exporting it for the client's handbook.

Next AI Draw.io needs an AI model to draw: an API key from a provider such as OpenAI, Anthropic or Google, or a model you run yourself. Each person can enter their own key, or you add one for everyone in the admin panel; if you do, set access codes first, because anyone who can open the address can otherwise spend it. There are no accounts or live editing together, and diagrams stay in each browser, so export .drawio files to keep them.

Cloudgate installs Next AI Draw.io on a server Cloudgate provides or one you connect and gives it a secure web address. Cloudgate is not connected with Next AI Draw.io or its makers.
