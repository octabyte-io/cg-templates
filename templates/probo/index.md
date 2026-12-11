---
tagline: Open-source compliance for SOC 2, ISO 27001, HIPAA and GDPR.
category: security
alternativeTo: [vanta, drata, secureframe]
ease: some-setup
easeNote: You need an OpenAI API key and an email account for sending, because Probo emails you a link to confirm your address before your first sign-in; then you create your organization and import a framework such as SOC 2.
license: MIT
goodFor: Startups getting ready for a SOC 2 or ISO 27001 audit, run by their own team
features:
  - title: Start from a ready-made framework
    text: Import SOC 2, ISO 27001, ISO 27701, ISO 42001, GDPR, HIPAA, NIS2, DORA, PCI DSS and others, or build your own.
  - title: Track controls and evidence
    text: Link each requirement to your own controls, policies and evidence files, and record which controls apply in a Statement of Applicability.
  - title: Keep a risk register
    text: List your risks, score them, choose how to treat each one and link it to the controls that reduce it.
  - title: Review your vendors
    text: Keep every supplier, contract, data processing agreement and assessment in one list, and publish your subprocessor list.
  - title: Get policies approved and signed
    text: Version your policies, route them to several approvers and have staff e-sign them in their own employee portal.
  - title: Show customers a trust center
    text: Publish a compliance portal with your certifications and reports, and ask visitors to sign your NDA before they open private documents.
  - title: Work with your auditor
    text: Plan audits, give your own auditor a login with an auditor role and track every finding to its fix.
  - title: Run privacy and access checks
    text: Keep processing records, impact assessments and data subject requests, and run access review campaigns.
switching:
  gain:
    - No licence fee and no limit on users
    - Your policies, evidence and vendor data stay on your own server
    - The same records reachable by API, command line and your own AI assistant
    - Code you can read and change, under the MIT licence
  different:
    - Each integration, such as AWS, GitHub, Slack or Okta, needs an app you set up yourself
    - The automatic vendor risk scoring is only in Probo's paid cloud
    - No tool to bring your records over from Vanta or Drata
    - You run updates and backups yourself, and the AI features need your own OpenAI key
faq:
  - q: Is Probo free?
    a: Yes, the self-hosted Probo is free and open source under the MIT licence, with no limit on users. You pay for your server and for the OpenAI usage its AI features run on. Probo Inc also sells a hosted cloud and a service where its compliance officers run your program.
  - q: Is Probo a good alternative to Vanta or Drata?
    a: Yes, if your own team will run the compliance work. Probo covers the same core as Vanta and Drata, with frameworks, controls, policies, risks, vendors, audits and a trust center. Their ready-made integrations take less setup, and Probo's automatic vendor risk scoring is only in its paid cloud.
  - q: Does Probo give me a SOC 2 report or an ISO 27001 certificate?
    a: No, an independent auditor issues the SOC 2 report or ISO 27001 certificate. Probo keeps your controls, policies and evidence ready for the audit, lets you give your auditor a login with an auditor role, and tracks their findings.
  - q: How do I sign in to Probo the first time?
    a: Open your Probo address, choose Create account and sign up with your name, email and password. Probo emails you a link to confirm your address, so set up email sending first. Then create your organization, and close sign-ups on the Variables page once your team has joined.
  - q: Can I move my data from Vanta or Drata into Probo?
    a: No, the self-hosted Probo has no import from Vanta or Drata. Probo's paid Done for you plan includes a migration. On your own, you import a framework in Probo and add your policies, vendors and evidence again.
  - q: Why does Probo need an OpenAI API key?
    a: Probo will not start without an AI provider, because its built-in agents use it, for example to describe the evidence you upload. You create the key in your OpenAI account and OpenAI bills that usage. Policy drafting and other AI work can also run from your own AI assistant through Probo's MCP server.
  - q: How do I back up self-hosted Probo?
    a: "Back up Probo's database volume (probo-db-data), its file storage volume (probo-s3-data), which holds your evidence and documents, and its keys volume (probo-keys), and keep a copy of the PROBOD_ENCRYPTION_KEY and PROBOD_AUTH_PASSWORD_PEPPER variables, without which stored secrets and passwords can't be read. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/soc2-controls.webp
    alt: "The SOC 2 framework in Probo, with requirement categories A1.1 to CC1.2 listed on the left and requirement A1.1 open on the right, showing its text, a maturity level of 1 - Initial, and sections to link internal controls, documents, audits and obligations"
    caption: "A framework's requirements, each linked to your controls, documents and audits."
  - src: screenshots/risk-register.webp
    alt: "The Probo risks page listing five risks for a small accounting firm, RSK-001 to RSK-005, such as a phishing email leading to account takeover and a payroll provider outage, with their categories"
    caption: "The risk register, with a reference and category for every risk."
  - src: screenshots/third-parties.webp
    alt: "The Probo third parties page listing a firm's vendors, including a payroll service, a hosting company and a bank, with when each was assessed and its data and business risk"
    caption: "Every vendor in one list, ready to assess."
---

Probo is a free, open-source compliance platform that gets a company ready for SOC 2, ISO 27001, HIPAA and GDPR audits, and a self-hosted alternative to Vanta and Drata. It keeps your frameworks, controls, policies, risks, vendors, evidence and audits in one place, with a public trust center for your customers and a portal where staff sign your policies.

A small software company asked by a large customer for a SOC 2 report could import the SOC 2 framework, write and approve its security policies, list its suppliers and risks, collect evidence for each control, then hand its auditor a login. Afterwards it can share the finished report through its trust center, behind an NDA its visitors sign online.

Probo works in the browser, with a command line tool, an API and an MCP server so an AI assistant can work on your records with your permissions. It connects to tools such as AWS, GitHub, Slack, Okta and Linear once you set up an app for each. It needs an OpenAI API key for its built-in AI features, and an email account to send sign-in links and signature requests.

Cloudgate installs Probo on a server Cloudgate provides or one you connect, with the database and file storage it needs and a secure web address. Your compliance records stay on your server.
