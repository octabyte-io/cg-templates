---
tagline: Open-source ERP for your books, orders, warehouses and production.
category: finance
alternativeTo: [netsuite, sap-business-one, business-central]
ease: some-setup
easeNote: Sign in as admin with the password Cloudgate generated, then set up your company, chart of accounts, products and warehouses in the apps; there is no setup wizard.
license: Apache-2.0
goodFor: Mid-sized companies with a developer or partner who want one ERP they can shape to their orders, stock and production
features:
  - title: Keep your books
    text: A double-entry general ledger for one or several companies, with invoices, payments, statements, ageing, budgets, fixed assets and financial reports.
  - title: Take and manage orders
    text: Quotes, sales and purchase orders, price rules, promotions and sales tax, order changes and returns, plus recurring orders and subscriptions.
  - title: Run your warehouses
    text: Stock in one or many warehouses, locations and bins, with lots and serial numbers, receiving, picking, packing, shipping and stock counts.
  - title: Plan production
    text: Bills of materials, routings and tasks, production planning and MRP, and the cost of each production run.
  - title: Manage your catalogue
    text: Catalogues, categories and products of every kind, including variants, configurable and digital products, with prices per customer group.
  - title: Follow up sales leads
    text: Leads, contacts, accounts, sales opportunities and forecasts, plus marketing campaigns and contact lists.
  - title: Keep staff records
    text: Employees, positions, skills, performance reviews, recruitment, training and leave.
switching:
  gain:
    - No licence fee and no fee per user, with no paid edition
    - Your company's records stay on your own server
    - Deep order, warehouse and production tools that a developer can change to fit you
    - Run by the Apache Software Foundation, with no vendor deciding its future
  different:
    - A plainer, older-looking interface with many screens to learn
    - No setup wizard, and most companies need a developer or partner to set it up
    - Fewer partners and add-ons than NetSuite, SAP or Microsoft
    - No phone apps and no importer from NetSuite or SAP
faq:
  - q: Is Apache OFBiz free?
    a: Yes, Apache OFBiz is free and open source under the Apache 2.0 licence, with no paid edition and no fee per user. You pay only for your server, and for a developer or partner if you hire one to set it up.
  - q: Is Apache OFBiz a good alternative to NetSuite?
    a: Yes, for a company that wants accounting, orders, inventory, warehouses and production in one system it controls, and has a developer or partner to tailor it. NetSuite has a friendlier interface, more integrations and many more partners; OFBiz has no licence fee and lets you change how every part works.
  - q: Should I choose Apache OFBiz, ERPNext or Odoo?
    a: Choose ERPNext or Odoo if you want to set up an ERP yourself with guided screens. Choose Apache OFBiz if your orders, warehouses or production need to work in your own way and you have a developer, because OFBiz is as much a framework for building business software as a finished app.
  - q: How do I sign in to Apache OFBiz the first time?
    a: Sign in with the username admin and the password Cloudgate generated, shown on the app's variables page in Cloudgate. OFBiz starts with its standard settings but no company data, so you then create your company, chart of accounts, products and warehouses.
  - q: Can I import my data into Apache OFBiz?
    a: Partly. OFBiz has no importer for NetSuite, SAP or QuickBooks, but it can import its own XML data files, invoices in the accounting app and contact lists in the marketing app, so a developer can bring in customers, products and opening balances.
  - q: What server size do I need for Apache OFBiz?
    a: Cloudgate sets Apache OFBiz up on a large server with 4 GB of memory, because OFBiz is a Java application that runs beside its own PostgreSQL database. Its first start takes several minutes while it loads its standard settings.
  - q: How do I back up self-hosted Apache OFBiz?
    a: "Back up OFBiz's PostgreSQL volume (ofbiz-db-data), which holds all your business records, its runtime volume (ofbiz-runtime) with uploaded files and logs, and its config volume (ofbiz-config), and keep a copy of the DB_PASSWORD and ADMIN_PASSWORD variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/invoices.webp
    alt: "The Apache OFBiz accounting app showing a list of sales and purchase invoices for a demo company, with invoice number, type, date, status such as Approved, Paid or Ready for Posting, who it is from and to, total and amount still to apply"
    caption: "Sales and purchase invoices in the accounting app, with their status and amounts."
  - src: screenshots/sales-order.webp
    alt: "An Apache OFBiz sales order for a demo customer, with its status history, currency, sales channel and store on the left, the customer's billing and shipping addresses on the right, and buttons to print a pick sheet, hold, cancel or quick-ship the order"
    caption: "A sales order, from approval to picking and shipping."
  - src: screenshots/warehouse-inventory.webp
    alt: "The Apache OFBiz facility app listing the inventory items in a demo web store warehouse, with product, location, quantity on hand and a transfer link, under menus for receiving, picking, packing, stock moves and shipments"
    caption: "Stock on hand in one warehouse, by product and location."
  - src: screenshots/product.webp
    alt: "An Apache OFBiz product page in the catalogue app for a demo finished good, with its name and type, sections for variants, inventory and shipping, and tabs for prices, content, categories, manufacturing, costs, suppliers and variants"
    caption: "A product in the catalogue, with its prices, stock, suppliers and production details a tab away."

---

Apache OFBiz is a free, open-source ERP from the Apache Software Foundation that runs accounting, orders, inventory, warehouses and manufacturing in one self-hosted system, as an alternative to NetSuite, SAP Business One or Microsoft Dynamics 365 Business Central. It has been an Apache top-level project since 2006 and has no paid edition.

Every part shares one set of records: an order reserves stock, the warehouse picks and ships it, and the invoice and payment land in the general ledger. Leads and sales opportunities sit in the same system. OFBiz is also a framework, so a developer can change screens and processes or add new ones instead of working around them. A furniture maker, for example, could plan production from its bills of materials, track the timber it buys, ship finished pieces from two warehouses and see what each production run cost.

The trade-off is ease: the screens are plain and dense, there is no setup wizard, and most companies bring in a developer or an OFBiz service provider to set it up. It runs in the browser, with no phone apps.

Cloudgate installs Apache OFBiz on a server Cloudgate provides or one you connect, together with the PostgreSQL database it needs, and gives it a secure web address. Your company's records stay on your server.
