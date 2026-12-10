---
app: alist
vs: openlist
title: "AList vs OpenList: who runs it, how to move"
description: "AList vs OpenList: the same free, open-source file list for all your cloud drives. AList is the original, run by a company; OpenList is the community fork."
lede: "AList or OpenList comes down to who runs the project: both show all your cloud drives in one web file list, free under the AGPL-3.0 licence, but AList has been run by a company since June 2025 and OpenList is the community-run fork its contributors started then. AList suits people who want the original project. OpenList suits people who want community governance and no reliance on AList's own online services."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid plan; you pay only for the server"
    vs: "Free, with no paid plan; you pay only for the server"
  - label: Hosting
    app: "On your own server; your drive logins stay there"
    vs: "On your own server; your drive logins stay there"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Open source, AGPL-3.0"
  - label: Who runs it
    app: "The original project, handed by its author to a company to run in June 2025"
    vs: "A community-run fork, started in June 2025 by AList contributors"
  - label: Version line
    app: "Version 3 (v3.66.0 in Cloudgate's template)"
    vs: "Version 4 (4.2.9 in Cloudgate's template)"
  - label: Supported storage
    app: "More than 40 kinds, including Google Drive, OneDrive, Dropbox, S3, WebDAV, FTP and SMB"
    vs: "More than 40 kinds, including Google Drive, OneDrive, Dropbox, S3, WebDAV, FTP and SMB"
  - label: Online services
    app: "A few drivers use AList's own online services, for example to refresh tokens"
    vs: "Replaced those AList services with its own"
  - label: Moving between them
    app: "Not needed if you stay on AList"
    vs: "OpenList's guide covers moving from AList, by backup and restore for v3.46 and later"
chooseApp:
  - "You want the original project, from the team that holds the AList name and repository."
  - "You already run AList and are happy with how it is run today."
  - "You want AList's own release line, which still gets regular updates."
chooseVs:
  - "You want a project run by its community rather than by a company."
  - "You would rather your drives didn't rely on AList's own online services."
  - "You are starting fresh and want the version whose future is decided in the open by its contributors."
  - "You want the project whose own documentation explains moving over from AList."
moving: "OpenList's documentation has a guide for moving from AList. Before you start, revoke or redo AList's authorization on drives you connected through a provider's official API, since that guide warns AList's API service may now be run by a third party. In AList, open Manage, then Backup & Restore, and download a backup. Deploy OpenList, sign in as admin and restore that backup under the same menu; the guide says copying the old data folder across only works for AList versions before v3.46, so on v3.66 use backup and restore. Then press Load Default Settings on each settings page and save. Check each storage, and sign in to drives again where needed."
faq:
  - q: Is AList better than OpenList?
    a: "Neither is better on features: OpenList was forked from AList, so both show your cloud drives in one web file list with the same previews, share links and WebDAV. The difference is governance: AList has been run by a company since June 2025, while OpenList is run by its community. Pick AList for the original project and OpenList for community governance."
  - q: Is AList free?
    a: "Yes. AList is free, open-source software under the AGPL-3.0 licence, with no paid plan or locked features, and OpenList is free under the same licence. To run AList you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Was AList sold?
    a: "In June 2025 AList's original author said he had handed the project to a company to run, and that he would keep helping review code. Some AList contributors then started OpenList, a community-run fork. AList itself is still released under the AGPL-3.0 licence."
  - q: Is AList safe to use?
    a: "AList's code is open source under the AGPL-3.0 licence, so anyone can read it. The concerns after its 2025 change of hands were about who runs the project and the online services a few AList drivers call. If that matters to you, OpenList is the community-run fork and replaced those services with its own."
  - q: Can I move from AList to OpenList?
    a: "Yes. OpenList's documentation explains moving from AList: download a backup from AList's Backup & Restore page and restore it in OpenList. For AList v3.46 and later that backup is the way to move; copying the old data folder only works for earlier AList versions."
  - q: Does Cloudgate offer both AList and OpenList?
    a: "Yes. Cloudgate has a template for AList and one for OpenList, so you can deploy either, or both side by side to compare them on your own server."
sources:
  - title: OpenList on GitHub
    url: https://github.com/OpenListTeam/OpenList
  - title: OpenList guide to migrating from AList V3
    url: https://doc.oplist.org/guide/migrate
  - title: AList on GitHub
    url: https://github.com/AlistGo/alist
  - title: AList documentation
    url: https://alistgo.com
  - title: Sina Finance report on AList's change of hands and the OpenList fork (Chinese)
    url: https://finance.sina.com.cn/tech/roll/2025-06-17/doc-infakazh2256364.shtml
---

### Who runs AList and OpenList

AList was created by the developer Xhofe. In June 2025 he said he had handed the project to a company to run, and that he would keep helping review code and make sure releases were built automatically.

Some of AList's contributors then forked it as [OpenList](../../templates/openlist/), which describes itself as a community-driven fork with long-term governance. OpenList's README thanks Xhofe as the original author. Both projects are still released, and both use the AGPL-3.0 licence.

### AList and OpenList features: the same app at heart

Because OpenList began as a copy of AList, the two work the same way:

- More than 40 kinds of storage, from Google Drive, OneDrive, Dropbox, Mega and Proton Drive to S3 buckets, WebDAV, FTP, SFTP, SMB and many Chinese cloud drives, each shown as a folder.
- Previews of PDFs, Office files, photos, videos and music in the browser.
- Share links, folder passwords, and users with their own permissions.
- Built-in WebDAV, so computer and phone file managers can open every drive.
- Copying files from one cloud straight to another, started by hand.

Neither syncs clouds on a schedule. AList is on version 3 and OpenList on version 4, so new features can appear in one before the other.

### AList and OpenList pricing and licence

As of December 2026, neither has a paid plan: AList and OpenList both cost $0 and are open source under the AGPL-3.0 licence. AList's website has a pricing page with no plans on it. With either, you pay for the server it runs on, plus whatever your cloud drives already cost.

### Online services some drivers use

A few AList drivers call services the AList project runs online, for example to refresh the login token for Aliyun Drive's open API or to read captchas. OpenList replaced those services with its own. This matters only if you connect those particular drives; local folders, S3, WebDAV, FTP and SMB don't use them.

### Which one to deploy

If you already run AList and are happy, there is no feature reason to move. If you are starting fresh, or the change of hands worries you, OpenList gives you the same tool run by its community. On Cloudgate both are one-click templates, and you can run both side by side while you decide.
