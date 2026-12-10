---
apps:
  hyperswitch:
    fit: "Does Spreedly's main job on your own servers: one API to Stripe, Adyen, PayPal, Braintree, Worldpay, Checkout.com and over a hundred other processors, rules that choose the processor for each payment, retries on another one when a payment fails, and a dashboard for payments and refunds. Storing customers' cards needs Hyperswitch's separate card vault, which this template does not include, and running it yourself makes you responsible for PCI DSS compliance."
    import: no
moving: |
  Hyperswitch has no importer from Spreedly, and there is no confirmed way to move cards stored in Spreedly's vault, so plan the move with your developer and your processors. Start in Hyperswitch's test mode, which comes with dummy processors, and run test payments through your checkout. Then connect your real processor accounts in the Control Center, set your routing and retry rules, and change your website or app to call Hyperswitch's API, or use its web or mobile checkout kits. If you need to store cards, add Hyperswitch's card vault, or keep an existing VGS or TokenEx vault, which Hyperswitch can work with. Send a share of live payments through Hyperswitch first and move the rest once they succeed.
faq:
  - q: "Is Hyperswitch a payment processor?"
    a: "No. Hyperswitch sits between your checkout and the processors you already use, such as Stripe, Adyen and PayPal, like Spreedly does. You still need an account with at least one processor and pay its fees."
  - q: "Who is responsible for PCI DSS when I self-host Hyperswitch?"
    a: "You are. When your own servers handle card data, meeting PCI DSS is your job, where a hosted service like Spreedly takes on much of it. Many teams keep cards in a vault service for that reason; Hyperswitch can work with VGS or TokenEx."
  - q: "What does the free Hyperswitch Community Edition leave out?"
    a: "Revenue Recovery, Cost Observability and Reconciliation are paid add-ons, even when you self-host, and support with an SLA comes with the paid Enterprise Edition. Routing, retries, the processor connections, the vault and the Control Center are free."
cost: "The Hyperswitch Community Edition is free and open source under the Apache-2.0 licence, with no fee per payment. You still pay your payment processors' fees, and Revenue Recovery, Cost Observability and Reconciliation are paid add-ons from Juspay. To run it you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
developer: "Yes. Cloudgate installs Hyperswitch and gives its Control Center a secure web address, but a developer has to connect your website or app to its API or checkout kits, as with Spreedly, and someone has to look after card data security."
---

Spreedly is a hosted payment orchestration service. A business connects its checkout to Spreedly once, and Spreedly sends each payment to one of many payment gateways, keeps customers' cards in its vault, and lets the business change or add processors without rebuilding its checkout.

Teams look for an alternative because Spreedly is a paid service on top of the processors' own fees, and every payment and stored card passes through it. Hyperswitch, an open-source payment switch from Juspay, does the same routing across processors on servers you run, with no platform fee in its free Community Edition. In exchange you run it, secure it and take on PCI DSS compliance yourself, so it suits businesses with a developer on hand.
