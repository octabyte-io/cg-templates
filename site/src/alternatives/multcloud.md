---
apps:
  openlist:
    fit: "Joins Google Drive, OneDrive, Dropbox, Mega, S3 buckets, WebDAV, SMB and dozens of other storage places into one set of folders in your browser, where you preview, upload, move and share files and copy them between drives with no traffic cap. It has no scheduled sync or backup between clouds and no email migration, which MultCloud has."
    import: no
  alist:
    fit: "The project OpenList was forked from, with the same idea: Google Drive, OneDrive, Dropbox, S3, WebDAV, SMB and over 40 other storage types shown as one set of folders in your browser, with previews, share links, a WebDAV mount and copying between drives with no traffic cap. In June 2025 its original author handed it to a company to run; it is still released under the AGPL-3.0 licence, and a few drivers use AList's own online services. Like OpenList, it has no scheduled sync between clouds."
    import: no
moving: |
  There is nothing to export from MultCloud. Sign in to OpenList or AList as admin, open Manage, then Storages, and add each cloud drive or bucket you had connected to MultCloud; both apps use the same screens. Then remove MultCloud's access in each drive's account settings.
faq:
  - q: "Can OpenList copy files from one cloud to another?"
    a: "Yes. It copies files and folders between any two storages you have added, with no monthly traffic cap; the copies run on your server."
  - q: "Can OpenList sync two clouds on a schedule?"
    a: "No. It has no scheduled or two-way sync between clouds; copies run when you start them."
  - q: "Should I choose OpenList or AList?"
    a: "Choose OpenList if you want the community-run project: it was forked from AList in June 2025, after AList's original author handed AList to a company to run, and it replaced the few AList online services some drivers use with its own. Choose AList if you prefer the original project, which is still released under the AGPL-3.0 licence. Both show your drives as one set of folders, with much the same features."
  - q: "Is OpenList the same as AList?"
    a: "It is a community fork of AList, started in June 2025 after AList's original author handed the project to a company to run. Both are open source under the AGPL-3.0 licence."
---

MultCloud is a web service that connects many cloud drives in one place, so you can browse them together and copy, sync or back up files between them.

People look for an alternative because MultCloud's free plan allows only 5 GB of transfers a month, and its paid plans are priced by data. Others don't want to give a third party the logins to every drive. A self-hosted OpenList shows all your drives in one place, copies between them with no traffic cap, and keeps the drive logins on your own server. AList, the project OpenList was forked from, does the same job.
