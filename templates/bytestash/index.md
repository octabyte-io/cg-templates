---
tagline: Self-hosted ByteStash keeps your code snippets private and searchable.
category: developer-tools
alternativeTo: [github-gist, pastebin]
ease: easy
easeNote: Open the sign-up page and create the first account with a password you choose; sign-ups close after that unless you allowed them at setup.
license: GPL-3.0-only
goodFor: Developers and small teams who want one private, searchable home for their code snippets, with share links
features:
  - title: Save snippets with their context
    text: Give each snippet a title, a description, tags and one or more code files, with syntax highlighting for dozens of languages.
  - title: Find any snippet fast
    text: Search titles and the code itself, filter by language or tag, and switch between a grid and a list.
  - title: Share by link
    text: Make a snippet public, or share a link that expires or asks people to sign in, and embed snippets in other pages.
  - title: Add code your way
    text: Type or paste code, upload code files, or load a file from a web address.
  - title: Let your AI assistant use them
    text: A built-in MCP connection lets Claude, ChatGPT or Perplexity search, read and save snippets for you.
  - title: Move snippets in and out
    text: Export your snippets to a file and import them again, or work with them through the API.
switching:
  gain:
    - Private snippets stay on your server, not on GitHub's
    - Tags, search inside code and multi-file snippets in one library
    - Share links that can expire or require sign-in
    - Several people can have their own accounts in one ByteStash
  different:
    - No version history, forks or comments on snippets, unlike Gist
    - There's no importer for your existing gists; you bring them over one by one
    - Making someone an admin needs a command in the app's shell
    - A small project with one main maintainer
faq:
  - q: Is ByteStash free?
    a: Yes, ByteStash is free and open source under the GPL-3.0 licence, with no paid edition or locked features. You pay only for your server.
  - q: Is ByteStash a good alternative to GitHub Gist?
    a: Yes, for keeping a private library of snippets. ByteStash keeps them on your own server with tags, search inside code, several files per snippet and share links that can expire. It has no version history, forks or comments, and no importer for existing gists, though you can load a single gist's raw file from its web address.
  - q: How do I sign in to ByteStash the first time?
    a: Open ByteStash's address at /register and create the first account with a user name and a password you choose. User names may contain only letters, numbers, underscores and hyphens. After that first account, sign-ups stay closed unless you set Allow sign-ups to true at setup.
  - q: How do I get the ByteStash admin panel?
    a: "Run one command in the app's shell: no account, not even the first, is an admin on its own. In Cloudgate, open a shell in the bytestash service, run node src/scripts/admin.js grant followed by your user name, then sign out and back in; see [open a shell](https://cloudgate.octabyte.io/docs/guide/compose-stacks#read-a-containers-logs-and-open-a-shell) in Cloudgate's user guide. You only need the admin panel to manage users, API keys and shares; saving snippets works without it."
  - q: Can my team use one ByteStash?
    a: "Yes, ByteStash has separate accounts, each with its own snippets. Either let people sign up by changing ALLOW_NEW_ACCOUNTS to true on the stack's Variables tab and deploying again (see [set variables for the Compose file](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file) in Cloudgate's user guide). Switch it back to false once everyone has an account."
  - q: Can ByteStash work with Claude or ChatGPT?
    a: Yes. ByteStash has a built-in MCP connection that lets Claude, ChatGPT and Perplexity list, read, create, update and delete your snippets. Remote AI assistants need ByteStash on a secure (https) address, which Cloudgate gives it.
  - q: How do I back up self-hosted ByteStash?
    a: "Back up ByteStash's one volume, bytestash-data: it holds the database with every account and snippet. Keep the JWT_SECRET variable too, so people stay signed in after a restore. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies the volume to S3-compatible storage on a schedule, and Restore puts it back. You can also export your snippets to a file from ByteStash's settings. [How backups work for apps you run with Cloudgate](/guides/backup-and-restore/) has the steps, and Cloudgate's user guide explains [backing up a whole stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)."
screenshots:
  - src: screenshots/snippets.webp
    alt: "ByteStash's snippet library with a search box, language and sort filters and a New snippet button, showing cards for a nightly Postgres backup script, an Nginx reverse proxy config, a TypeScript debounce hook, a monthly revenue SQL query, a Python retry helper and a Docker Compose file, each with tags and a highlighted code preview"
    caption: "The library: every snippet with its tags and a code preview, searchable in one place."
  - src: screenshots/snippet-view.webp
    alt: "The Nightly Postgres backup snippet open in ByteStash, with language bash, a description, the tags backup, postgres and cron, and the backup.sh file with copy, image export and raw view buttons"
    caption: "One snippet: its description, tags and code, ready to copy."
  - src: screenshots/new-snippet.webp
    alt: "ByteStash's Add new snippet dialog with fields for title, description and categories, a Make snippet public switch, and a code file with a file name, language picker, Upload code file(s) and Load from URL buttons"
    caption: "Adding a snippet: type it, upload a file or load it from a web address."
---

ByteStash is a free, open-source, self-hosted code snippet manager: one private, searchable place to save, tag and share the bits of code you reuse. It is a self-hosted alternative to keeping snippets in [GitHub Gist](/alternatives/github-gist/) or scattered text files.

Each snippet has a title, a description, tags and one or more code files with syntax highlighting. You find snippets by searching inside the code or filtering by language and tag, and share one with a link that can expire. A two-person web agency could, for example, keep its server setup scripts, SQL reports and config files in one ByteStash, each with its own account, and send a client a link to a snippet that stops working after a week.

ByteStash also has an API and a built-in MCP connection, so Claude, ChatGPT or Perplexity can look up and save snippets for you. It doesn't keep a version history of edits. For quick one-off pastes rather than a library, see [PrivateBin](/templates/privatebin/) or [MicroBin](/templates/microbin/).

Cloudgate installs ByteStash on a server Cloudgate provides or one you connect, with a secure web address. You create the first account yourself, and sign-ups close after it unless you allow them.
