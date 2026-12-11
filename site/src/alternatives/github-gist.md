---
apps:
  bytestash:
    fit: "Keeps a private library of code snippets on your own server: each snippet has a title, description, tags and one or more files with syntax highlighting, and you search inside the code, filter by language and share a snippet by a link that can expire or require sign-in. It adds accounts for a team, single sign-on and an MCP connection for AI assistants. It has no version history, forks, comments or Git cloning, and no importer for your existing gists."
    import: no
moving: |
  ByteStash has no importer for GitHub gists, so bring across the snippets you still use. Open ByteStash's address at /register and create the first account, then add each gist as a snippet: paste its files, or load a file from its raw gist address, and give it tags so you can find it again. Replace public gist links you shared with ByteStash share links, and keep your gists on GitHub until everything you need has moved.
faq:
  - q: "Are secret gists private?"
    a: "No. A secret gist is unlisted, so it doesn't show in search, but anyone with its link can read it. ByteStash snippets are private to your account unless you mark them public or share a link."
  - q: "Can ByteStash import my GitHub gists?"
    a: "No. There is no gist importer, but when you create a snippet you can load a file from a web address, such as a gist's raw link. ByteStash imports and exports its own snippets as a JSON file."
  - q: "Can several people use one ByteStash?"
    a: "Yes. Each person has an account with their own snippets, and you can turn on sign-ups or use single sign-on through any OpenID Connect provider."
---

GitHub Gist is GitHub's service for sharing code snippets, notes and small files: each gist is a Git repository that can be public or secret, with version history, forks and comments, and it needs a GitHub account.

People look for a GitHub Gist alternative when their snippets should stay private, since a secret gist can be read by anyone with its link, or when they want a searchable, tagged library instead of a long list of gists in one account. Self-hosted ByteStash keeps snippets on your own server behind your own sign-in, with tags, search inside the code and share links that can expire, though it leaves out Gist's Git history, forks and comments.
