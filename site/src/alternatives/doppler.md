---
apps:
  infisical:
    fit: "Works much like Doppler: secrets grouped by project and environment, such as development, staging and production, which apps and build pipelines fetch through a CLI that injects them when your app starts, an API or SDKs, and sync to GitHub, Vercel, AWS and other platforms. It can import your Doppler projects and their configs. Self-hosted, your secrets stay on your server with no per-user fee, but secret versioning, rotation, single sign-on, approval workflows and audit logs need a paid licence, and it needs a server with at least 4 GB of memory."
    import: yes
moving: |
  Sign up first on your new Infisical, since the first account becomes the server administrator, then turn off open sign-up or limit it to your company's email domain. Use Infisical's Doppler migration, which connects to your Doppler account and brings across the secrets in your projects and configs, including branch environments. Check each project's environments after the import, add your email (SMTP) settings so invitations can be sent, invite your team, and give each app or pipeline its own access: replace `doppler run` with `infisical run` in start scripts, or switch each integration to Infisical's. Move one app at a time and keep Doppler until every app reads its secrets from Infisical. Keep Infisical's encryption key safe, because without it the stored secrets cannot be read.
faq:
  - q: "Can Infisical import my secrets from Doppler?"
    a: "Yes. Infisical has a built-in Doppler migration that copies the secrets in your Doppler projects and configs, including branch environments. Access rules, integrations and service tokens are set up again in Infisical."
  - q: "Does Infisical have a CLI like Doppler's?"
    a: "Yes. The Infisical CLI injects your secrets as environment variables when your app starts, as `doppler run` does, and it also has an API, SDKs for Node, Python, Go, Java, Ruby and .NET, and a Kubernetes Operator."
  - q: "Which Doppler features need a paid Infisical licence?"
    a: "Secret versioning, secret rotation, dynamic secrets, SAML single sign-on, approval workflows and audit logs. Projects, environments, the CLI, integrations and secret sharing are free to self-host. Doppler also keeps rotation, single sign-on and change requests for its paid plans."
---

Doppler is a hosted secrets manager: teams keep API keys, passwords and settings in projects and environments, and apps fetch them with the Doppler CLI or receive them through integrations with cloud platforms and build tools. When we checked its pricing page in December 2026, the free Developer plan covered 3 users, with each extra user $8 a month and limits such as 10 projects and 3 days of activity logs, and the Team plan cost $21 per user each month. Running Doppler on your own servers is part of its Enterprise plan, priced on request.

Teams look for a Doppler alternative when the per-user price grows with the team, or when their secrets should stay on a server they control rather than in a hosted service. Self-hosted Infisical does the same main job, secrets per project and environment delivered to apps and pipelines, with no per-user fee, and can copy in your Doppler secrets one config at a time. Some team features, such as secret rotation, single sign-on and audit logs, need a paid Infisical licence.
