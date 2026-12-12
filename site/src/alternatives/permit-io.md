---
apps:
  cerbos:
    fit: "Does Permit.io's main job: your app asks whether a user may do an action on a record and gets allow or deny, from role-based rules with attribute conditions, and Cerbos can also list which records a user may see as a database filter. Policies are YAML files a developer edits rather than a visual editor in a hosted dashboard, and there is no user-management screen or Permit.io importer, but nothing leaves your server and there is no monthly active user limit."
    import: no
moving: |
  Permit.io policies don't carry over, so write your roles, resources and actions again as Cerbos policy files; the template starts with two sample policies you can copy from and replace. A developer then swaps the Permit.io SDK calls in your app for Cerbos's SDK, pointed at your Cerbos address, passing the user's id, roles and attributes with each check. Run Cerbos's policy tests against the cases you rely on, and keep Permit.io until every check goes to Cerbos.
faq:
  - q: "Can I import my Permit.io policies into Cerbos?"
    a: "No. Cerbos has no importer, so roles, resources and conditions are rewritten as Cerbos YAML policies. Cerbos's test command lets you check the new rules against the cases you rely on before switching."
  - q: "Does Cerbos sign users in?"
    a: "No. Cerbos only decides what a signed-in user may do. Your app keeps its own sign-in, or uses a sign-in service, and passes the user's id, roles and attributes to Cerbos with each question."
  - q: "Does Cerbos have a web interface for editing policies?"
    a: "No. Policies are YAML files a developer edits and tests, and Cerbos reloads them when they change. The page at its address is an API explorer for trying requests. A hosted editor and collaborative playgrounds are part of the paid Cerbos Hub, which is not included."
cost: "Yes. Cerbos, the policy decision service Cloudgate installs, is free and open source under the Apache 2.0 licence, with no limit on users or requests, and you pay only for your server. Cerbos Hub, a separate hosted service from the same company for managing and distributing policies across many servers, has paid plans and is not included."
developer: "Yes. Cloudgate installs Cerbos and gives it a secure web address, but a developer writes your app's rules as policy files and changes your app to ask Cerbos before each action. Cerbos has no screens for non-developers to manage permissions. In this install anyone with its address can ask for decisions, though not change policies, so call it from your app's server."
---

Permit.io is a managed authorization service: developers define roles, resources and conditions in its hosted dashboard, often with a visual policy editor, and their app asks Permit.io's decision point whether a user may do something. It has a free Community plan for up to 1,000 monthly active users and paid plans above that.

Teams look for a Permit.io alternative when they want their permission rules and decisions to stay entirely on their own servers, or don't want a plan tied to how many users they have. Cerbos keeps the rules in plain policy files you can review and version like code, and makes every decision on your own server, with no user limit.
