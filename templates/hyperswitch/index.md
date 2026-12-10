---
tagline: Self-hosted payment orchestration across all your payment processors.
category: finance
alternativeTo: [spreedly, primer]
ease: some-setup
easeNote: You sign up in the Control Center, try a test payment, then connect your own payment processor accounts before taking real payments.
license: Apache-2.0
goodFor: Online businesses with a developer that take payments through more than one processor
features:
  - title: Connect many payment processors
    text: Reach Stripe, Adyen, PayPal, Braintree, Worldpay, Checkout.com and over a hundred others through one API.
  - title: Route each payment
    text: Set rules that decide which processor handles each payment, or let it pick the one most likely to succeed.
  - title: Retry failed payments elsewhere
    text: When one processor fails or is down, send the payment to another instead of losing the sale.
  - title: See every payment in one dashboard
    text: The Control Center shows payments, refunds and analytics across all your processors, and holds your API keys.
  - title: Offer the wallets customers expect
    text: Checkout kits for websites and phone apps include cards, Apple Pay, Google Pay, PayPal and Klarna.
  - title: Add payouts, 3D Secure and fraud checks
    text: Connect payout providers, 3D Secure authentication services and fraud and risk tools from the same dashboard.
switching:
  gain:
    - No platform fee to the orchestration provider; you pay only your processors and your server
    - Your payment data and routing rules stay on your own server
    - Open source under Apache-2.0, so you can read and change the code
    - Move between processors without rebuilding your checkout
  different:
    - You are responsible for PCI DSS compliance when you handle card data yourself
    - It needs a developer to connect your website or app
    - Revenue Recovery, Cost Observability and Reconciliation are paid add-ons
    - Free support is through the public Slack and GitHub only
faq:
  - q: Is Hyperswitch free?
    a: Yes, the self-hosted Hyperswitch Community Edition is free and open source under the Apache-2.0 licence. You still pay your payment processors' fees and your server. Juspay sells an Enterprise Edition with support, a hosted Hyperswitch Cloud, and paid add-ons for revenue recovery, cost observability and reconciliation.
  - q: Does Hyperswitch replace Stripe?
    a: No, Hyperswitch is not a payment processor. It sits between your checkout and processors such as Stripe, Adyen and PayPal, so you still need an account with at least one of them and pay their fees. What it adds is routing, retries and one dashboard across them.
  - q: Is Hyperswitch a good alternative to Spreedly?
    a: Yes, if you have a developer and want payment orchestration on your own server. Hyperswitch does routing and retries like Spreedly, and stores cards once you add its separate card vault, but you run and secure it yourself, including PCI DSS compliance, and there is no confirmed tool to move cards stored at Spreedly.
  - q: How do I sign in to Hyperswitch the first time?
    a: Open the Control Center's web address and sign up with your email and a strong password; there is no default admin account. You can skip the two-step sign-in step. Sign-up stays open to anyone who can reach the address, so create your account straight away.
  - q: Can Hyperswitch take real payments straight away?
    a: No, Hyperswitch starts in test mode with dummy processors so you can try a payment safely. For real payments you connect your own processor accounts in the Control Center, and to store customers' cards you add Hyperswitch's separate card vault. No email sending is set up, so there are no verification or password reset emails.
  - q: What server size do I need for Hyperswitch?
    a: A large server, so Cloudgate asks for one. Hyperswitch runs six parts together, including its payments server, dashboard, checkout kit and database, and the first start takes a few minutes while it sets up its database.
  - q: How do I back up self-hosted Hyperswitch?
    a: "Back up the PostgreSQL volume (hyperswitch-db-data), which holds your merchant account, processor settings and payments, and the Superposition volume (hyperswitch-superposition-data), and keep a copy of the DB_PASSWORD, MASTER_ENC_KEY, USER_AUTH_ENCRYPTION_KEY, JWT_SECRET and ADMIN_API_KEY variables: without MASTER_ENC_KEY your stored merchant data can't be read. The Redis volume holds working data. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/control-center-home.webp
    alt: "The Hyperswitch Control Center home in test mode, with a left menu of Overview, Operations, Connectors, Analytics, Workflow, Alt Payment Methods, Recon And Settlement, Developers and Settings, and cards to try the checkout, connect a processor and copy the merchant ID and publishable key"
    caption: "The Control Center home: try a test payment, connect a processor and find your keys."
    credit: { text: "Hyperswitch (Juspay) · Apache-2.0", url: https://github.com/juspay/hyperswitch }
  - src: screenshots/payment-processors.webp
    alt: "The Hyperswitch Payment Processors page, with Stripe connected and active for bank redirect, bank transfer and card payments, and a grid of processors to connect such as ACI Worldwide, Adyen, Airwallex, Authorize.net, Bambora and Bank of America, plus a Connect a Dummy Processor option"
    caption: "Connect the payment processors you already have accounts with."
    credit: { text: "Hyperswitch (Juspay) · Apache-2.0", url: https://github.com/juspay/hyperswitch }
  - src: screenshots/connector-payment-methods.webp
    alt: "Step 2 of connecting Stripe in Hyperswitch, choosing which credit and debit card networks to accept: Mastercard, Visa, Interac, American Express, JCB, Diners Club, Discover, Cartes Bancaires and UnionPay"
    caption: "Choose which card networks and payment methods each processor handles."
    credit: { text: "Hyperswitch (Juspay) · Apache-2.0", url: https://github.com/juspay/hyperswitch }
  - src: screenshots/checkout-preview.webp
    alt: "The Hyperswitch Setup Checkout page, with a customer ID, a saved-card option, the currency USD and an amount on the left, and a Payment Successful preview with Stripe test card details on the right"
    caption: "Preview the checkout and run a test payment before going live."
    credit: { text: "Hyperswitch (Juspay) · Apache-2.0", url: https://github.com/juspay/hyperswitch }
---

Self-hosted Hyperswitch is an open-source payments switch from Juspay, and an alternative to payment orchestration services such as Spreedly and Primer. It sits between your website or app and the payment processors you use, such as Stripe, Adyen and PayPal, so one connection reaches all of them and you decide which one handles each payment.

It suits online businesses and platforms with a developer on hand that take payments through more than one processor, or don't want to be tied to one. An online shop, for example, could send most payments to Stripe and, when Stripe fails or is down, retry them on Adyen instead of losing the sale. The Control Center dashboard shows every payment and refund in one place.

Hyperswitch is not a processor itself: you keep your accounts with the payment companies and pay their fees. Checkout kits cover websites and Android, iOS, React Native and Flutter apps, with Apple Pay, Google Pay, PayPal and Klarna built in.

Cloudgate installs Hyperswitch with its database and dashboard on a server Cloudgate provides or one you connect, and gives it secure web addresses. It starts in test mode: sign up in the Control Center, try a test payment, then connect your own processors before you take real money.
