---
apps:
  tryton:
    fit: "Covers Business Central's core with no fee per user: double-entry accounting with fiscal years, taxes and bank statement matching, invoicing, sales, purchasing, stock across warehouses, production and projects, plus PEPPOL e-invoicing. It has far fewer partners and ready-made integrations, no payroll and no phone app, and ready-made charts of accounts for only a few countries; elsewhere you adapt its universal chart."
    import: partly
  ofbiz:
    fit: "With no fee per user and no paid edition, Apache OFBiz runs Business Central's core in one system: the general ledger, budgets and financial reports, sales and purchase orders, stock in several warehouses with lots and serial numbers, production with bills of materials, routings and MRP, sales leads and opportunities, and HR. There is no setup wizard: you get plain, dense screens and a framework a developer or OFBiz service provider changes to fit you; it has no phone apps and no Business Central importer."
    import: partly
moving: |
  Tryton has no Business Central importer, so move at a clean start date, such as a new financial year. Export your chart of accounts, customers, vendors, items and open balances from Business Central to Excel and save them as CSV files. In Tryton, sign in as admin, switch on the modules you need in the Module configuration wizard, and let the next wizards create your company, chart of accounts and fiscal year. Then import the CSV files into each list, such as parties and products, enter your opening balances, and ask your accountant to check them. Keep Business Central's reports from earlier years as PDF or Excel files. Apache OFBiz has no importer and no setup wizard: sign in as admin, set up your company, chart of accounts, currency and warehouses in its apps, then have a developer who knows its data model turn your Excel exports of customers, vendors and items into XML files for its Webtools data import, and enter your opening balances.
faq:
  - q: "Can Tryton replace Business Central for a manufacturer?"
    a: "Yes, for the core of it. Tryton has bills of materials, routings and production orders linked to stock and accounting, all in the free release."
  - q: "Does Tryton handle my country's accounting?"
    a: "Partly. Tryton has a universal chart of accounts you adapt for any country, and ready-made charts for Belgium, France and the SYSCOHADA countries of West and Central Africa. It handles several currencies and companies and sends PEPPOL, UBL and Factur-X e-invoices."
  - q: "Do I need a partner to set up Tryton?"
    a: "Not necessarily, but setup takes real time. Tryton has far fewer implementation partners than Business Central, so many small companies set it up themselves, one module at a time."
  - q: "Should I choose Tryton or Apache OFBiz?"
    a: "Tryton if accounting comes first and you want to set it up yourself, one module at a time, with ready wizards for your company and fiscal year. Apache OFBiz if your orders, warehouses or production run in ways a standard ERP does not fit, and you have a developer or OFBiz service provider to tailor it, much as a Business Central partner would."
---

Microsoft Dynamics 365 Business Central is Microsoft's ERP for small and mid-sized companies, covering finance, sales, purchasing, inventory, manufacturing and projects, usually sold and set up through a Microsoft partner.

Companies look for an alternative because Business Central is licensed per user every month, so the price grows with the team, and setup and add-ons usually come through a partner at extra cost. A self-hosted Tryton runs the same core, from the books to stock and production, with no fee per user and no paid edition; in return, you run the server and its upgrades yourself. Apache OFBiz runs the same core as a framework a developer or service provider shapes to your business.
