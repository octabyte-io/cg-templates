---
apps:
  sist2:
    fit: "Searches the text inside documents, PDFs, e-books, archives and, with OCR switched on, scanned pages and images, from a browser on any computer or phone. Where Copernic indexes one Windows PC, sist2 indexes a server or shared drive so everyone with the password can search the same files. It does not search email, contacts or cloud drives, has no user accounts, and is in early development."
    import: no
moving: |
  There is nothing to import, because sist2 builds its own index. Copy or upload the folders you want searchable to the server, for example through the file manager Cloudgate sets up with sist2, rather than leaving them on each PC. In sist2-admin, create a scan job for those folders, switch on OCR for scanned files, run it and start the search page, then schedule the job so new files appear in results. Keep Copernic, or Windows search, for email and files that stay on one PC.
faq:
  - q: "Does sist2 search my Outlook email like Copernic?"
    a: "No. sist2 searches files only, not email clients, contacts or cloud drives such as OneDrive or Google Drive."
  - q: "Does sist2 run on Windows?"
    a: "Not as a Windows program. sist2 runs on your server and you search it in a web browser, so it works from Windows, macOS, Linux and phones alike. It searches files on that server, not the files on each person's PC."
  - q: "Can sist2 find text in scanned documents?"
    a: "Yes, once OCR is switched on in the scan job. It reads text in scanned PDFs and images in several languages, including English, French, German and Spanish."
---

Copernic Desktop Search is a Windows program that indexes a computer's files, email and cloud drives so you can find documents by the words inside them. Its paid plans are sold by yearly subscription, with more file types and integrations on the higher plans.

People look for an alternative when the files they need to search live on a shared drive or NAS rather than one PC, or when they would rather not pay a subscription for each computer. A self-hosted sist2 indexes those shared files once, on your server, and everyone searches them from a browser, with OCR for scanned documents. It does not search email, and it is a younger project than Copernic.
