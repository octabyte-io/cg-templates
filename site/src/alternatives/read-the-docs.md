---
apps:
  docat:
    fit: "Hosts the same built docs, MkDocs, Sphinx, mdBook or any static HTML, with many projects and every version side by side, a version menu on each page and a latest tag so one link always opens the newest docs. You build the docs yourself and upload a zip from the browser, a script or a build pipeline; it does not build from Git, has no search across your docs, no analytics and no private docs per reader."
    import: partly
moving: |
  DOCAT cannot read your Read the Docs projects, but it hosts the same output. Build each version you want to keep with the same MkDocs or Sphinx setup you use on Read the Docs, zip the built HTML folder and upload it as a new version from DOCAT's upload form, signing in as admin with the password Cloudgate created. Tag the newest version as latest. Then add a step to your build pipeline that uploads each release with the docatl tool or one curl request, and point your website's docs link at DOCAT.
faq:
  - q: "Does DOCAT build docs from my Git repository like Read the Docs?"
    a: "No. DOCAT only hosts docs you have already built. Your own build pipeline runs MkDocs, Sphinx or another tool and uploads the result with the docatl tool or a curl request, so each release becomes a new version."
  - q: "Can I keep several versions of my docs online with DOCAT?"
    a: "Yes. Each upload is a version of a project, readers switch between them from a menu on every page, and you can tag one as latest, hide old versions from the menu or delete them."
  - q: "Can I keep docs private in DOCAT?"
    a: "Not per reader. Anyone with the address can read every project, while uploading, tagging and deleting ask for the admin sign-in. Use it for docs that can be read by anyone who has the link."
  - q: "Does DOCAT have search?"
    a: "It searches project names, not the text of your docs. The search built into your docs tool, such as MkDocs search, still works inside each version."
---

Read the Docs builds documentation from a Git repository with tools such as Sphinx and MkDocs and hosts every version of it, with search, pull request previews and downloadable formats. It is free for open-source projects, with adverts, and companies pay for its Business plans to host private or commercial docs.

Teams look for a Read the Docs alternative when they want their docs on their own server, without adverts or a monthly plan. DOCAT does the hosting part: you build the docs as before and upload them, and it keeps every product and every version on one address you control.
