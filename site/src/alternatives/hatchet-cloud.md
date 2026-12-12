---
apps:
  hatchet:
    fit: "The same open-source Hatchet engine and dashboard that Hatchet Cloud runs, so your workflow and worker code works on either and only the connection settings change. Self-hosted, you run the PostgreSQL database, upgrades and backups, with community support. Hatchet Cloud's autoscaling, multi-region deployments, single sign-on and audit logs are not included, and this is Hatchet's one-container setup, which it suggests for smaller workloads; workers run on the same Cloudgate server."
    import: no
moving: |
  Your code moves as it is, because the SDKs and engine are the same. Sign in to your own Hatchet with your admin email and the generated password, create an API token in Settings, API Tokens, and give that token to your workers and apps in place of the Hatchet Cloud one; run the workers on the same Cloudgate server as Hatchet. Run history, schedules and tenants don't carry over, so recreate cron jobs and invite your team again, and let runs in progress finish on Hatchet Cloud before you switch it off.
faq:
  - q: "Is self-hosted Hatchet the same software as Hatchet Cloud?"
    a: "Yes. It is the same MIT-licensed Hatchet engine and dashboard. Hatchet Cloud adds hosting with autoscaling and multi-region deployments, and its Custom plan adds single sign-on, audit logs and support."
  - q: "Can I move from Hatchet Cloud to my own server?"
    a: "Your code, yes; your history, no. Workers only need a new API token from your own Hatchet, but past runs stay on Hatchet Cloud, so you start new runs on your own server."
  - q: "Does self-hosted Hatchet have single sign-on?"
    a: "No. Self-hosted Hatchet has email and password sign-in, with optional Google or GitHub sign-in, and users with roles in each tenant; SAML single sign-on and audit logs are Hatchet Cloud features."
cost: "Yes, the software is free. Hatchet is open source under the MIT licence and you pay only for your server. Hatchet Cloud's fees pay for hosting, scaling and support, which become your job when you self-host."
developer: "Yes. Cloudgate installs Hatchet and gives its dashboard a secure web address, but Hatchet runs your own code: a developer points your workers at the new server and runs them."
---

Hatchet Cloud is the hosted Hatchet service from Hatchet Technologies, the company behind the open-source Hatchet project. It runs the engine for you with autoscaling and pay-as-you-go plans that include a monthly free allowance of runs and events, and its Custom plan adds single sign-on, roles, audit logs and HIPAA support.

Teams look for an alternative when usage charges grow with the number of runs and events, or when inputs and results must stay on their own servers. Because Hatchet is open source, the same engine runs on your own server with no charge per run, and your workflow code does not change. In exchange you run the database, upgrades and backups yourself, with community support.
