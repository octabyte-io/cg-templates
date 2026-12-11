---
apps:
  temporal:
    fit: "The same open-source Temporal server and Web UI that Temporal Cloud is built on, with the same SDKs, so your workflow and worker code runs on either. Self-hosted, you run the PostgreSQL database, upgrades and backups and get community support only; Temporal Cloud's extras, such as SAML single sign-on and paid support, are not included, and this template keeps the server's connection inside your Cloudgate project, so workers run there too."
    import: partly
moving: |
  Your workflow code moves as it is, because the SDKs are the same: change the address and connection settings your workers and clients use from your Temporal Cloud namespace to temporal:7233, and run them in the same Cloudgate project as the server. Workflow history does not carry over, so let runs in progress finish on Temporal Cloud and start new runs on your own server, or keep both for a while. Recreate the namespaces and schedules you use, sign in to the Web UI with the username admin and the generated password, and set your own backups of the database, since nobody does that for you any more.
faq:
  - q: "Is self-hosted Temporal the same software as Temporal Cloud?"
    a: "Yes. It is the same open-source Temporal server, Web UI and SDKs that Temporal Cloud runs; Temporal Cloud adds hosting, scaling, single sign-on and paid support around them."
  - q: "Can I move my workflows from Temporal Cloud to my own server?"
    a: "Your code, yes; your history, no. Workers and clients only need new connection settings, but past runs stay on Temporal Cloud, so you start new runs on your own server."
  - q: "Can workers outside my Cloudgate project connect to this Temporal?"
    a: "Not in this setup. The server's connection has no login by default, so this template doesn't open it to the internet; run workers in the same Cloudgate project, or set up extra security such as mutual TLS first."
cost: "Yes, the software is free. Temporal's server and Web UI are open source under the MIT licence, with no server features locked behind a paid plan when you host them yourself, and you pay only for your server. Temporal Cloud's fees pay for hosting, scaling and support, which become your job when you self-host."
---

Temporal Cloud is the hosted Temporal service from Temporal Technologies, the company behind the open-source Temporal project. It runs the Temporal server for you, with its database, scaling and upgrades handled, plus extras such as SAML single sign-on and paid support. When we checked its pricing page in December 2026, the pay-as-you-go plan started at $0 a month plus $50 per million actions for the first 5 million, and the Business plan from $500 a month.

Teams look for an alternative to Temporal Cloud when the bill grows with the number of actions their workflows take, or when workflow inputs and results must stay on their own servers. Because Temporal is open source, the same server runs on your own machine with no charge per action, and your workflow code does not change. In exchange you run the PostgreSQL database, upgrades and backups yourself, with community support only.
