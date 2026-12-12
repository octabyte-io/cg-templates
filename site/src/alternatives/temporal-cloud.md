---
apps:
  temporal:
    fit: "The same open-source Temporal server and Web UI that Temporal Cloud is built on, with the same SDKs, so your workflow and worker code runs on either. Self-hosted, you run the PostgreSQL database, upgrades and backups and get community support only; Temporal Cloud's extras, such as SAML single sign-on and paid support, are not included, and this template keeps the server's connection inside your Cloudgate project, so workers run there too."
    import: partly
  hatchet:
    fit: "Hatchet's durable tasks do the job of Temporal workflows, saving progress so a run that sleeps or waits for an event carries on after a restart, and it adds a general task queue, step-by-step workflows, rate limits and a dashboard with replay, on one PostgreSQL database. It is a different engine, so each workflow is rewritten for a Hatchet SDK, in Python, TypeScript, Go or Ruby rather than Temporal's eight languages, and history does not carry over; its documentation has a guide for moving Temporal code."
    import: no
moving: |
  To self-hosted Temporal, your workflow code moves as it is, because the SDKs are the same: change the address and connection settings your workers and clients use from your Temporal Cloud namespace to temporal:7233, and run them in the same Cloudgate project as the server. Workflow history does not carry over, so let runs in progress finish on Temporal Cloud and start new runs on your own server, or keep both for a while. Recreate the namespaces and schedules you use, sign in to the Web UI with the username admin and the generated password, and set your own backups of the database, since nobody does that for you any more.

  Moving to Hatchet is a rewrite instead: follow Hatchet's guide for moving from Temporal, which maps workflows to durable tasks and activities to tasks, create an API token in Hatchet's dashboard, and run the new worker on the same Cloudgate server as Hatchet. Move one workflow at a time and let runs in progress finish on Temporal Cloud.
faq:
  - q: "Is self-hosted Temporal the same software as Temporal Cloud?"
    a: "Yes. It is the same open-source Temporal server, Web UI and SDKs that Temporal Cloud runs; Temporal Cloud adds hosting, scaling, single sign-on and paid support around them."
  - q: "Can I move my workflows from Temporal Cloud to my own server?"
    a: "Your code, yes; your history, no. Workers and clients only need new connection settings, but past runs stay on Temporal Cloud, so you start new runs on your own server."
  - q: "Can workers outside my Cloudgate project connect to this Temporal?"
    a: "Not in this setup. The server's connection has no login by default, so this template doesn't open it to the internet; run workers in the same Cloudgate project, or set up extra security such as mutual TLS first."
  - q: "Should I choose Temporal or Hatchet to replace Temporal Cloud?"
    a: "Choose self-hosted Temporal to keep your workflow code as it is, since it is the same software as Temporal Cloud. Choose Hatchet if you are rewriting anyway and want a task queue and durable workflows in one tool, with runs you can replay from its dashboard, and your code is in Python, TypeScript, Go or Ruby."
cost: "Yes, the software is free. Temporal's server and Web UI, and Hatchet, are open source under the MIT licence, with no server features locked behind a paid plan when you host them yourself, and you pay only for your server. Temporal Cloud's fees pay for hosting, scaling and support, which become your job when you self-host."
developer: "Yes. Cloudgate installs the server and gives its dashboard a secure web address, but both apps run your own workflow code: a developer points your workers at the new server, or rewrites them for Hatchet, and runs them."
---

Temporal Cloud is the hosted Temporal service from Temporal Technologies, the company behind the open-source Temporal project. It runs the Temporal server for you, with its database, scaling and upgrades handled, plus extras such as SAML single sign-on and paid support. When we checked its pricing page in December 2026, the pay-as-you-go plan started at $0 a month plus $50 per million actions for the first 5 million, and the Business plan from $500 a month.

Teams look for an alternative to Temporal Cloud when the bill grows with the number of actions their workflows take, or when workflow inputs and results must stay on their own servers. Because Temporal is open source, the same server runs on your own machine with no charge per action, and your workflow code does not change. In exchange you run the PostgreSQL database, upgrades and backups yourself, with community support only. Hatchet, also open source under the MIT licence, is the other choice: a task queue and durable workflows in one tool, with runs you can replay from its dashboard, if you are willing to rewrite your workflows for its SDK.
