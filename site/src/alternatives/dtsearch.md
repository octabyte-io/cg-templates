---
apps:
  sist2:
    fit: "Indexes the files on your server and gives you a search page in the browser for the text inside PDFs, Word, Excel and PowerPoint files, e-books, plain text and HTML, and inside zip, rar, 7z and tar archives, with OCR for scanned PDFs and images when you switch it on. Results show thumbnails, highlighted excerpts and filters for size, date, path and file type, and later scans only read new or changed files. dtSearch is a mature product that also searches email and offers a developer engine; sist2 does not search email, has no user accounts, and its makers say it is in early development."
    import: no
moving: |
  There is nothing to import: sist2 builds its own index from the same files. Put the folders you searched with dtSearch where sist2 can read them, such as by uploading them through the file manager Cloudgate sets up alongside it. Then, in sist2-admin, create a scan job for that folder, switch on OCR if you have scanned documents, run the job and start the search page. Schedule the job to run regularly, because new files appear in results only after the next scan. Everyone with the password sees every indexed file, so index only folders the whole team may read, and keep dtSearch for searching email.
faq:
  - q: "Can sist2 search scanned documents?"
    a: "Yes, once OCR is switched on in the scan job. It reads the text in scanned PDFs, e-books and images with Tesseract, in languages including English, French, German, Spanish, Russian, Polish, Chinese, Japanese and Hindi."
  - q: "Does sist2 search email like dtSearch?"
    a: "No. sist2 searches files on your server, including archives and the files inside them, but not mailboxes or email attachments in Outlook or Thunderbird. Export mail to files first if you need it in the same search."
  - q: "Can a whole team use sist2?"
    a: "Yes. Anyone with the address and password can search from a browser, on a computer or phone, with nothing to install. There are no separate accounts or permissions, so everyone sees every file in the index."
  - q: "Is sist2 ready for business use?"
    a: "Its makers describe it as in early development. It suits offices and home labs that want quick search over a shared drive; test it on your files before you rely on it in place of a commercial product."
---

dtSearch is commercial software for searching large amounts of text: dtSearch Desktop and Network for Windows search the documents, email and archives on a PC or a network, and its Web and Engine editions add search to websites and other programs. The desktop and network editions are paid licences for each user.

People look for an alternative when they want the same fast search inside files without a licence for each person or a program on every computer, often for a shared drive or a NAS. A self-hosted sist2 indexes those files on your server and gives everyone a search page in the browser, with OCR for scanned documents, at the cost of email search, user accounts and the maturity of a long-established product.
