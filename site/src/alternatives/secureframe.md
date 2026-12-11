---
apps:
  probo:
    fit: "Covers Secureframe's main job of getting ready for SOC 2, ISO 27001, HIPAA or GDPR audits: ready-made frameworks, controls, risks, vendor records, policies with approvals and e-signatures, evidence, access reviews, audits, privacy records and a public trust center, with unlimited users. Self-hosted, you set up each integration and email yourself, nothing imports from Secureframe, and automatic vendor risk scoring is only in Probo's paid cloud."
    import: no
moving: |
  Probo has no importer for Secureframe. Set up an email account for sending first, because Probo asks you to confirm your address by email before you sign in. Create your organization, import the frameworks you are audited against from the Frameworks page, upload your policies as documents, add your vendors and risks, and attach evidence files or links to each control. Create your own app for each integration, such as AWS, GitHub or Okta, and invite your auditor with the auditor role.
faq:
  - q: "Does Probo replace a SOC 2 auditor?"
    a: "No. Probo is software for preparing for and tracking audits; an independent auditor still issues the SOC 2 report or ISO 27001 certificate. Probo gives your auditor their own role and tracks findings."
  - q: "What does Probo need to run?"
    a: "A PostgreSQL database and S3-compatible storage, which Cloudgate's template sets up, an email account for sending, and an AI provider API key such as OpenAI's for its built-in assistants. That provider bills its usage separately."
---

Secureframe is a hosted compliance automation platform that helps companies get ready for SOC 2, ISO 27001, HIPAA, GDPR and other audits, with integrations that collect evidence, policy and vendor management, and a trust center.

People look for an open-source Secureframe alternative when they want to run their compliance program themselves without a subscription, or keep their policies and evidence on their own server. Probo, under the MIT licence, covers frameworks, controls, risks, vendors, policies, evidence, audits and a public trust center for unlimited users. You set up email and each integration yourself and do the compliance work in-house, since Probo's done-for-you help is a paid service.
