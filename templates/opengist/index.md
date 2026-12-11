---
tagline: A self-hosted GitHub Gist for code snippets you can clone and push.
category: developer-tools
alternativeTo: [github-gist, pastebin]
ease: easy
easeNote: Register the first account at your web address, which becomes the admin, then turn off open sign-ups in the admin panel if only your team should join.
license: AGPL-3.0-only
goodFor: Developers and teams who want a private, searchable GitHub Gist they can push to with Git
features:
  - title: Keep snippets public, unlisted or private
    text: Choose who can see each snippet, from everyone to only you, and let a snippet expire when it is no longer needed.
  - title: Use Git on every snippet
    text: Each snippet is its own Git repository, so you can clone, pull and push it like any other repo, or create one by pushing.
  - title: Read code the way it was written
    text: Syntax highlighting for code, rendered Markdown, CSV tables and Jupyter notebooks, with several files in one snippet.
  - title: Find anything again
    text: Search the code and titles of every snippet, and group snippets with topics.
  - title: See every change
    text: Each edit is a revision with a diff, and people can like, fork and comment on snippets.
  - title: Share and embed
    text: Embed a snippet on another website with one line, download it as raw files or a ZIP, or read it through the API.
  - title: Sign in with the accounts you have
    text: Log in with GitHub, GitLab, Gitea, OpenID Connect or LDAP, and add two-step sign-in with an authenticator app or a passkey.
  - title: Run it as the admin
    text: Manage users and snippets, turn open sign-ups off and require a login to view anything.
switching:
  gain:
    - Private snippets are truly private, where a GitHub "secret" gist is only unlisted
    - Your snippets, and who can see them, stay on your own server
    - Sign-in with your own GitLab, Gitea, OpenID Connect or LDAP accounts
    - No ads or caps on accounts, unlike Pastebin's free plan
  different:
    - GitHub Gist is free too, so you gain control, not savings
    - No GitHub-wide audience, profile or integrations
    - Snippets are not end-to-end encrypted; your admins can read private ones
    - In this template, Git works over HTTPS only; Git over SSH is turned off
faq:
  - q: Is Opengist free?
    a: Yes. Opengist is free, open-source software under the AGPL-3.0 licence, with no paid edition or locked features, so you pay only for the server it runs on.
  - q: Is Opengist a good alternative to GitHub Gist?
    a: Yes, if you want gists on your own server. Opengist works the same way, with snippets as Git repositories, revisions, forks, likes and embeds, and its private snippets need a login to see, where a GitHub secret gist is only hidden from listings. GitHub Gist is free, so the gain is control and privacy, not price, and you lose GitHub's wider audience and integrations.
  - q: How do I sign in to Opengist the first time?
    a: Open your web address's /-/register page and create an account; the first account registered on Opengist becomes the admin. There is no default login. From the admin panel you can then turn off open sign-ups or require a login to view snippets.
  - q: Can I import my GitHub gists into Opengist?
    a: Partly. Opengist's documentation includes a script that clones each of your public GitHub gists and pushes it into Opengist. As written it uses GitHub's public listing, so secret gists have to be moved another way, for example by cloning each one and pushing it to Opengist.
  - q: Can I clone and push Opengist snippets with Git?
    a: Yes, every Opengist snippet is a Git repository you can clone, pull and push over HTTPS. In this Cloudgate template Git over SSH is turned off, because it needs a separate port. If your account uses two-step sign-in, push with an access token instead of your password.
  - q: Is Opengist encrypted like PrivateBin?
    a: No. Opengist keeps snippets as ordinary Git repositories on your server, so anyone who runs the server can read private snippets, and there is no burn-after-reading. It is built for keeping a searchable library of snippets; for one-off secrets that delete themselves, [PrivateBin](/templates/privatebin/) fits better.
  - q: How do I back up self-hosted Opengist?
    a: "Back up Opengist's one data volume (opengist-data), which holds every snippet's Git repository, the database of users and settings, and the search index, and keep a copy of the SECRET_KEY variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/snippet.webp
    alt: "An Opengist snippet page in light mode: a private snippet titled swift snippet with topic tags, Code and Revisions (3) tabs, an embed box, a Download ZIP button and a Swift file shown with syntax highlighting and line numbers, with Like, Edit and Delete buttons and a search box in the top bar"
    caption: "A private snippet with its revisions, embed code and highlighted source."
    credit: { text: "Opengist · AGPL-3.0", url: https://github.com/thomiceli/opengist/blob/v1.16.0/docs/public/opengist-demo.png }
  - src: screenshots/snippet-dark.webp
    alt: "The same Opengist snippet page in dark mode, with the highlighted Swift file, topic tags, revisions tab and embed box"
    caption: "Opengist also has a dark mode."
    credit: { text: "Opengist · AGPL-3.0", url: https://github.com/thomiceli/opengist/blob/v1.16.0/docs/public/opengist-demo-dark.png }
---

Opengist is a free, open-source, self-hosted pastebin built on Git, an alternative to GitHub Gist and Pastebin for keeping code snippets, config files and notes on your own server. Every snippet is a Git repository: you can write it in the web editor, or clone, pull and push it with Git like any other project.

Each snippet can be public, unlisted or private, and private really means private: people need an account with access to see it. Opengist highlights code, renders Markdown, CSV tables and Jupyter notebooks, keeps every edit as a revision, and lets your team search across all snippets, tag them with topics, fork them and comment on them. A small web agency, for example, can keep its server setup scripts, email signature HTML and client config files in one searchable place, and paste a one-line embed of a snippet into a project's documentation.

Your team can sign in with GitHub, GitLab, Gitea, an OpenID Connect provider or LDAP, and add two-step sign-in. It works in any web browser, including on phones; there is no separate app.

Cloudgate installs Opengist on a server Cloudgate provides or one you connect and gives it a secure web address. Register the first account to become the admin; Git clone and push work over HTTPS.
