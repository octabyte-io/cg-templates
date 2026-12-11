---
tagline: Hear your PDFs and e-books read aloud, each word highlighted.
category: reading
alternativeTo: [speechify]
ease: easy
easeNote: Sign in with the admin email you chose and the generated password, add a document and press play; the free built-in voice downloads the first time it speaks.
license: MIT
goodFor: Listening to books, papers and reports with word-by-word highlighting, and turning them into audiobooks
features:
  - title: Listen while you read
    text: Open an EPUB, PDF, Word, Markdown or text file, press play, and follow the highlighted sentence and word on the page.
  - title: Use a free voice with no key
    text: The built-in Kokoro voice runs on your own server and reads English, Spanish, Hindi, Italian and Brazilian Portuguese.
  - title: Add more voices when you want them
    text: An admin can connect OpenAI, Google AI Studio, Replicate, Fish Audio, OpenRouter or another speech server in Settings.
  - title: Read PDFs the way they are laid out
    text: OpenReader follows headings, paragraphs and tables, joins sentences across pages and can skip page headers and footers.
  - title: Make an audiobook from any document
    text: Export a whole book or report as an M4B or MP3 audiobook, chapter by chapter.
  - title: Bring in more to read
    text: Upload files, paste text, save a web article or search Project Gutenberg's free books from inside the app.
  - title: Share one server with others
    text: Each person signs in with their own account, and the admin decides who may sign up.
switching:
  gain:
    - No subscription; the built-in voice costs nothing per word
    - Your documents and the audio made from them stay on your own server
    - Export whole documents as M4B or MP3 audiobooks
    - Choose your voice provider, from the free built-in voice to paid cloud voices billed to your own key
  different:
    - The free built-in voice covers five languages; more voices and voice cloning need a paid cloud key
    - Speech is made on the server's processor, so long books take a while to export on a small server
    - No Android app, and the iPhone and iPad app is a test version
    - Your Speechify library does not move across; you add your files again
faq:
  - q: Is OpenReader free?
    a: Yes, OpenReader is free and open source under the MIT licence, with no paid edition and nothing locked away. The built-in Kokoro voice needs no API key. You pay only for your server, plus any cloud voice service you choose to connect, which bills your own key.
  - q: Is OpenReader a good alternative to Speechify?
    a: Yes, if you want a Speechify-style reader on your own server with no subscription. OpenReader reads EPUB, PDF, Word and text files aloud with word-by-word highlighting and exports audiobooks. Its free voice covers five languages, premium voices need a cloud key you pay for, and there is no Android app.
  - q: Which voices does OpenReader use, and do I need an API key?
    a: No API key is needed to start, because Cloudgate sets OpenReader up with its built-in Kokoro voice, which runs on your server and downloads (about 319 MB) the first time it speaks. An admin can add OpenAI, Google AI Studio, Replicate, Fish Audio, OpenRouter or any OpenAI-compatible speech server, such as Kokoro-FastAPI, in Settings.
  - q: Can OpenReader turn an EPUB or PDF into an audiobook?
    a: Yes, OpenReader exports any document in your library as an M4B or MP3 audiobook. You choose the voice, format and speed, and it shows progress chapter by chapter while it generates.
  - q: How do I sign in to OpenReader the first time?
    a: Sign in with the admin email you entered when you deployed it and the password Cloudgate generated, which Cloudgate shows after setup. That account is the administrator; people who sign up later are ordinary users.
  - q: What server size do I need for OpenReader?
    a: Cloudgate deploys OpenReader on a medium server with 2 GB of memory. The voice is generated on the server's processor, with no graphics card, so a bigger server reads ahead and exports audiobooks faster.
  - q: How do I back up self-hosted OpenReader?
    a: "Back up OpenReader's one volume (openreader-docstore), which holds the database with your accounts and settings, your documents, generated audio and the downloaded voice. Keep a copy of the AUTH_SECRET variable too, because it unlocks any provider keys saved in the app. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/reader.webp
    alt: "The OpenReader reader with The Wonderful Wizard of Oz open as an EPUB in a two-page layout, the current sentence highlighted, and a playback bar at the bottom with speed, voice, skip buttons and a Follow narration switch"
    caption: "Reading along: the sentence being spoken is highlighted as the book plays."
    credit: { text: "Screenshot from the OpenReader docs · MIT", url: https://github.com/richardr1126/openreader/blob/v5.7.0/docs-site/public/images/reader.png }
  - src: screenshots/library.webp
    alt: "The OpenReader library in grid view with two Markdown notes, a sample PDF and an EPUB shown with cover previews, and a sidebar listing All Documents, Recently Opened, PDF, EPUB and Text, and folders"
    caption: "The library keeps every document, sorted by kind and folder."
    credit: { text: "Screenshot from the OpenReader docs · MIT", url: https://github.com/richardr1126/openreader/blob/v5.7.0/docs-site/public/images/library.png }
  - src: screenshots/audiobook-export.webp
    alt: "The OpenReader Export Audiobook panel over a book, with a voice picker, MP3 or M4B format, audiobook speed, a Generate button, segment progress and a list of chapters"
    caption: "Export a whole document as an M4B or MP3 audiobook."
    credit: { text: "Screenshot from the OpenReader docs · MIT", url: https://github.com/richardr1126/openreader/blob/v5.7.0/docs-site/public/images/audiobook-export.png }
  - src: screenshots/model-and-voice.webp
    alt: "OpenReader Settings on the Model & Voice page, with provider and model drop-downs, a speed slider and a searchable list of voices with play and favourite buttons, and a sidebar of general and admin settings"
    caption: "Pick the voice provider, model and voice in Settings."
    credit: { text: "Screenshot from the OpenReader docs · MIT", url: https://github.com/richardr1126/openreader/blob/v5.7.0/docs-site/public/images/model-and-voice.png }
---

Self-hosted OpenReader is a free, open-source read-along reader that reads your EPUB, PDF, Word, Markdown and text documents aloud while highlighting each word, a self-hosted alternative to Speechify. You add a document, press play, and follow along on the page, or export the whole thing as an M4B or MP3 audiobook.

It understands how PDFs are laid out, so it reads headings, paragraphs and tables in order and can skip page headers and footers. A consultant could upload a 60-page market report in the morning and listen to it on the walk to a meeting, glancing at the highlighted text when a figure matters.

Cloudgate sets it up with OpenReader's built-in Kokoro voice, which runs on your own server and needs no API key; it downloads the first time it speaks. An admin can add paid cloud voices, or a speech server such as Kokoro-FastAPI, in Settings. Each person signs in with their own account. There are also desktop apps for macOS, Windows and Linux, and an iPhone and iPad app in test.

Cloudgate installs OpenReader on a server Cloudgate provides or one you connect and gives it a secure web address, plus a second address the spoken audio plays from. Sign in with the admin email you chose and the generated password; your documents stay on your server.
