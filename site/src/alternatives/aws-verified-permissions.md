---
apps:
  cerbos:
    fit: "Does Verified Permissions' job: your app asks whether a user may do an action on a resource and gets allow or deny, from role-based rules with attribute conditions, and Cerbos can also list which records a user may see as a database filter. Policies are YAML with CEL conditions rather than Cedar, and Cerbos is a service you run yourself rather than an AWS-managed one, with no fee per request."
    import: no
moving: |
  Cedar policies don't carry over, so rewrite your rules as Cerbos policy files; the template starts with two sample policies you can copy from and replace. A developer then swaps the Verified Permissions calls in your app for Cerbos's SDK, pointed at your Cerbos address, passing the user's id, roles and attributes, which your app may already read from the identity token it sent to AWS. Run Cerbos's policy tests against the cases you rely on before switching over.
faq:
  - q: "Can Cerbos use my Cedar policies?"
    a: "No. Cerbos policies are YAML files with CEL conditions, so Cedar policies are rewritten. Cerbos's test command lets you check the new rules against the cases you rely on before switching."
  - q: "Does Cerbos need AWS?"
    a: "No. Cerbos runs on any server, including the one Cloudgate sets up, and works with whatever sign-in your app already uses."
  - q: "Does Cerbos sign users in?"
    a: "No. Cerbos only decides what a signed-in user may do. Your app keeps its own sign-in, or uses a sign-in service, and passes the user's id, roles and attributes to Cerbos with each question."
  - q: "Does Cerbos have a web interface for editing policies?"
    a: "No. Policies are YAML files a developer edits and tests, and Cerbos reloads them when they change. The page at its address is an API explorer for trying requests. A hosted editor and collaborative playgrounds are part of the paid Cerbos Hub, which is not included."
cost: "Yes. Cerbos, the policy decision service Cloudgate installs, is free and open source under the Apache 2.0 licence, with no limit on users or requests, and you pay only for your server. Cerbos Hub, a separate hosted service from the same company for managing and distributing policies across many servers, has paid plans and is not included."
developer: "Yes. Cloudgate installs Cerbos and gives it a secure web address, but a developer writes your app's rules as policy files and changes your app to ask Cerbos before each action. Cerbos has no screens for non-developers to manage permissions. In this install anyone with its address can ask for decisions, though not change policies, so call it from your app's server."
---

Amazon Verified Permissions is an AWS service for fine-grained permissions in your own applications: you write policies in the Cedar language, and your app calls the service to ask whether a user may do something. It is billed for each authorization request and each policy-management call.

Teams look for an alternative when per-request billing grows with traffic, or when they want authorization that doesn't tie their app to AWS. Cerbos answers the same questions from your own server, with no fee per request, from policies kept in plain files alongside your code.
