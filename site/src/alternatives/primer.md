---
apps:
  hyperswitch:
    fit: "Covers Primer's core job on your own servers: one API to Stripe, Adyen, PayPal and over a hundred other processors, rules that route each payment, retries on another processor when a payment fails, checkout kits for web, Android and iOS, and a dashboard for payments and refunds. It has no no-code workflow builder like Primer's; routing is set up in its Control Center and through its API. Storing cards needs its separate card vault, and you are responsible for PCI DSS compliance."
    import: no
moving: |
  There is no importer from Primer, so the move is a developer project. Start in Hyperswitch's test mode, which has dummy processors, and run test payments. Connect your real processor accounts in the Control Center, rebuild your routing and retry rules there, and replace Primer's checkout with Hyperswitch's web or mobile checkout kits or calls to its API. Add Hyperswitch's card vault if you store cards, or keep a VGS or TokenEx vault you already use. Move a small share of live payments first, then the rest.
faq:
  - q: "Does Hyperswitch have a no-code workflow builder like Primer?"
    a: "No. Hyperswitch sets routing and retry rules in its Control Center dashboard and through its API, so a developer usually sets it up. Primer's drag-and-drop workflow builder has no match in Hyperswitch."
  - q: "Is Hyperswitch a payment processor?"
    a: "No. Like Primer, it sits between your checkout and processors such as Stripe, Adyen and PayPal. You keep your accounts with them and pay their fees."
  - q: "Who looks after card data security when I self-host Hyperswitch?"
    a: "You do. Handling card data on your own servers makes PCI DSS compliance your responsibility. Hyperswitch can keep cards in its own vault or in a VGS or TokenEx vault."
cost: "The Hyperswitch Community Edition is free and open source under the Apache-2.0 licence, with no fee per payment. You still pay your payment processors' fees, and Revenue Recovery, Cost Observability and Reconciliation are paid add-ons from Juspay. To run it you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
developer: "Yes. Cloudgate installs Hyperswitch and gives its Control Center a secure web address, but a developer has to connect your website or app to its API or checkout kits and set up the processors, and someone has to look after card data security."
---

Primer is a hosted payments platform. It connects a business's checkout to many payment processors and payment methods through one integration, with a no-code builder for deciding how each payment is routed, retried or checked for fraud.

Teams look for an alternative because Primer is a paid platform on top of the processors' own fees, and every payment runs through it. Hyperswitch, an open-source payment switch from Juspay, connects to the same kind of processors and routes, retries and reports on payments on servers you run, with no platform fee in its free Community Edition. It is built for teams with a developer: there is no no-code builder, and you take on card data security yourself.
