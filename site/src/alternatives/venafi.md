---
apps:
  certmate:
    fit: "Covers the day-to-day certificate work: issuing from Let's Encrypt, ZeroSSL, Google Trust Services, DigiCert, Sectigo or its own private CA, wildcards through DNS checks with 29 DNS providers, automatic renewal, deploy hooks that put renewed certificates where they are served, and an inventory that also finds certificates you did not issue. It adds roles, OIDC single sign-on and a signed audit log. It runs as one instance, without Venafi's enterprise policy engine, broad integration catalogue or vendor support."
    import: partly
moving: |
  CertMate cannot import from Venafi, but its discovery can find the certificates you already serve. Create the admin account with the API token Cloudgate shows on the Variables page, connect your DNS provider under Settings, then turn on discovery to probe your hosts and Certificate Transparency logs and adopt the certificates it finds into the inventory. Create new certificates in CertMate as each one comes up for renewal, add deploy hooks so renewed certificates reach your servers, and set up email, Slack or another channel for expiry alerts. Keep your backup passphrase and API token safe, because backups cannot be restored without them.
faq:
  - q: "Is CertMate the same as Venafi?"
    a: "No. Venafi, later CyberArk Certificate Manager and now sold by Palo Alto Networks, is an enterprise machine-identity platform with policy controls and vendor support. CertMate is a free, open-source app that issues, renews, deploys and tracks TLS certificates on one server, suited to teams that manage many domains themselves."
  - q: "Can CertMate find certificates it did not issue?"
    a: "Yes. Its opt-in discovery probes your hosts and searches Certificate Transparency logs, lists the certificates it finds with their expiry dates, and can adopt them into its inventory."
  - q: "Is CertMate ready for 47-day certificates?"
    a: "Yes. It renews 30 days before expiry by default, or at a share of the lifetime for short certificates, and supports Let's Encrypt's short-lived profiles and ACME Renewal Information (ARI)."
---

Venafi, later CyberArk Certificate Manager and now sold by Palo Alto Networks, is enterprise software for managing machine identities: it finds, issues, renews and governs TLS certificates across an organisation, with policy controls and many integrations. It is sold by quote, with no public prices.

People look for an open-source Venafi alternative when they need certificates renewed automatically across many domains and servers but not an enterprise platform. CertMate issues certificates from Let's Encrypt and other authorities, wildcards included, renews and deploys them, finds the certificates you already serve and alerts you before any expire, free under the MIT licence. It runs as a single instance and has no vendor support unless you pay its maker separately.
