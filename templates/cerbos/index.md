---
tagline: Self-hosted Cerbos decides who may do what in your own app.
category: developer-tools
alternativeTo: [permit-io, oso-cloud, aws-verified-permissions]
ease: some-setup
easeNote: It answers straight away with two sample rules; a developer then replaces them with your app's own rules and connects your app to it.
license: Apache-2.0
goodFor: Teams building their own app who want its permissions in readable rule files, not scattered through the code
features:
  - title: Write access rules as plain files
    text: Say who may view, edit, approve or delete each kind of record in short YAML policy files that people other than the original developer can read.
  - title: Start with roles, add conditions
    text: Give rights by role, then narrow them with conditions such as "only the owner may delete their own album" or "moderators may act on flagged posts".
  - title: Ask for allow or deny
    text: Your app sends who the user is, their roles and what they want to do, and gets back allow or deny for each action.
  - title: List what a user may see
    text: A second question returns which records of a kind a user may access, which adapters for Prisma and SQLAlchemy turn into a database filter.
  - title: Libraries for common languages
    text: Official client libraries for Go, Java, JavaScript, .NET, PHP, Python, Ruby and Rust.
  - title: Rule changes apply at once
    text: Edit a policy file and Cerbos reloads it, with no change to your app and no redeploy.
  - title: Decisions stay on your server
    text: Each decision is made on your own server from your own policies, without asking a cloud service.
switching:
  gain:
    - Free and open source under the Apache 2.0 licence, with no fee per user or per decision
    - Your permission rules live, and every decision is made, on your own server
    - Rules are plain text files you can review and keep in Git like the rest of your code
    - The same rules answer every service and language your team uses
  different:
    - No visual editor; rules are YAML files a developer edits, unlike Permit.io's policy screens
    - It does not sign people in; your app passes in the user and roles from your own login system
    - Cerbos Hub, the company's paid service for shared playgrounds and rolling rules out to many servers, is not included
    - Nothing imports policies from Permit.io, Oso Cloud or Amazon Verified Permissions; you rewrite them in Cerbos's format
faq:
  - q: Is Cerbos free?
    a: "Yes, Cerbos is free and open source under the Apache 2.0 licence, with no limit on users or decisions; self-hosted, you pay only for your server. Cerbos Hub, a separate hosted service for policy playgrounds and distributing rules to many servers, has paid plans and is not part of this install."
  - q: Is Cerbos a good alternative to Permit.io or Oso Cloud?
    a: "Yes, if you want your app's permissions decided on your own server. Like Permit.io and Oso Cloud, Cerbos answers allow-or-deny questions from your app and supports roles plus conditions, but its rules are YAML files rather than a hosted editor, and there is no import, so existing policies are rewritten by hand."
  - q: How do I sign in to self-hosted Cerbos?
    a: "There is no sign-in: Cerbos has no admin screen or user accounts. Its address opens a page that documents its API, and your app calls that API. The allow-or-deny API has no password in this setup, so anyone with the address can ask for decisions, though nobody can change the rules through it; call it from your own server and keep the address private."
  - q: Does Cerbos handle logins or user accounts?
    a: "No, Cerbos only decides what a signed-in user may do. Your app signs people in with its own login system, such as Auth0, authentik or Logto, then passes the user's id, roles and details to Cerbos with each question."
  - q: How do I change the rules?
    a: "Edit the policy files that came with the template ([editing a template's config files](https://cloudgate.octabyte.io/docs/guide/compose-stacks#edit-the-config-files-a-template-shipped)). Cerbos notices the change and uses the new rules at once. The template ships the two sample policies from Cerbos's own README, a photo album where owners have full rights, so it answers real questions from the first minute."
  - q: What server size do I need, and what do I back up?
    a: "The smallest server is enough: Cerbos is one small program with no database. Its only data is your policy files, so keep a copy of them, ideally in Git alongside your app's code; the decisions themselves are not stored."
screenshots:
  - src: screenshots/check-resources-api.webp
    alt: "Cerbos's API explorer in a dark theme with the Check resources call open: POST /api/check/resources and a request body table listing principal with its id, roles and attributes, and resources with the actions to check and the resource kind; the sidebar lists the other calls, Plan resources and Get server information, under a Cerbos logo"
    caption: "Check resources: send a user and the actions they want, and get allow or deny for each."
  - src: screenshots/api-explorer.webp
    alt: "The Cerbos 0.58.0 API explorer start page with Download OpenAPI spec and View OpenAPI spec buttons, and a sidebar listing every call by name with GET, POST, PUT and DELETE badges"
    caption: "The page at Cerbos's address documents every call your app can make."
---

Self-hosted Cerbos is a free, open-source authorization service that decides who may do what in your own app, as an alternative to hosted permission services such as Permit.io, Oso Cloud and Amazon Verified Permissions. You write the rules in short YAML policy files; your app asks Cerbos whether a user may take an action, and Cerbos answers allow or deny.

Rules start from roles and add conditions about the user or the record. A small agency building a booking app for a chain of salons, for example, could let every stylist see the day's appointments, let only the salon's manager issue refunds, and let customers cancel their own bookings, all without hard-coding those checks in the app.

Cerbos has no screens of its own besides a page that documents its API, and it does not sign people in: your app keeps its own login and passes the user's roles in. The allow-or-deny API has no password in this setup, so call it from your own server. Cerbos Hub, the company's paid hosted service, is separate and not included.

Cloudgate installs Cerbos on a server Cloudgate provides or one you connect, with two sample policies ready to try.
