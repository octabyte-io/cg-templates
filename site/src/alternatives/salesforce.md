---
apps:
  twenty:
    fit: "Covers the core of Sales Cloud for small and mid-sized teams: companies, contacts, opportunities on a pipeline board, custom objects and fields, workflows and dashboards. It has far fewer built-in modules (no CPQ, forecasting suite or service desk), no marketplace on the scale of AppExchange and no official phone app. It is open core: SSO, row-level permissions and audit logs need a paid key."
    import: partly
  espocrm:
    fit: "Covers the core CRM with sales and service together: accounts, contacts, leads, opportunities on a kanban board, cases, a knowledge base, campaigns and a customer portal, plus your own record types and fields without code. Reports, workflows and quotes are paid extensions, its add-on ecosystem is far smaller than AppExchange, and it has no official phone app."
    import: partly
  relaticle:
    fit: "Only for small teams: companies, people, opportunities on a pipeline board, tasks, notes and custom fields, with a built-in AI assistant and an MCP server for AI tools. Its record types are fixed, and it has no custom objects, workflows, forecasting, service desk, marketplace or phone apps, so it covers far less of Salesforce than Twenty or EspoCRM."
    import: partly
  krayin:
    fit: "A simpler pipeline CRM for small teams: leads on a drag-and-drop board, people and organisations, activities and email on each lead, and products, quotes, web forms and workflows included under the MIT licence. It has no custom objects, forecasting or service desk, reporting is a single dashboard, and integrations such as WhatsApp and VoIP are paid extensions."
    import: partly
  frappe-crm:
    fit: "Covers the sales pipeline part of Sales Cloud for small teams: leads and deals on a board, email, calls through Twilio or Exotel, assignment rules, SLAs, territories, products on deals and dashboards, with unlimited users, and if you run ERPNext it creates quotations and sales orders there from a deal. It has none of Salesforce's marketing, service desk or AppExchange marketplace, no app-store phone app, and it needs a medium-sized server."
    import: partly
  suitecrm:
    fit: "The broadest built-in scope of the CRMs here, close to Sales Cloud and Service Cloud together: accounts, contacts, leads and opportunities, quotes, invoices and contracts, support cases with a knowledge base, email campaigns, workflows, reports and projects, with every module free. Parts of its interface are older and heavier than Twenty's, its add-on store is far smaller than AppExchange, and it has no official phone app."
    import: partly
moving: |
  There is no Salesforce importer, so you move the data as CSV files, one object at a time. Export Accounts, Contacts and Opportunities from Salesforce, invite your team to Twenty first so records can be assigned to them, delete Twenty's example records, then import companies, then people, then opportunities, mapping Account to Company, Contact to People and Opportunity to Opportunity. Each file can hold up to 10,000 records; use the API for more. Add any custom fields in Twenty before importing. Views, reports, workflows and permissions do not carry over and need rebuilding. To see emails and meetings on each record, connect Gmail or Microsoft 365, which on a self-hosted copy needs your own Google or Microsoft app set up once. EspoCRM also imports CSV files, under Administration > Import: create custom fields in its Entity Manager, then import accounts, contacts and opportunities in that order. Its reports and workflows need the paid Advanced Pack. Relaticle imports Accounts, Contacts and Opportunities as CSV files in the same order, up to 10,000 rows per file. Krayin imports leads, people and products from CSV files, so export Contacts and Opportunities, import the contacts as people, then the opportunities as leads, and add your email server so it can send and receive mail. Frappe CRM imports leads, deals, contacts and organisations from CSV or Excel files, so export Accounts, Contacts and Opportunities, import organisations and contacts first, then your opportunities as deals. SuiteCRM imports CSV files through each module's Import wizard, which checks for duplicates and can save your column mapping: create custom fields in Studio, import accounts first, then contacts, leads and opportunities, and rebuild your workflows and reports with its own modules, which are free.
faq:
  - q: "Can Twenty replace Salesforce for a small sales team?"
    a: "Yes, for most small and mid-sized teams that use Salesforce for accounts, contacts and a deal pipeline. Teams that rely on CPQ, forecasting, Service Cloud or many AppExchange apps will miss them."
  - q: "Does Twenty have a mobile app?"
    a: "No official one. Twenty works in a phone's browser, but there is no app from Twenty for iOS or Android."
  - q: "What does self-hosted Twenty charge for?"
    a: "Nothing for the CRM itself, with no seat limit. SSO, row-level permissions, audit logs and support from the Twenty team need a paid Organization key."
  - q: "Should I choose Twenty or EspoCRM?"
    a: "Choose Twenty for a modern sales CRM with workflows included. Choose EspoCRM if you also want support cases, a knowledge base and a customer portal in the same app; its reports and workflows are paid extensions."
  - q: "Where does SuiteCRM fit?"
    a: "It suits organisations that use more of Salesforce than sales. SuiteCRM keeps quotes, invoices, contracts, support cases, a knowledge base, email campaigns, workflows and reports in one app, all free, though its interface is older in places and it has no official phone app."
---

Salesforce is the largest CRM: software for tracking a company's customers, contacts and sales opportunities. Its Sales Cloud adds pipelines, forecasting, quotes and automation, and thousands of add-ons are sold on its AppExchange marketplace.

Smaller teams look for an alternative because Salesforce is priced per user, with more features on each higher edition, and many useful pieces are add-ons on top. Setting it up often needs a consultant or an admin. A modern self-hosted CRM such as Twenty gives a small or mid-sized team the core of it, companies, contacts, deals, custom fields and workflows, with no per-user price and customer data on your own server. EspoCRM adds support cases, a knowledge base and a customer portal, and SuiteCRM comes closest to the whole suite, with quotes, cases, campaigns, workflows and reports all included.
