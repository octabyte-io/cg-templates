---
apps:
  cerbos:
    fit: "Does Oso Cloud's core job: your app asks whether a user may do an action on a record, with roles plus conditions on attributes such as ownership, and Cerbos can also return which records a user may see as a filter for Prisma or SQLAlchemy queries. Policies are YAML with CEL conditions rather than Oso's Polar language, and Cerbos stores no authorization data, so your app sends the user's roles and attributes with each question."
    import: no
moving: |
  Oso Cloud's Polar policies don't carry over, so rewrite your roles and rules as Cerbos policy files; the template starts with two sample policies you can copy from and replace. Data you stored in Oso Cloud as facts, such as who owns what, stays in your own database and is sent to Cerbos with each request. A developer then swaps the Oso SDK calls for Cerbos's SDK, pointed at your Cerbos address, and runs Cerbos's policy tests against the cases you rely on before switching over.
faq:
  - q: "Can Cerbos read my Oso Polar policies?"
    a: "No. Cerbos policies are YAML files with CEL conditions, so Polar rules are rewritten. Cerbos's test command lets you check the new rules against the cases you rely on before switching."
  - q: "Does Cerbos sign users in?"
    a: "No. Cerbos only decides what a signed-in user may do. Your app keeps its own sign-in, or uses a sign-in service, and passes the user's id, roles and attributes to Cerbos with each question."
  - q: "Does Cerbos have a web interface for editing policies?"
    a: "No. Policies are YAML files a developer edits and tests, and Cerbos reloads them when they change. The page at its address is an API explorer for trying requests. A hosted editor and collaborative playgrounds are part of the paid Cerbos Hub, which is not included."
cost: "Yes. Cerbos, the policy decision service Cloudgate installs, is free and open source under the Apache 2.0 licence, with no limit on users or requests, and you pay only for your server. Cerbos Hub, a separate hosted service from the same company for managing and distributing policies across many servers, has paid plans and is not included."
developer: "Yes. Cloudgate installs Cerbos and gives it a secure web address, but a developer writes your app's rules as policy files and changes your app to ask Cerbos before each action. Cerbos has no screens for non-developers to manage permissions. In this install anyone with its address can ask for decisions, though not change policies, so call it from your app's server."
---

Oso Cloud is a hosted authorization service from Oso: developers write rules in Oso's Polar language, store the facts those rules need, such as roles and relationships, in Oso Cloud, and their app asks it for authorization decisions.

Teams look for an Oso Cloud alternative when they want authorization decisions made on their own servers, with no authorization data held by an outside service. Cerbos runs self-hosted and keeps no data of its own: your app sends who the user is and what they want to do, and Cerbos answers from policy files you keep with your code.
