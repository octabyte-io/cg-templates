---
apps:
  certmate:
    fit: "Issues, renews and deploys TLS certificates from the authority you choose for each one, including Sectigo with your own Sectigo account, as well as Let's Encrypt, ZeroSSL, Google Trust Services, DigiCert, SSL.com or its own private CA. It keeps one inventory of every certificate, finds ones you did not issue, and alerts you before any expire. It runs as one instance and has no vendor support unless you pay its maker separately."
    import: partly
moving: |
  CertMate cannot import from Sectigo Certificate Manager, but you can keep Sectigo as your certificate authority: add your Sectigo account details under Settings, CA, and choose Sectigo when you create a certificate. Create the admin account first with the API token from the Variables page, add your DNS provider, and turn on discovery so CertMate adopts the certificates already served on your hosts. Then add deploy hooks for each server and pick how you want expiry alerts.
faq:
  - q: "Can CertMate still issue Sectigo certificates?"
    a: "Yes. CertMate can issue from Sectigo using your own Sectigo account, and from Let's Encrypt, ZeroSSL, Google Trust Services, DigiCert, SSL.com or its own private CA, so you can mix free and paid certificates in one inventory."
  - q: "Does CertMate do wildcard certificates?"
    a: "Yes, through DNS checks with a supported DNS provider such as Cloudflare, AWS Route 53, Azure DNS, Google Cloud DNS, Hetzner or OVH. The HTTP check cannot issue wildcards."
---

Sectigo Certificate Manager is commercial certificate lifecycle management software from Sectigo, a certificate authority. It finds, issues and renews certificates and is tied to Sectigo as the issuer. Sectigo publishes no prices for it.

People look for a Sectigo Certificate Manager alternative when they want automatic renewal across many domains without a commercial licence, or the freedom to use free certificates from Let's Encrypt alongside paid ones. CertMate, free under the MIT licence, issues from the authority you choose, renews and deploys certificates, finds existing ones and alerts you before they expire. It is one self-hosted app without vendor support.
