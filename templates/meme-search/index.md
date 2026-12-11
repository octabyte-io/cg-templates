---
tagline: Self-hosted meme search that finds any meme by its words or picture.
category: ai
ease: easy
easeNote: There is no sign-in. Open the address, drag in your memes and let the AI write a description of each one; anyone who has the address can use it.
license: Apache-2.0
goodFor: People with a big folder of memes or screenshots who want to find one fast, privately
features:
  - title: Let AI describe every meme
    text: A vision model on your own server reads each image and writes down its text and what it shows.
  - title: Search by words or by meaning
    text: Type the words on a meme, or describe the scene, and keyword or meaning-based search finds it.
  - title: Sort with tags and folders
    text: Create coloured tags, assign them to memes and filter by tag, folder or description.
  - title: Fix descriptions by hand
    text: Edit any description yourself, or generate new ones for a single meme or a whole batch.
  - title: Upload by drag and drop
    text: Drop or paste up to 50 JPG, PNG, WEBP or GIF files at once, up to 10 MB each.
  - title: Browse your way
    text: Switch between a grid and a masonry view, in light or dark mode.
  - title: Search from other tools
    text: A read-only search API protected by tokens, a command-line tool and an experimental Chromium popup.
faq:
  - q: Is Meme Search free?
    a: Yes, Meme Search is free and open source under the Apache-2.0 licence, with no paid edition. You pay only for your server.
  - q: How do I sign in to Meme Search the first time?
    a: You don't. Meme Search has no user accounts and no login, so anyone who has the address can open it, see your memes and change them. Its makers say the web app is meant for your own computer or home network and that putting it on the public internet is not supported, so keep the address private and don't use it for images you must keep secret.
  - q: How does Meme Search find a meme?
    a: Meme Search first has an AI vision model write a description of each image, including any text in it. You then search those descriptions by keyword, or by meaning so that "cat on a keyboard" also finds a cat typing, and narrow the results by tag or folder.
  - q: Do my memes leave my server?
    a: No, the AI descriptions and the search both run on your own server, so your images are not sent to a cloud service. The server does download the AI models from Hugging Face the first time they are needed.
  - q: What server size does Meme Search need?
    a: Meme Search needs an extra-large server, because the AI model that describes your memes runs on the processor, and its makers set a 12 GB memory limit for it. The first description is slow because the model downloads first.
  - q: Is there a Meme Search phone app?
    a: No, Meme Search has no phone app. You use it in a web browser, and there is also a search API, a command-line tool and an experimental popup for Chromium browsers.
  - q: How do I back up self-hosted Meme Search?
    a: "Back up Meme Search's meme-search-memes volume, which holds your uploaded images, and its meme-search-db-data volume, which holds the database with your descriptions, tags and folders. The other volumes hold the downloaded AI models, caches and the description service's working data. Keep a copy of the SECRET_KEY_BASE and DB_PASSWORD variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/memes.webp
    alt: "The Meme Search All memes page in grid view, showing meme cards with their AI-written descriptions underneath and coloured tags such as work and pets, with Filters and Switch to Masonry View buttons and the top menu"
    caption: "All your memes in one grid, each with its description and tags."
  - src: screenshots/search.webp
    alt: "The Meme Search search page with cat keyboard typed in the search box, a tag picker, a switch between keyword and vector search, and the matching meme below"
    caption: "Search by the words on a meme or by what it shows."
  - src: screenshots/meme-details.webp
    alt: "A single meme's details page in Meme Search, with the image, a generate description button and the description in an editable box"
    caption: "Each meme's page, where you can generate or edit its description."
  - src: screenshots/upload.webp
    alt: "The Meme Search Upload Images page with a drag-and-drop and paste area for JPG, PNG, WEBP and GIF files up to 10 MB, and notes on how uploads are stored and scanned"
    caption: "Drag, drop or paste images to add them to your collection."
---

Meme Search is a free, open-source, self-hosted meme search engine: it reads every meme, reaction image and screenshot in your collection with a local AI model, writes a description of each, and lets you find any of them by the words on it or by what it shows. It is for people whose meme folder has grown too big to scroll through, and who would rather not upload it to a cloud service.

Each image gets a description that includes its text, which you can edit by hand. You then search by keyword, or by meaning, and narrow results with coloured tags and folders. A social media manager, for example, could keep a folder of reaction images in Meme Search and find "the one with the dog at the laptop" in seconds before posting a reply.

Meme Search works in a web browser and has a read-only search API, a command-line tool and an experimental Chromium popup; there is no phone app. It has no login at all, so anyone with its address can use it, and its makers do not support exposing it to the public internet.

Cloudgate installs Meme Search on a server Cloudgate provides or one you connect, with its database and AI model, and gives it a secure web address. Keep that address to yourself.
