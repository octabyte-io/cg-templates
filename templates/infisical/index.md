---
tagline: One safe place for your team's API keys, passwords and app settings.
category: security
alternativeTo: [doppler, hashicorp-vault]
ease: some-setup
easeNote: The first person to sign up becomes the admin; then you create a project, add your secrets and connect your apps with the CLI or an integration.
license: MIT AND Infisical-EE
goodFor: Development teams that want to stop passing .env files around
features:
  - title: Keep every secret in one place
    text: Store API keys, database passwords and settings per project, for development, staging and production side by side.
  - title: Give apps their secrets automatically
    text: Apps and build pipelines fetch secrets through the Infisical CLI, API or SDKs for Node, Python, Go, Java, Ruby and .NET.
  - title: Sync to the tools you deploy with
    text: Push secrets to GitHub, Vercel, AWS and other platforms, so they stay the same everywhere.
  - title: Share a secret once, safely
    text: Send a password through a link that expires after a set time or number of views.
  - title: Catch leaked secrets
    text: Scan your Git repositories, and block commits that add a secret, with the CLI's pre-commit hook.
  - title: Run on Kubernetes
    text: The Kubernetes Operator delivers secrets to your workloads and reloads them when they change.
switching:
  gain:
    - Secrets stay encrypted on your own server
    - No per-user fee for the free self-hosted edition
    - Imports your secrets from Doppler or HashiCorp Vault
  different:
    - Secret versioning, rotation, dynamic secrets, single sign-on and audit logs are paid features
    - You run the server and must keep its encryption key safe
    - It needs a bigger server than most apps, with 4 GB of memory at least
faq:
  - q: Is Infisical free?
    a: "Yes. Infisical is open core: its core is free to self-host under the open-source MIT licence. Code in its enterprise folders is under a separate commercial licence, and features such as secret versioning, secret rotation, dynamic secrets, SAML single sign-on, approval workflows and audit logs need a paid licence key."
  - q: Is Infisical a good alternative to Doppler?
    a: Yes, Infisical does the same main job as Doppler, secrets per project and environment that your apps fetch or sync, and it can import your Doppler secrets. Self-hosted, your secrets stay on your own server; some team features need a paid licence.
  - q: Is Infisical a good alternative to HashiCorp Vault?
    a: Yes, for teams that mainly need to store application secrets and deliver them to apps. Infisical is built around a web dashboard for developers and can migrate your secrets from Vault. Check that the Vault features you rely on are in Infisical's free edition, because dynamic secrets and secret rotation need a paid licence.
  - q: How do I sign in to self-hosted Infisical the first time?
    a: There is no default password. The first person to sign up on your Infisical becomes the server administrator, so do this straight after setup. Then, in the Server Console, you can turn off open sign-up or limit it to your company's email domain.
  - q: Can I import my secrets from Doppler or Vault?
    a: Yes, Infisical has built-in migrations from HashiCorp Vault and from Doppler.
  - q: What server size do I need for Infisical?
    a: Infisical's own guide asks for at least 2 CPU cores, 4 GB of memory and 20 GB of disk for Infisical and its databases, and recommends 4 cores and 8 GB.
  - q: How do I back up self-hosted Infisical?
    a: "Back up the PostgreSQL volume (infisical-db-data), which holds your encrypted secrets, together with the Redis volume (infisical-redis-data), and keep a copy of the ENCRYPTION_KEY, AUTH_SECRET and POSTGRES_PASSWORD variables somewhere safe. Without the ENCRYPTION_KEY, a backup of the database cannot be read. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/secrets-overview.webp
    alt: "The Infisical project overview in dark mode, listing folders such as auth-service and payments-api and secrets such as AWS_ACCESS_KEY_ID, DATABASE_URL, JWT_SIGNING_KEY and OPENAI_API_KEY, with ticks showing which of the Development, Staging, Preview, Prod - US and Prod - EU environments each one is set in, an Add Secret button and a sidebar with Secrets, Integrations, Access Control and Settings"
    caption: "Every secret and the environments it is set in, on one screen."
    credit: { text: "Infisical · MIT", url: "https://github.com/Infisical/infisical/blob/v0.167.23/img/infisical_github_repo4.png" }
---

Self-hosted Infisical is an open-core secrets manager, an alternative to Doppler and HashiCorp Vault that keeps your team's API keys, database passwords and app settings encrypted on your own server. Instead of passing .env files around in chat, you keep each project's secrets in one dashboard, for development, staging and production side by side.

Your apps and build pipelines fetch their secrets through the Infisical CLI, API or SDKs, or Infisical syncs them to GitHub, Vercel, AWS and other platforms. A small software agency, for example, could keep every client project's keys in Infisical, give each developer access to only the projects they work on, and stop sending passwords by email.

Infisical can share a single secret through a link that expires, scan your code for leaked keys, and import secrets from Doppler or HashiCorp Vault. Its core is free under the MIT licence; versioning, rotation, single sign-on and audit logs need a paid licence.

Cloudgate installs Infisical on a server Cloudgate provides or one you connect, with the PostgreSQL and Redis databases it needs, and gives it a secure web address. The first person to sign up becomes the admin, so sign up straight away.
