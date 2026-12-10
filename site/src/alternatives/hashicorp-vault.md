---
apps:
  infisical:
    fit: "Covers Vault's most common job, storing application secrets and delivering them to apps, build pipelines and Kubernetes, from a web dashboard where developers manage secrets per project and environment without writing Vault policies. It can import your Vault key-value secrets, policies and some configuration. Vault does more as a security platform, with encryption as a service and many secrets engines, and its free edition includes dynamic secrets and rotation, which need a paid Infisical licence."
    import: partly
moving: |
  Sign up first on your new Infisical, since the first account becomes the server administrator, then turn off open sign-up or limit it to your company's email domain. Use Infisical's Vault migration, which connects to your Vault and imports its key-value secrets, and can also bring across policies, Kubernetes authentication settings and dynamic secret configurations; it can run once for the whole organisation or per project. Check each project and environment after the import. Then move apps one at a time: give each its own machine identity, fetch secrets with the Infisical CLI, SDKs, Agent or Kubernetes Operator instead of Vault's, and keep Vault running until nothing reads from it. Keep Infisical's encryption key safe, because without it the stored secrets cannot be read.
faq:
  - q: "Is HashiCorp Vault open source?"
    a: "No, not any more. Vault 1.15 and later are source-available under the Business Source License, which allows most production use but not offering Vault to others as a competing product. Earlier versions were under the open-source Mozilla Public License, and OpenBao is a community fork that keeps that licence. Infisical is open core: its core is under the MIT licence, and its enterprise features need a paid licence."
  - q: "Can Infisical import my secrets from Vault?"
    a: "Yes. Infisical's Vault migration imports key-value secrets and can also bring across policies, Kubernetes authentication settings and dynamic secret configurations. Apps then need to fetch their secrets from Infisical instead of Vault."
  - q: "Does Infisical do everything Vault does?"
    a: "No. Infisical focuses on application secrets and delivering them to apps, built around a web dashboard for developers. Vault's free edition includes dynamic secrets and rotation, which are paid in Infisical, and Vault has secrets engines and encryption features that Infisical does not match one for one. Check the features you use before moving."
  - q: "Does Infisical need unsealing like Vault?"
    a: "No. Infisical encrypts secrets with an encryption key set when it is installed, and starts without a manual unseal step. Keep that key safe and backed up, because Infisical cannot read its secrets without it."
---

HashiCorp Vault is a tool for storing and controlling access to secrets such as passwords, API keys and certificates. Apps and people sign in through one of its many authentication methods, policies decide who can read what, and secrets engines store static secrets or create short-lived credentials on demand. It has a free self-managed edition, a paid Enterprise edition and a hosted service, HCP Vault Dedicated. HashiCorp, now part of IBM, moved Vault from an open-source licence to the source-available Business Source License with version 1.15.

Teams look for a Vault alternative when running Vault takes more specialist work than they have time for, from writing policies to unsealing each server after a restart, when developers want a simpler dashboard for everyday secrets, or when they prefer an open-source licence for the core of their tool. Self-hosted Infisical keeps app secrets per project and environment, delivers them through a CLI, SDKs and a Kubernetes Operator, and imports your Vault secrets. Teams that rely on Vault's dynamic secrets, rotation or encryption features should check what Infisical's free edition includes before switching.
