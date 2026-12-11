---
apps:
  opengist:
    fit: "Works like GitHub Gist: snippets with one or more files, syntax highlighting, Markdown, revision history with diffs, likes, forks, topics, search and embeds, and every snippet is a Git repository you can clone, pull and push over HTTPS. Private snippets are visible only to their owner, unlike Gist's secret gists. It has no GitHub-wide community, no Discover page across GitHub and no GitHub integrations, and Git over SSH is off in this template."
    import: partly
moving: |
  Opengist's documentation has a short shell script that imports your public gists: it reads them through GitHub's API, clones each one and pushes it into Opengist. First register your account in Opengist (the first account becomes the admin), set your GitHub username and Opengist address in the script and run it on any computer with Git. If you turn on two-factor sign-in, use an Opengist access token instead of your password. The script does not cover secret gists, so clone each of those from GitHub yourself and push it to your Opengist address followed by /init, which creates a new snippet and prints its link. Then turn off sign-ups in the admin panel, or keep them on for your team, and replace any embeds on your websites with Opengist's embed code.
faq:
  - q: "Are GitHub secret gists private?"
    a: "No. GitHub says secret gists aren't private: they are left out of Discover and search, but anyone who has the link can read them. A private snippet in Opengist can only be opened by its owner after signing in."
  - q: "Can I import my GitHub gists into Opengist?"
    a: "Partly. A script in Opengist's documentation clones your public gists and pushes them into Opengist. Secret gists are not included, so clone those yourself and push each one to Opengist with Git."
  - q: "Can I clone and push snippets with Git like gists?"
    a: "Yes. Every Opengist snippet is a Git repository: clone, pull and push it over HTTPS, or create a new snippet by pushing a repository to your Opengist address followed by /init."
  - q: "Can I embed Opengist snippets in a blog or docs?"
    a: "Yes. Each snippet has an embed script tag to paste into another website, plus raw file links, a ZIP download and a JSON version."
  - q: "Can I sign in to Opengist with GitHub?"
    a: "Yes. Opengist supports sign-in with GitHub, GitLab, Gitea, OpenID Connect or LDAP, besides its own accounts, with two-factor sign-in by authenticator app or passkey."
---

GitHub Gist is GitHub's free service for sharing code snippets, notes and config files. Each gist is a small Git repository with its own history, and gists can be public, listed in Discover and search, or secret, left out of both but readable by anyone with the link.

Developers look for an alternative when they want snippets that are actually private, when their team's code and config should not sit on GitHub, or when they want a snippet library behind their own sign-in. A self-hosted Opengist works the same way, with Git access, revisions, forks and embeds, and keeps every snippet on your server.
