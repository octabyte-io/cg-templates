---
tagline: Sign PDFs alone or with others, and tidy their pages, privately.
category: documents
alternativeTo: [ilovepdf, smallpdf, docusign, adobe-acrobat]
ease: easy
easeNote: There are no accounts to set up; open the web address and choose Sign, Organize, Metadata or Compress.
license: AGPL-3.0-only
goodFor: Small offices and associations that sign and tidy PDFs in the browser with no accounts to manage
features:
  - title: Sign a PDF in your browser
    text: Draw, type or upload your signature, add initials or a stamp, and drop it anywhere on the page.
  - title: Fill in and mark up pages
    text: Add text and dates, tick boxes, strike text through, black out details and add a watermark.
  - title: Ask several people to sign
    text: Share a link to the same PDF so each person you send it to adds their signature.
  - title: Keep shared PDFs encrypted
    text: Shared PDFs can be stored encrypted with a key only the signers have, and are deleted after the time you choose.
  - title: Merge and organize pages
    text: Combine PDFs and images into one file, and reorder, rotate, delete or extract pages, or make a booklet.
  - title: Compress and edit details
    text: Shrink a PDF for email, and add, change or remove its metadata, such as title and author.
  - title: Use it in your language
    text: The interface follows each person's browser language, with 15 languages including English, French, German and Spanish.
switching:
  gain:
    - Documents go to your own server instead of an online PDF service, and are not kept unless you share them for signing
    - No accounts, task limits or per-person fees, so everyone in the office can use it from day one
    - Shared PDFs can be stored encrypted and are removed after the period you pick
    - A small server is enough, with no database to look after
  different:
    - Signatures are images placed on the page, not certified digital signatures, and there is no audit log
    - Shared signing gives you a link to send yourself; there are no signing emails, reminders, signing order or fields to fill
    - Far fewer tools than iLovePDF, Smallpdf or Acrobat, with no Office conversion or text editing
    - There are no accounts, so anyone with the web address can use it, and there is no list of past documents
faq:
  - q: Is Signature PDF free?
    a: Yes, Signature PDF is free and open source under the AGPL-3.0 licence, with no paid edition, premium features or usage limits. It is made by 24ème, a French cooperative. You pay only for your server.
  - q: Is Signature PDF a good alternative to iLovePDF or Smallpdf?
    a: Yes, for signing, merging, reordering, rotating and compressing PDFs. Signature PDF does those jobs on your own server, with no accounts, task limits or fees. It has far fewer tools, though, with no converting to or from Word or Excel and no editing of existing text.
  - q: Can Signature PDF replace DocuSign?
    a: Only for simple signing. Signature PDF lets several people sign the same PDF through a link you send them, but it has no signing emails, reminders, signing order, audit log or certified signatures. For contracts that need those, DocuSeal or Documenso, which also have Cloudgate templates, are the better fit.
  - q: Are Signature PDF signatures legally binding?
    a: Not as a certified e-signature. Signature PDF adds a visual signature, an image of your drawn, typed or uploaded signature, to the page, with no certified digital signature or audit log in this setup, so it suits everyday paperwork rather than contracts with formal signing requirements. Check with a lawyer when in doubt.
  - q: How do several people sign the same PDF?
    a: Open the PDF, click "Share to sign with multiple people", choose how long to keep it and start sharing, then send the link to each signer by email or chat. Everyone who opens the link adds their signature to the same PDF.
  - q: Are my PDFs stored on the server?
    a: No, not unless you share them for signing. PDFs you sign alone, organize or compress are processed by your server and not kept. A PDF shared for several signers is stored, encrypted with a key only the signers have if you leave that option on, and deleted after the period you pick, from one hour to one year after the last signature.
  - q: Can I move my files from iLovePDF or Smallpdf to Signature PDF?
    a: There is nothing to move. iLovePDF and Smallpdf work on files you upload and download, and Signature PDF opens the same PDFs. Download anything you kept in their cloud storage first, then open each PDF in Signature PDF when you need to sign or tidy it.
  - q: How do I back up self-hosted Signature PDF?
    a: "Back up Signature PDF's one volume (signaturepdf-data), which holds the PDFs shared for signing by several people; PDFs you sign alone are never stored. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/editor.webp
    alt: "The Signature PDF signing screen with a bakery's flour supply agreement open and a hand-drawn signature placed under Signed for the Buyer, and a side panel with the saved signature, Initial, Stamp, Text, Strikethrough, Check box, Redaction area and Watermark, plus Share to sign with multiple people and Download the signed PDF buttons"
    caption: "Sign a PDF: draw or type your signature and place it on the page."
  - src: screenshots/share.webp
    alt: "The Share this PDF to sign it with several people dialog, explaining that a link goes to the people you choose, with a menu keeping the PDF for one month after the last signature, a ticked option to store it encrypted on the server, and a Start sharing button"
    caption: "Share a PDF with a link so several people can sign it."
  - src: screenshots/organize.webp
    alt: "The Signature PDF organization screen with five page thumbnails from two bakery files, a supply agreement and two invoices, and a side panel with Add a PDF, Rotate 90°, Move, Delete, Extract and download and Download the full PDF"
    caption: "Combine PDFs and reorder, rotate, delete or extract their pages."
  - src: screenshots/home.webp
    alt: "The Signature PDF home page with a search box for tools and grouped lists: Sign tools such as add a signature, initials, stamp and sign via a shared link; Organize tools such as combine PDF files, reorder, rotate and delete pages and generate a booklet; and Metadata and Compress"
    caption: "The home page: search for a tool or pick one from the list."
---

Signature PDF is a free, open-source, self-hosted web app for signing PDFs, alone or with several people, and for merging, reordering, rotating and compressing them. It covers the sign and organize tools people use iLovePDF or Smallpdf for, but your documents go to your own server instead of an online service, and there are no accounts or task limits.

A bakery, for example, could sign a supplier's flour agreement by drawing its signature on the last page, then share a link so the supplier signs the same copy too. The same afternoon it could merge a week of invoices into one file and compress it to email to its accountant.

Signatures are images placed on the page, not certified digital signatures, and there is no audit log, so for formal contracts sent out for signature DocuSeal or Documenso fit better. PDFs you sign alone are not kept; shared PDFs can be stored encrypted and are deleted after the time you choose. It works in any web browser, in 15 languages, with no phone or desktop app.

Cloudgate installs Signature PDF on a small server Cloudgate provides or one you connect and gives it a secure web address. There is nothing to configure: open the address and pick a tool.
