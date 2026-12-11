---
apps:
  stirling-pdf:
    fit: "Covers the everyday Acrobat Pro jobs, editing text, merging, converting Office files, OCR, redacting, signing and filling forms, in one browser workspace with no fee per seat. Acrobat is more polished, has a stronger form designer and may read poor scans better. Stirling PDF is open core: the PDF tools are MIT-licensed, while sign-in and user accounts are proprietary code that is free for up to 5 users."
    import: yes
  bentopdf:
    fit: "Covers many everyday Acrobat jobs, editing text in place, converting Office files, OCR, redacting, signing with a drawn signature or a certificate, and filling or creating forms, all run in each person's browser with no accounts and no user limit. Acrobat is more polished, has cloud storage, phone apps and requests for others to sign, and BentoPDF has no API."
    import: yes
  signature-pdf:
    fit: "Covers Acrobat's fill-and-sign and page tools: add a signature, initials, stamps, text and check marks to a PDF, have several people sign it through a shared link, and merge, reorder, rotate, extract and compress pages, with no accounts. It does not edit existing text, convert Office files or run OCR, and its signatures are images on the page, not certificate signatures."
    import: yes
moving: |
  There is nothing to move: Stirling PDF works on the same PDF files you open in Acrobat today, so you upload a file, pick a tool and download the result. Make a list of the Acrobat jobs your team does most, such as combining scans, compressing for email or redacting, and try each one on a few real documents. If you repeat the same steps often, save them as an automation, for example OCR then compress then watermark. Invite up to four colleagues on the free plan; a bigger team needs Stirling's paid Team plan. For an office of any size with no accounts to manage, give everyone BentoPDF's web address instead: it is fully open source and does the work in each browser. If your team mainly fills in and signs PDFs and puts pages in order, Signature PDF covers that with no accounts at all. Acrobat's Adobe Sign workflows have no match in any of them, so for contracts that several people sign, use an e-signature app such as DocuSeal.
faq:
  - q: "Can Stirling PDF edit the text in a PDF like Acrobat?"
    a: "Yes. Its PDF Text Editor changes existing text and images in a PDF, so you do not need the original Word file. For complex layouts Acrobat's editor is more polished."
  - q: "Is Stirling PDF free for a whole office?"
    a: "For up to 5 people, yes. The free plan covers every PDF tool and up to 5 user accounts; more users, SAML sign-in and audit logs need a paid plan. You also pay for your server."
  - q: "Does Stirling PDF send my files anywhere?"
    a: "No. Files are processed on your own server. The only thing it asks on first sign-in is whether to share anonymous usage data, which you can decline."
  - q: "Should I choose Stirling PDF, BentoPDF or Signature PDF?"
    a: "Choose Stirling PDF for user accounts, an API and automations run on the server, for up to 5 people free. Choose BentoPDF for a larger office with no accounts to manage: it runs in each person's browser, on a tiny server, with no user limit. Choose Signature PDF if you only need Acrobat's fill-and-sign and page tools, with no accounts; it does not edit text, convert files or run OCR."
---

Adobe Acrobat is Adobe's PDF software. Acrobat Pro, the paid edition, edits text and images in PDFs, converts them to and from Office files, reads scans with OCR, redacts, protects, compares and signs documents, and links to Adobe's cloud and e-signature service.

Offices look for an alternative because Acrobat Pro is a subscription for every person who uses it, and most people only need a handful of its tools: merge, compress, convert, OCR and sign. Online tools are cheaper but mean uploading contracts and personal records to someone else's website. A self-hosted PDF toolbox such as Stirling PDF or BentoPDF does those everyday jobs in the browser, on your own server, with no fee per seat.
