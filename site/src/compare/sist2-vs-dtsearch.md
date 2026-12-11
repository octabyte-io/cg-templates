---
app: sist2
vs: dtsearch
vsUrl: https://www.dtsearch.com/
title: "sist2 vs dtSearch: price, OCR and email search"
description: "sist2 vs dtSearch: sist2 is free, open source and searched in a browser; dtSearch is paid Windows software. Compare price, OCR, email search and hosting."
lede: "sist2 or dtSearch comes down to cost and maturity: sist2 is free and open source, runs on your own server and lets anyone with the password search your files from a browser, while dtSearch is paid Windows software, from $249 for one user, that also searches email. sist2 suits small teams that want one shared search page over a drive or NAS. dtSearch suits people who need email search, advanced query options and a long-established product with support."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Desktop $249 for one user; Network from $200 per seat; Web $1,495 per server"
  - label: Hosting
    app: "On your own server; people search from a web page"
    vs: "Installed on Windows PCs; dtSearch Web needs a Windows IIS server"
  - label: Source code
    app: "Open source, GPL-3.0"
    vs: "Proprietary"
  - label: How you search
    app: "Any browser, phone included, with nothing to install"
    vs: "The Windows app on each licensed PC, or a site built on dtSearch Web"
  - label: Scanned documents
    app: "Built-in OCR with Tesseract, switched on per scan job"
    vs: "No built-in OCR; dtSearch advises running an OCR program such as Adobe Acrobat first"
  - label: Email
    app: "Not searched"
    vs: "Exchange, Outlook and Thunderbird mail, with nested attachments"
  - label: Search options
    app: "Filters by folder, type, size, date and tag, plus fuzzy search"
    vs: "Over 25 options: Boolean, proximity, fuzzy, stemming, synonyms, regular expressions and more"
  - label: Users and permissions
    app: "No user accounts; everyone with the password sees every indexed file"
    vs: "Each person runs dtSearch with their own Windows access to the files"
chooseApp:
  - "You want no licence fee: sist2 is free, so a whole office can search for the cost of one server."
  - "You want one search page everyone opens in a browser, on a computer or phone, instead of software on every PC."
  - "You have scanned PDFs or photos of documents: sist2 reads them with built-in OCR."
  - "You want thumbnails, archive search (zip, rar, 7z and tar) and a stats page of what fills your disk."
  - "You need an open-source licence (GPL-3.0) and your files and index on your own server."
chooseVs:
  - "You need to search email: dtSearch reads Exchange, Outlook and Thunderbird mail and attachments, and sist2 does not."
  - "You rely on advanced queries such as proximity, stemming, synonyms and regular expressions, or forensic options such as hash and credit card search."
  - "You want a mature commercial product with technical support and a 30-day money-back guarantee; sist2's makers say it is in early development."
  - "People should see only the files their own Windows permissions allow, which sist2's single shared password can't do."
  - "You are a developer who needs a search engine to build into your own program: dtSearch sells SDKs for Windows, Linux and macOS."
moving: "There is nothing to convert: sist2 can't read dtSearch indexes, and builds its own from the same files. Put the folders you searched with dtSearch where sist2 can read them, for example by uploading them through the file manager Cloudgate installs next to sist2. In sist2-admin, create a scan job for that folder, switch on OCR if you have scanned documents, run the job, then start the search page. Schedule the job to run regularly, because new files appear only after the next scan. Saved searches and email indexes don't carry over, so keep dtSearch if you need to search mail."
faq:
  - q: Is sist2 better than dtSearch?
    a: "sist2 is better than dtSearch for a small team that wants free, browser-based search over the files on one server, with OCR for scanned pages. dtSearch is better for searching email, for advanced query options and for anyone who needs a mature, supported commercial product."
  - q: Is sist2 free?
    a: "Yes. sist2 is free and open source under the GPL-3.0 licence, with no paid edition and no price per user, while dtSearch is sold per user, per seat or per server. To run sist2 you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does dtSearch cost compared with sist2?
    a: "As of December 2026, dtSearch's price list shows dtSearch Desktop at $249 for one user, dtSearch Network from $200 per seat for 5 to 24 seats, and dtSearch Web at $1,495 per server, each with a year of updates and support. sist2 has no licence fee; you pay only for the server it runs on."
  - q: Can I import my dtSearch indexes into sist2?
    a: "No. sist2 can't read dtSearch indexes, but it doesn't need them: you point a sist2 scan job at the same folders and sist2 builds its own index from the files."
  - q: Does sist2 search email like dtSearch?
    a: "No. sist2 searches files, including the files inside zip, rar, 7z and tar archives, but not mailboxes. dtSearch searches Exchange, Outlook and Thunderbird email and its attachments."
  - q: Can sist2 or dtSearch search scanned PDFs?
    a: "sist2 can: its built-in OCR reads the text in scanned PDFs, e-books and images once you switch it on in a scan job. dtSearch has no OCR of its own and recommends running scanned files through an OCR program such as Adobe Acrobat before indexing them."
sources:
  - title: dtSearch price list and online store
    url: https://www.dtsearch.com/dtStore.html
  - title: dtSearch order form (PDF)
    url: https://www.dtsearch.com/dtSearchOrderForm.pdf
  - title: dtSearch licence terms
    url: https://www.dtsearch.com/license.htm
  - title: dtSearch search features
    url: https://www.dtsearch.com/PLF_Features_2.html
  - title: dtSearch forensics, PDFs and OCR
    url: https://www.dtsearch.com/PLF_forensics_2.html
  - title: How dtSearch works
    url: https://www.dtsearch.com/PLF_howdtworks.html
  - title: sist2 README (v4.2.3)
    url: https://github.com/sist2app/sist2/blob/v4.2.3/README.md
  - title: sist2 usage guide (v4.2.3)
    url: https://github.com/sist2app/sist2/blob/v4.2.3/docs/USAGE.md
---

### sist2 and dtSearch pricing

As of December 2026, dtSearch's price list shows:

- **dtSearch Desktop**: $249 for a single user, on up to two computers that person uses. It needs Windows.
- **dtSearch Network**: priced per seat, from $200 a seat for 5 to 24 seats down to $55 a seat for 20,000 or more. It needs Windows.
- **dtSearch Web**: $1,495 for a single server, which must run Windows IIS.
- **dtSearch Engine** for developers: $3,500 for a 3-server licence, then $1,095 for each further server.

Each licence includes technical support and updates for a year. After that, dtSearch may charge a renewal fee for further updates. Prices are in US dollars, and the store has a currency selector.

sist2 has no licence fee, no paid edition and no limit on users. Your cost is the server: the search engine sist2 uses is given 2 GB of memory on its own, so plan for a server with 4 GB.

### Hosting: one server or every Windows PC

dtSearch Desktop and Network are Windows programs. Each person who searches needs a licensed copy, and Network licences can share one index across an office. A web search page is a separate product, dtSearch Web, on a Windows IIS server.

sist2 runs on one server and gives everyone the same search page in a browser, on a computer or a phone, with nothing to install. The trade-off is access: sist2 has no user accounts, so everyone with the password sees every indexed file. Index only folders the whole team may read.

### Files, email and scanned documents

Both read the text inside PDFs, Word, Excel and PowerPoint files, HTML and plain text, and both look inside zip, rar and tar archives. Both add only new and changed files when they update an index.

- **Email**: dtSearch searches Exchange, Outlook and Thunderbird mail with nested attachments. sist2 searches files only.
- **Scanned documents**: sist2 has built-in OCR for scanned PDFs, e-books and images. dtSearch has no OCR of its own and advises running an OCR program first.
- **Photos, music and video**: sist2 shows thumbnails and details such as camera, place and song tags. dtSearch indexes image, sound and video metadata.
- **Databases and websites**: dtSearch can index SharePoint, databases and web content. sist2 indexes folders on its server.

### Search options in sist2 and dtSearch

dtSearch lists over 25 search options: Boolean and phrase searches, proximity (words within a set distance), fuzzy search, stemming, synonyms and concept search, wildcards, regular expressions, numeric ranges and forensic options such as hash and credit card search, with relevance ranking and hit highlighting.

sist2 keeps it simpler. You type words in a search box and narrow the results by folder, file type, size, date and tag, with an optional fuzzy search for misspellings and a list or thumbnail grid. With its Elasticsearch backend, the search box also accepts Elasticsearch query syntax.

### Maturity and support

dtSearch is a long-established commercial product with technical support, a 30-day money-back guarantee and SDKs for Windows, Linux and macOS. sist2's own README says it is in early development, and help comes from its documentation and open-source community. Test sist2 on your own files before you rely on it in place of a commercial tool.
