---
apps:
  certmate:
    fit: "Does the core of certificate lifecycle management for one team: issue from Let's Encrypt, ZeroSSL, Google Trust Services, DigiCert, Sectigo, SSL.com or its own private CA, renew automatically, deploy with hooks and webhooks, check that each certificate is served, and keep an inventory that includes certificates found by discovery. It also issues client certificates from its own CA, with OCSP and CRL. It runs as one instance and has no enterprise policy engine or vendor support like Keyfactor Command."
    import: partly
moving: |
  There is no importer for Keyfactor Command. Create CertMate's admin account with the API token from the Variables page, add your DNS provider under Settings, and turn on discovery so CertMate finds the certificates already served on your hosts or listed in Certificate Transparency logs and adopts them. Issue new certificates in CertMate as old ones come due, add deploy hooks for the servers that use them, and send expiry alerts to email, Slack, Telegram, ntfy or a webhook. Store copies in Azure Key Vault, AWS Secrets Manager, HashiCorp Vault, Infisical or S3 if your other systems read them from there.
faq:
  - q: "Can CertMate run a private certificate authority?"
    a: "Yes. CertMate has its own private CA for internal names, issues client certificates for mTLS and VPNs with OCSP and CRL, and runs a built-in ACME server so internal machines can request certificates automatically."
  - q: "Can I automate CertMate?"
    a: "Yes. Everything is available through its REST API, a command-line tool (certmate-cli) and an MCP server for AI assistants, and API keys can be limited to certain domains."
---

Keyfactor Command is commercial certificate lifecycle management software for finding, issuing and renewing the certificates used across an organisation. Keyfactor publishes no prices.

People look for an open-source Keyfactor alternative when they want certificates for many domains and servers issued and renewed automatically without a commercial licence. CertMate issues from Let's Encrypt and other authorities, renews and deploys certificates, finds existing ones and warns before any expire, free under the MIT licence. It is a single-instance app without vendor support, suited to IT teams and agencies rather than a whole enterprise's machine identities.
