---
apps:
  espocrm:
    fit: "The closest open-source match to Zoho CRM's scope: leads, contacts, accounts and opportunities on a kanban board, email sync, calendar, tasks, support cases, a knowledge base, marketing campaigns and a customer portal, with your own fields and record types. Reports, workflows, quotes and invoices, and Google or Outlook sync are paid extensions, and it has no official phone app or marketplace on the scale of Zoho's."
    import: partly
  krayin:
    fit: "A simpler sales CRM: leads on a drag-and-drop pipeline, people and organisations, activities and email on each lead, products and quotes, web forms, workflows and email campaigns, all free under the MIT licence. It has no support cases or customer portal, reporting is a single dashboard, and integrations and phone apps are paid extensions."
    import: partly
moving: |
  There is no Zoho CRM importer, so you move your records as CSV files. Export leads, contacts, accounts and deals from Zoho CRM, add your team as users in EspoCRM so records can be assigned, and create any custom fields in the Entity Manager first. Then bring in accounts, then contacts, then opportunities through Administration > Import, mapping each column as you go. Workflows, reports, email templates and links to other Zoho apps do not come across; reports and workflows need EspoCRM's paid Advanced Pack. Finally, connect each person's mailbox so emails appear on the matching records. Krayin imports leads, people and products from CSV files: import your contacts as people, then your deals as leads, and add your email server so Krayin can send and receive mail. Its workflows are free, so rebuild your Zoho automations there.
faq:
  - q: "Does EspoCRM include reports and workflows?"
    a: "Not in the free core. Reports, workflows and business processes are in EspoCRM's paid Advanced Pack, and quotes, invoices and products are in its paid Sales Pack. The CRM records, email, calendar, cases, campaigns and portal are free."
  - q: "Can EspoCRM handle support as well as sales?"
    a: "Yes. Alongside leads and deals it has support cases, a knowledge base and a customer portal where clients see their own records, so sales and support share one CRM."
  - q: "Do EspoCRM and Krayin have phone apps?"
    a: "No official free ones. Both work in a phone's browser; Krayin's maker sells phone apps as paid extensions."
  - q: "Should I choose EspoCRM or Krayin?"
    a: "Choose EspoCRM if you want sales and support in one CRM, with cases, a knowledge base and a customer portal, and your own record types. Choose Krayin for a simpler sales pipeline with quotes, web forms and workflows included free; it has no support cases."
---

Zoho CRM is the customer relationship management app in Zoho's large suite of business software. It tracks leads, contacts, accounts and deals, with sales automation, reports and analytics, and it connects to the rest of the Zoho suite.

Teams look for an alternative because Zoho CRM is priced per user, with more features on each higher edition, and its free edition is for up to 3 users. The bill grows with every salesperson you add, and customer records live in Zoho's cloud. A self-hosted EspoCRM covers the same day-to-day work of leads, deals, email, cases and campaigns with no per-user price, and keeps your customer data on your own server; you pay extra only for the extensions you need, such as reports and workflows. Krayin is a simpler sales CRM with quotes, web forms and workflows included free.
