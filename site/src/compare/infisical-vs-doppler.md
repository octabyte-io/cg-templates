---
app: infisical
vs: doppler
vsUrl: https://www.doppler.com
title: "Infisical vs Doppler: price, hosting, features"
description: "Infisical vs Doppler: Infisical is an open-core secrets manager you can self-host with no per-user fee; Doppler is hosted and priced per user. Compare both."
lede: "Infisical or Doppler comes down to where your secrets live and how you pay: Infisical is an open-core secrets manager whose MIT-licensed core is free to self-host with no per-user fee, while Doppler is a hosted service that is free for 3 users and then charged per user. Infisical suits development teams that want secrets on their own server. Doppler suits teams that want a managed service, and its paid plans include rotation and single sign-on."
checked: 2026-12
glance:
  - label: Price
    app: "Core free to self-host; paid licence for versioning, rotation, SSO and audit logs"
    vs: "Developer free for 3 users, then $8 per extra user a month; Team $21 per user a month; Enterprise by quote"
  - label: Hosting
    app: "On your own server, or Infisical Cloud"
    vs: "Doppler's cloud; on-premises only on the Enterprise plan"
  - label: Source code
    app: "Open core: MIT core, with enterprise features under Infisical's own licence"
    vs: "Proprietary"
  - label: Projects and environments
    app: "Projects with environments such as development, staging and production, and folders"
    vs: "Developer: 10 projects and 4 environments; Team: 250 projects and 15 environments"
  - label: Getting secrets to apps
    app: "CLI, API, SDKs for six languages, Kubernetes Operator and syncs to GitHub, Vercel, AWS and more"
    vs: "CLI, API and integrations with cloud platforms and build tools"
  - label: Rotation and access control
    app: "Secret rotation, dynamic secrets, SAML SSO and approvals need a paid licence"
    vs: "Rotation, SAML SSO and change requests from the Team plan"
  - label: Activity logs
    app: "Audit log retention needs a paid licence"
    vs: "3 days on Developer, 90 days on Team"
  - label: Import from Doppler
    app: "Built-in Doppler migration, one config at a time"
    vs: "Not needed"
chooseApp:
  - "You want your secrets encrypted on your own server, not in a hosted service."
  - "You want no per-user fee for the self-hosted core as your team grows."
  - "You want secret syncs, a Kubernetes Operator, secret sharing links and secret scanning in one tool."
  - "You want to read the code: Infisical's core is MIT-licensed."
chooseVs:
  - "You want a managed service with nothing to run, update or back up."
  - "You need secret rotation, single sign-on and change requests, which Doppler includes on its Team plan and Infisical keeps for a paid licence."
  - "Your team is 3 people or fewer, so Doppler's free Developer plan covers you."
  - "You don't want to look after an encryption key: losing Infisical's key means the stored secrets can't be read."
moving: "Sign up first on your new Infisical, since the first account becomes the server administrator, then turn off open sign-up or limit it to your company's email domain. Create a project with the environments you use, then run Infisical's Doppler migration, which copies the secrets of one Doppler config, root or branch, into the Infisical environment and folder you choose; repeat it for each config. Add your email settings so invitations can be sent, invite your team, and give each app or pipeline its own access: replace `doppler run` with `infisical run` in start scripts, or switch each integration to Infisical's. Access rules, service tokens, integrations and activity history do not carry over. Move one app at a time and keep Doppler until every app reads its secrets from Infisical."
faq:
  - q: Is Infisical better than Doppler?
    a: "Infisical is better than Doppler for teams that want their secrets on their own server with no per-user fee for the self-hosted core. Doppler is better for teams that want a managed service, and for those that need rotation, single sign-on and change requests without buying an enterprise licence."
  - q: Is Infisical free?
    a: "Infisical's core is MIT-licensed and free to self-host, including projects, environments, the CLI, syncs and secret sharing. Secret versioning, rotation, dynamic secrets, SAML single sign-on, approvals and audit logs need a paid licence, while Doppler is free only for up to 3 users. To run Infisical you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Is Infisical open source?
    a: "Partly. Infisical is open core: everything outside its enterprise folders is under the MIT licence, and the enterprise features are under Infisical's own licence and need a paid key. Doppler is proprietary."
  - q: How much does Doppler cost compared with Infisical?
    a: "As of December 2026, Doppler's Developer plan is free for 3 users with each extra user $8 a month, its Team plan costs $21 per user a month, and Enterprise is priced on request. Self-hosted Infisical's core has no licence fee; Infisical Cloud's Pro plan costs $20 per identity a month billed yearly."
  - q: Can I import my Doppler secrets into Infisical?
    a: "Yes. Infisical has a built-in Doppler migration that copies the secrets of one Doppler config at a time into the Infisical environment and folder you choose. Access rules, service tokens and integrations are set up again in Infisical."
  - q: Can I self-host Doppler instead of Infisical?
    a: "Only on Doppler's Enterprise plan, which offers Doppler on-premises at a price set by its sales team. Infisical's core can be self-hosted for free."
sources:
  - title: Doppler pricing
    url: https://www.doppler.com/pricing
  - title: Doppler documentation
    url: https://docs.doppler.com/
  - title: Infisical pricing
    url: https://infisical.com/pricing
  - title: Infisical enterprise features when self-hosting
    url: https://infisical.com/docs/self-hosting/ee
  - title: Infisical with Docker Compose
    url: https://infisical.com/docs/self-hosting/deployment-options/docker-compose
  - title: Infisical Doppler migration
    url: https://infisical.com/docs/documentation/platform/external-migrations/doppler
  - title: Infisical README (v0.167.23)
    url: https://github.com/Infisical/infisical/blob/v0.167.23/README.md
  - title: Infisical licence (v0.167.23)
    url: https://github.com/Infisical/infisical/blob/v0.167.23/LICENSE
---

### Infisical and Doppler pricing

As of December 2026, Doppler's pricing page lists three plans:

- **Developer**: free for 3 users, then $8 per extra user a month, with 10 projects, 4 environments and 3 days of activity logs.
- **Team**: $21 per user a month, with 250 projects, 15 environments, 90 days of activity logs, secret rotation, SAML single sign-on and change requests.
- **Enterprise**: priced on request, with Doppler on-premises, custom log retention and change request policies.

Infisical's pricing page says its core platform is MIT-licensed and free to self-host. Your cost is the server: Infisical asks for at least 2 CPU cores and 4 GB of memory. Secret versioning and point-in-time recovery, secret rotation, dynamic secrets, SAML single sign-on, approval workflows and audit log retention need a paid licence key. Infisical Cloud's Pro plan costs $20 per identity a month billed yearly, or $23 monthly.

### Licence and hosting

Doppler is proprietary and runs in Doppler's cloud; running it on your own servers is part of the Enterprise plan.

Infisical is open core, not fully open source. The code outside its enterprise folders is under the MIT licence; the enterprise features are under Infisical's own licence and switch on with a paid key. Self-hosted, your secrets stay encrypted on your server. You look after the server and its backups, and you must keep Infisical's encryption key safe, because without it the stored secrets can't be read.

### Projects, environments and delivery

Both tools keep secrets per project and environment, such as development, staging and production, and deliver them to apps without passing `.env` files around. Doppler's CLI injects secrets with `doppler run`; Infisical's does the same with `infisical run`.

Infisical also has SDKs for Node, Python, Go, Ruby, Java and .NET, a Kubernetes Operator and an agent, and syncs secrets to GitHub, Vercel, AWS and other platforms. Doppler offers integrations with cloud platforms and build tools, with config syncs limited by plan.

### What Infisical adds beyond secrets

Infisical includes secret sharing through links that expire after a set time or number of views, scanning of Git repositories for leaked secrets with a pre-commit hook, and certificate management with an internal certificate authority.

### Access control and audit

On Doppler, SAML single sign-on, secret rotation and change requests come with the Team plan, and activity logs are kept for 3 days on Developer and 90 days on Team. On Infisical, the matching features, such as single sign-on, rotation, approval workflows, role-based access control and audit log retention, need a paid licence even when you self-host.
