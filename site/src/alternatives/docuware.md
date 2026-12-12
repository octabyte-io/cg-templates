---
apps:
  paperless-ngx:
    fit: "Does the core job of a document management system: it takes in scans, PDFs and email attachments, reads them with OCR, stores a PDF/A archive copy, learns to tag them and makes every page searchable, with workflows, permissions and an audit history. It has no approval workflows, e-signatures, retention rules or vendor support, so it suits small offices more than regulated departments."
    import: no
  mayan-edms:
    fit: "The closer match for DocuWare's business features: document types with your own index fields, OCR, version history, check-out and check-in, multi-step approval workflows with escalation, a permission for every action and a full audit log, capturing from scanners, email and watched folders. It needs a bigger server and more setup than Paperless-ngx, has no e-signing service, and support is community-based unless you buy professional services."
    import: partly
  papra:
    fit: "Covers the archive and search side for a household or small office: upload files or forward emails, it reads them with OCR, tags them by rules and makes them searchable, with shared organisations, roles and optional encryption of stored files. It has no approval workflows, e-signatures, retention rules or vendor support, and it is newer and simpler than Paperless-ngx."
    import: no
  papermerge:
    fit: "Suits people who want their archive in folders: a web file browser with drag and drop and two side-by-side panels, OCR and full-text search, categories with custom fields such as totals and dates, path templates that file each document into its folder by category, versions, page editing, and sharing with users and groups. It has no consume folder, email import or automatic tagging, no approval workflows, e-signatures, retention rules or vendor support."
    import: no
  docspell:
    fit: "Reads scans and PDFs with OCR, turns office files and emails into PDFs, and suggests correspondents, tags and dates learned from your documents, with custom fields, due dates, full-text search and collectives several people share. Documents come in by browser upload, an email inbox, an Android app or a command-line tool. It has no approval workflows, versions, e-signatures or retention rules, and its last release was in March 2025."
    import: no
  readur:
    fit: "Covers the archive and search side: Readur reads scans, photos of receipts, PDFs and Office files with OCR in over 100 languages, finds them by exact or typo-tolerant search, and pulls documents in on a schedule from Nextcloud and other WebDAV servers, S3 storage or a watch folder. It adds coloured labels, comments and share links with a password, expiry date and view limit. It has no email import, tagging that learns, approval workflows, e-signatures, retention rules or vendor support."
    import: no
moving: |
  There is no DocuWare importer. Export your documents from DocuWare as files, then drop them into Paperless-ngx by uploading them in the browser, or in batches through its consume folder; it reads and indexes each one. Index fields from DocuWare do not come across, so recreate the important ones first as tags, correspondents, document types and custom fields, and add workflows that set them on new documents. Start with this year's documents, check that search and tagging work the way you want, then bring in the archive. For new paper, point your scanner at the consume folder or forward email to a mailbox Paperless-ngx watches. Moving to Mayan EDMS works the same way: recreate your DocuWare index fields as metadata on document types, rebuild approvals as workflows, then load the exported files by bulk upload or a watched folder. Papra takes the same exported files through its browser upload, a watched folder or its command-line tool; recreate your index fields as tags and custom properties first, and add tagging rules for new documents. Papermerge takes them through the browser upload, its REST API, or its command-line tool, which imports a whole folder and keeps the folder structure; set up your categories and custom fields first, with path templates to file new documents by category.

  Docspell has no DocuWare importer either. Sign up to create your collective, recreate your important index fields as tags, correspondents and custom fields, then upload the exported files in the browser or with its command-line tool, and let Docspell collect new documents from an email inbox.

  Readur takes the same exported files through its browser upload or watch folder, or syncs them from a Nextcloud, WebDAV or S3 folder you copy them into. Create labels for your important DocuWare index fields first, then label documents in bulk.
faq:
  - q: "Should I choose Paperless-ngx or Mayan EDMS?"
    a: "Paperless-ngx for a small office or household that wants paperwork scanned, tagged and searchable with little setup. Mayan EDMS for a business that needs DocuWare-style approvals, versions, detailed permissions and an audit log, and can give it a bigger server and setup time."
  - q: "Does Paperless-ngx have workflows like DocuWare?"
    a: "Yes, simpler ones. Workflows run when a document is added, changed or on a schedule, and can assign tags, fields and permissions, send an email or call a webhook. There are no multi-step approval workflows with sign-off; Mayan EDMS has them."
  - q: "Can Paperless-ngx scan documents?"
    a: "No. A scanner or phone app does the scanning; Paperless-ngx takes the files from a watched folder, an email inbox, the web upload or its API."
  - q: "Should I choose Paperless-ngx or Papra?"
    a: "Choose Paperless-ngx for the more complete document system, with workflows, mail rules and a tagging model that learns. Choose Papra for a simpler archive that runs in one small container, with shared organisations for a family or team."
  - q: "Should I choose Paperless-ngx or Papermerge?"
    a: "Choose Papermerge if you want to file documents in folders you arrange yourself, in a desktop-like web interface. Choose Paperless-ngx if you want documents to arrive from a scanner folder or email and be tagged automatically; Papermerge has neither, and you upload each document yourself or by its API or command-line tool."
  - q: "Are documents encrypted in Paperless-ngx?"
    a: "No, files are stored unencrypted on the server, and the project advises running it only on a server you trust, with backups."
  - q: "Should I choose Paperless-ngx or Docspell?"
    a: "Choose Paperless-ngx for the more widely used and more actively released app, with workflows and more phone apps. Choose Docspell if you want documents imported from email and sent from the app, custom fields and due dates, and suggestions of correspondents and dates learned from your documents."
  - q: "Should I choose Paperless-ngx or Readur?"
    a: "Choose Paperless-ngx if documents arrive by email or a scanner folder and you want them tagged automatically. Choose Readur if your files already sit in Nextcloud, another WebDAV server or S3 storage and you want them synced in and searchable, with share links and comments; it has no email import or tagging that learns."
---

DocuWare is a document management system for businesses, sold as a cloud service or for your own servers. It captures paper and digital documents, indexes them, stores them in a searchable archive, and runs workflows such as invoice approvals, with retention rules and e-signatures.

Small offices look for an alternative because DocuWare is a paid business system sold on subscription, usually set up by a partner, which is a lot for a team that mainly wants its paperwork scanned, filed and searchable. A self-hosted app such as Paperless-ngx does that archive job with no licence fee: it reads every page, suggests tags and keeps both the original and an archive copy on your own server. Mayan EDMS adds approval workflows, versions and an audit log for teams that need them.
