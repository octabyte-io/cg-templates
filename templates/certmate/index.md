---
tagline: Self-hosted SSL certificates that issue, renew and deploy themselves.
category: security
alternativeTo: [venafi, keyfactor, sectigo-certificate-manager]
ease: some-setup
easeNote: You create the admin account with the API token from the Variables page, then connect your DNS provider in Settings before creating your first certificate.
license: MIT
goodFor: IT teams and agencies that renew certificates for many domains and servers
features:
  - title: Get free certificates, wildcards included
    text: Issue certificates from Let's Encrypt, ZeroSSL or Google Trust Services, or from DigiCert, Sectigo or SSL.com with your own account, including wildcard and multi-name certificates.
  - title: Prove you own the domain through your DNS
    text: Connect one of 29 DNS providers, such as Cloudflare, AWS Route 53, Azure, Google Cloud, DigitalOcean, Hetzner or OVH, and CertMate answers the domain check for you.
  - title: Renew before anything expires
    text: A daily check renews each certificate well before it expires, by default 30 days ahead, and it is ready for the shorter certificate lifetimes coming from 2027.
  - title: Put renewed certificates where they are used
    text: Deploy hooks and webhooks copy a renewed certificate to the server that serves it, and a probe checks that the new one is really live.
  - title: Find the certificates you forgot about
    text: Optional discovery scans your hosts and public certificate logs, so certificates you did not issue land in the same list with their expiry dates.
  - title: Hear about problems where you already look
    text: Alerts go to email, Slack, Discord, Google Chat, Telegram, ntfy, Gotify or a webhook, with a weekly summary by email.
  - title: Control who can do what
    text: Three roles, API keys limited to certain domains, single sign-on through OpenID Connect and a tamper-evident audit log.
  - title: Automate it from scripts
    text: A REST API, a command-line tool and a server for AI assistants do everything the web screens do.
switching:
  gain:
    - No licence fee and no price per certificate, under the open-source MIT licence
    - Certificates, keys and the inventory stay on your own server
    - Works with the free certificate authorities as well as DigiCert and Sectigo
  different:
    - It runs as one server, with no clustering, and has no vendor support unless you buy it separately
    - There is no tool to import from Venafi, Keyfactor or Sectigo; discovery finds the certificates already in use instead
    - Fewer ready-made integrations than an enterprise platform; deploying to other systems uses hooks and webhooks you set up
    - Automatic DNS checks need API access to a supported DNS provider
faq:
  - q: Is CertMate free?
    a: Yes. CertMate is free and open source under the MIT licence, with no paid features in the app itself. Let's Encrypt, ZeroSSL and Google Trust Services certificates are free too; DigiCert, Sectigo and SSL.com certificates need an account with them.
  - q: Is CertMate a good alternative to Venafi or Keyfactor?
    a: Yes, for teams that need certificates issued, renewed, deployed and tracked in one list without an enterprise licence. CertMate covers that core job on a single server you run, with roles, single sign-on and an audit log. Venafi (now sold by Palo Alto Networks) and Keyfactor Command offer more integrations, policy controls and vendor support for large organisations.
  - q: How do I sign in to self-hosted CertMate the first time?
    a: There is no default password. The first page asks you to create the administrator account and to enter the API_BEARER_TOKEN once, to prove the server is yours. In Cloudgate you find that token on the stack's Variables tab ([user guide](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)).
  - q: Can CertMate create wildcard certificates?
    a: Yes. CertMate gets wildcard certificates such as *.example.com through the DNS check, using API access to your DNS provider, for example Cloudflare, AWS Route 53, DigitalOcean or Hetzner. The simpler web-based check works without DNS access but cannot issue wildcards.
  - q: Can CertMate find certificates I already have?
    a: Yes. Its optional discovery checks the certificates your servers are serving and watches public Certificate Transparency logs for your domains, then lists them with their issuer and expiry date. You can adopt a discovered certificate so CertMate looks after it from then on.
  - q: What server size do I need for CertMate?
    a: A small server is enough to start; the project's own setup limits CertMate to 512 MB of memory. Its guide for running dozens of certificates in production suggests allowing up to about 1.5 GB, because issuing a certificate briefly uses more memory.
  - q: How do I back up self-hosted CertMate?
    a: "Back up the certmate-certificates and certmate-data volumes, which hold your certificates, keys and settings, along with certmate-backups, and keep a copy of the API_BEARER_TOKEN, SECRET_KEY and CERTMATE_BACKUP_PASSPHRASE variables. Without the passphrase, CertMate's own encrypted backups cannot be restored. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule ([how backups work](/guides/backup-and-restore/), [Cloudgate user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack))."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The CertMate certificates dashboard, with Server Certificates and Client Certificates tabs, a Create New Certificate button, summary cards for Total 2, Valid 0, Expired 2 and Deployed 0, and a Your Certificates table listing two test domains marked Expired, with their expiry dates, the Cloudflare DNS provider, deployment status and buttons to renew, download and delete"
    caption: "Every certificate, its status, expiry date and DNS provider on one screen."
    credit: { text: "CertMate · MIT", url: "https://github.com/fabriziosalmi/certmate/blob/v2.64.1/screenshot_1.png" }
  - src: screenshots/create-certificate.webp
    alt: "The CertMate Create New Certificate form, filled in with the domain demo.example.com and the extra name www.demo.example.com, with drop-downs for the certificate authority, challenge type and DNS provider, badges for Let's Encrypt, DigiCert and Private CA, and a Create Certificate button"
    caption: "A new certificate needs a domain name; the rest can come from your settings."
    credit: { text: "CertMate · MIT", url: "https://github.com/fabriziosalmi/certmate/blob/v2.64.1/docs/walkthrough-03-create-form-filled.png" }
  - src: screenshots/dns-providers.webp
    alt: "CertMate Settings on the DNS tab, with tabs for CA, General, Storage, Notifications, Deploy, Users, API Keys and Backup, a choice between the DNS-01 and HTTP-01 checks, and tiles for DNS providers including Cloudflare marked Configured with one account, Route53, DigitalOcean, Azure DNS, Google DNS, PowerDNS, Vultr, Hetzner, Gandi, OVH and Porkbun"
    caption: "Connect the DNS provider that holds your domains, with several accounts if you need them."
    credit: { text: "CertMate · MIT", url: "https://github.com/fabriziosalmi/certmate/blob/v2.64.1/docs/walkthrough-04-settings-dns.png" }
---

Self-hosted CertMate is a free, open-source SSL certificate manager, an alternative to Venafi and Keyfactor that issues, renews and deploys your website certificates from your own server. Instead of renewing certificates by hand or with scripts nobody watches, you see every certificate, where it is used and when it expires in one dashboard, and CertMate renews each one well before the date.

A web agency looking after forty client sites, for example, could connect its Cloudflare account once, create a wildcard certificate for each client domain, and get a Slack message if a renewal ever fails, rather than hearing about it from a client whose site shows a security warning.

CertMate gets free certificates from Let's Encrypt, ZeroSSL or Google Trust Services, or paid ones from DigiCert, Sectigo or SSL.com with your own account. It works with 29 DNS providers, copies renewed certificates to the servers that use them, can find certificates you did not issue, and can keep a copy in HashiCorp Vault, AWS, Azure or a self-hosted [Infisical](/templates/infisical/). It is ready for the shorter certificate lifetimes coming in 2027 and 2029.

Cloudgate installs CertMate on a server Cloudgate provides or one you connect and gives it a secure web address. Create the admin account straight after setup.
