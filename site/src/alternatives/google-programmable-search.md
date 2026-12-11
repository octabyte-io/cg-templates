---
apps:
  fess:
    fit: "Does the same job on your own server: its crawler reads your website, PDF and Office files, and gives you a search page, a box to embed in your site with JavaScript, and a JSON API, with no ads and no query limits beyond your server. It can also search pages behind a login, shared folders and databases, with results that follow who is signed in. It needs a server with at least 4 GB of memory, someone has to set up what to crawl, and its index is only as fresh as its last crawl."
    import: no
moving: |
  Nothing moves from Google's index: Fess builds its own. Sign in to Fess's admin console, add your website under Crawler, then Web, with its address and any parts to leave out, and start the Default Crawler from System, then Scheduler, or wait for its nightly run. Check the results on Fess's own search page, add synonyms or key matches for words people search for, then replace Google's search code on your site with Fess's JavaScript search box, following the Google Site Search and Custom Search section of Fess's migration guide. If your site used the Custom Search JSON API, point those calls at Fess's JSON search API instead.
faq:
  - q: "Is Google Programmable Search Engine free?"
    a: "Partly. The search box is free but shows ads, unless your organisation qualifies as a non-profit, school or government body and switches them off. The Custom Search JSON API gave 100 free searches a day and charged $5 per 1,000 after that, up to 10,000 a day; Google closed it to new customers, and existing customers have until 1 January 2027 to move to another solution."
  - q: "Can Fess replace the Custom Search JSON API?"
    a: "Yes, for searching your own sites and files. Fess has a JSON search API that returns results from everything it has crawled, so you change your code to call Fess instead of Google. It does not search the whole web, only the sites, folders and databases you tell it to crawl."
  - q: "Does Fess show ads?"
    a: "No. Fess is open source under the Apache 2.0 licence, has no ads and no paid edition, and every search stays on your server."
  - q: "Can Fess search pages that Google can't see?"
    a: "Yes. Fess can crawl pages behind a login, an intranet, Windows shared folders and databases, and shows each result only to the people allowed to see it when you connect it to LDAP, Active Directory or single sign-on."
---

Google Programmable Search Engine, formerly Google Custom Search, puts Google search results for your own website into a search box on your pages. The search box is free with ads; the Custom Search JSON API, which developers used to build their own search pages, charged per query and is closed to new customers, with existing customers given until 1 January 2027 to move.

People look for an alternative because they want site search without ads, need to search pages Google can't reach, or used the JSON API and have to replace it. Fess, an open-source search server, crawls your site and files on your own server and gives you a search box and an API with no ads and no fee per query; in return, you run the server and decide what it crawls.
