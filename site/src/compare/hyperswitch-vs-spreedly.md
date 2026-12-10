---
app: hyperswitch
vs: spreedly
vsUrl: https://www.spreedly.com
title: "Hyperswitch vs Spreedly: price, vault, hosting"
description: "Hyperswitch vs Spreedly: Hyperswitch is free, open-source payment orchestration you run yourself; Spreedly is a paid hosted service with a PCI vault."
lede: "Hyperswitch or Spreedly comes down to who runs the payment layer: Hyperswitch Community Edition is free, open source and runs on your own server, while Spreedly is a paid hosted service whose vault plan starts at $750 a month. Hyperswitch suits businesses with a developer who want routing and retries across processors without a platform fee. Spreedly suits teams that want a managed, PCI Level 1 card vault and someone else to carry the compliance work."
checked: 2026-12
glance:
  - label: Price
    app: "Community Edition is free with no platform fee; you pay your processors and your server"
    vs: "Independent Vault from $750 a month; Performance Optimization priced by sales"
  - label: Hosting
    app: "On your own server; Juspay also sells Hyperswitch Cloud and a supported Enterprise Edition"
    vs: "A hosted service run by Spreedly"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary"
  - label: Processors
    app: "Over a hundred, including Stripe, Adyen, PayPal, Braintree, Worldpay and Checkout.com"
    vs: "Over 150 gateway connections, including Stripe, Adyen, PayPal, Braintree, Worldpay and Checkout.com"
  - label: Card vault
    app: "A separate Hyperswitch vault you add and run, or an existing VGS or TokenEx vault"
    vs: "PCI Level 1 vault with unlimited storage; network tokens and card updating on the higher plan"
  - label: Routing and retries
    app: "Rule-based and success-rate routing, plus retries on another processor, in the free edition"
    vs: "Routing, smart retries and the Composer workflow builder on the Performance Optimization plan"
  - label: Checkout kits
    app: "Web, Android, iOS, React Native and Flutter, with Apple Pay, Google Pay, PayPal and Klarna"
    vs: "iFrame payment form and checkout SDKs for web, Android, iOS and React Native"
  - label: PCI DSS compliance
    app: "Your job when you self-host the Community Edition"
    vs: "Spreedly's PCI Level 1 vault keeps card data off your servers"
chooseApp:
  - "You want no platform fee on top of your processors' fees: Hyperswitch Community Edition is free."
  - "You want routing rules, retries on another processor and one dashboard for every payment without paying for a higher plan."
  - "You want your payment data and routing rules on a server you control."
  - "You need an open-source licence (Apache-2.0) you can read, audit and change."
  - "You have a developer who can connect your checkout to its API and look after the server."
chooseVs:
  - "You do not want to carry PCI DSS compliance: Spreedly's PCI Level 1 vault keeps card data off your systems."
  - "You need a managed vault with network tokenization and automatic card updating (Lifecycle Management) ready to use."
  - "You want a visual workflow builder (Composer) for routing, fraud and identity instead of configuring rules yourself."
  - "You need a set way to move stored cards to other gateways: Spreedly documents both automated and manual exports."
  - "You have no one to run, update and secure a payments server around the clock."
moving: "Hyperswitch has no importer from Spreedly, and there is no confirmed way to move cards from Spreedly's vault into Hyperswitch, so plan the move with your developer and your processors. Spreedly can copy stored cards to supported gateways with its store API, or send them to another PCI-compliant vault as an encrypted file; each merchant gets one free export per receiving service. Start Hyperswitch in its test mode with dummy processors, then connect your real processor accounts in the Control Center, set routing and retry rules and change your checkout to call Hyperswitch's API or its checkout kits. To store cards, add Hyperswitch's vault or keep a VGS or TokenEx vault. Send a share of live payments through Hyperswitch first. Composer workflows and Spreedly's network tokens do not carry over."
faq:
  - q: Is Hyperswitch better than Spreedly?
    a: "Hyperswitch is better than Spreedly for businesses with a developer that want free, open-source payment routing and retries on their own server. Spreedly is better for teams that want a hosted PCI Level 1 card vault, network tokens and a managed service, and are willing to pay a platform fee for it."
  - q: Is Hyperswitch free?
    a: "Yes. Hyperswitch Community Edition is free and open source under the Apache-2.0 licence, with no fee per payment, while Spreedly's vault plan starts at $750 a month. You still pay your processors' fees, and Revenue Recovery, Cost Observability and Reconciliation are paid Hyperswitch add-ons. To run Hyperswitch you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Spreedly cost compared with Hyperswitch?
    a: "As of December 2026, Spreedly's Independent Vault plan starts at $750 a month, and its Performance Optimization plan, which adds routing and smart retries, is priced by its sales team. Hyperswitch Community Edition has no licence or platform fee; Hyperswitch Enterprise and Cloud are priced on request."
  - q: Can I move my stored cards from Spreedly to Hyperswitch?
    a: "Not directly: Hyperswitch has no Spreedly importer. Spreedly can export stored cards to supported gateways or, as an encrypted file, to another PCI-compliant vault, and Hyperswitch can work with an existing VGS or TokenEx vault. Plan the card move with Spreedly, your processors and your developer."
  - q: Who handles PCI DSS compliance with Hyperswitch and Spreedly?
    a: "With self-hosted Hyperswitch Community Edition, PCI DSS compliance is your job, because your servers handle the payment data. Spreedly runs a PCI Level 1 vault, so card data stays with Spreedly and much of that work moves off your plate."
  - q: Is Hyperswitch a payment processor like Stripe?
    a: "No. Hyperswitch, like Spreedly, sits between your checkout and processors such as Stripe, Adyen and PayPal. With either one you still need an account with at least one processor and pay its fees."
sources:
  - title: Spreedly pricing
    url: https://www.spreedly.com/pricing
  - title: Spreedly
    url: https://www.spreedly.com/
  - title: Spreedly supported gateways
    url: https://developer.spreedly.com/docs/supported-gateways
  - title: Spreedly exporting payment methods
    url: https://developer.spreedly.com/docs/exporting-payment-methods
  - title: Spreedly checkout SDKs
    url: https://developer.spreedly.com/docs/upgrading-your-checkout-experience
  - title: Hyperswitch pricing
    url: https://hyperswitch.io/pricing
  - title: Hyperswitch on GitHub
    url: https://github.com/juspay/hyperswitch
  - title: Hyperswitch available connectors
    url: https://docs.hyperswitch.io/integrations/connectors-integrations/payment-processor-capabilities/available-connectors
---

### Hyperswitch and Spreedly pricing

As of December 2026, Spreedly's pricing page shows two plans:

- **Independent Vault**: from $750 a month, for a PCI Level 1 vault with unlimited storage.
- **Performance Optimization**: priced by Spreedly's sales team. It lists network tokenization, card updating, smart retries, routing across processors, 3D Secure and fraud prevention, and chargeback reduction.

Spreedly shows no free plan. Exporting cards also has its own terms: one free export per merchant to each receiving service, and charges after that.

Hyperswitch Community Edition has no licence or platform fee. Your costs are the server it runs on and your processors' own fees. Juspay sells a self-hosted Enterprise Edition with SLA support and a hosted Hyperswitch Cloud, both priced on request. Revenue Recovery, Cost Observability and Reconciliation are paid add-ons on both self-hosted editions.

### Hosting and PCI DSS

Spreedly is a hosted service. Your checkout sends card details to Spreedly, Spreedly keeps them in its PCI Level 1 vault and passes payments to your gateways, so card data stays off your servers.

Hyperswitch Community Edition runs on a server you choose, so payment data and routing rules stay with you. The trade-off is real: Juspay's pricing page lists compliance and security as self-managed for the Community Edition, so meeting PCI DSS is your job, along with updates, backups and uptime. Hyperswitch needs a large server, as it runs a payments server, a dashboard, a checkout kit, a database and a cache together.

### Routing, retries and workflows

Both tools put one API in front of many processors. Spreedly lists over 150 gateway connections; Hyperswitch connects to over a hundred processors. The big names, including Stripe, Adyen, PayPal, Braintree, Worldpay and Checkout.com, are on both lists.

In Hyperswitch Community Edition, routing rules, routing by best predicted success rate and retries on another processor are free. You set them up in the Control Center, which also shows payments, refunds and analytics across processors and connects payout, 3D Secure and fraud tools.

Spreedly puts routing and smart retries in its Performance Optimization plan. Its Composer is a visual workflow builder that ties fraud checks, identity checks and payment routing together.

### Card vault and stored cards

Spreedly's vault is its core product: unlimited storage, network tokens from the card networks and Lifecycle Management to keep stored cards up to date. Spreedly can also send stored cards to gateways and other endpoints you choose.

Hyperswitch's vault is a separate service you add and run. Hyperswitch can also work with an existing VGS or TokenEx vault. The Cloudgate template starts in test mode without a card vault, so you add one before you store real customers' cards.

### Checkout kits

Spreedly offers an iFrame payment form and checkout SDKs for web, Android, iOS and React Native, plus 3D Secure for mobile. Hyperswitch has checkout kits for web, Android, iOS, React Native and Flutter, with Apple Pay, Google Pay, PayPal and Klarna built in.
