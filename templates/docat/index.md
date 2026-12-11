---
tagline: Self-hosted docs hosting with every version a click away.
category: docs-wikis
alternativeTo: [read-the-docs]
ease: easy
easeNote: Build your docs with a tool such as MkDocs or Sphinx, zip the output and upload it with the admin sign-in.
license: MIT
goodFor: Teams that publish docs for several products or releases and keep old versions online
features:
  - title: Host every version
    text: Keep the docs for each release online side by side, and let readers switch between them from a menu on every page.
  - title: Point to the latest
    text: Tag a version as latest, so one link always opens your newest docs.
  - title: Upload in a minute
    text: Drop a zip of your built docs into the upload form, or send it from a script or build pipeline with the docatl tool.
  - title: Use the docs tool you know
    text: Any static HTML works, including MkDocs, Sphinx and mdBook output, and PDFs open in the browser.
  - title: Find a project fast
    text: Search projects by name, star the ones you use most and give each one its own icon.
  - title: Share the right page
    text: Copy a link to the page you are reading, fixed to one version or always pointing to the latest.
  - title: Tidy old releases
    text: Hide versions nobody should read any more from the version menu, or delete them.
switching:
  gain:
    - No ads and no monthly plan for hosting your own company's docs
    - Every product and every version on one web address you control
    - Works with any docs tool, because you upload the finished HTML
  different:
    - DOCAT does not build your docs from Git; you build them and upload the result
    - There is no search across all your docs, only search by project name
    - Anyone with the address can read the docs; there are no private docs per person
    - No page view or search analytics
faq:
  - q: Is DOCAT free?
    a: Yes, DOCAT is free and open source under the MIT licence, with no paid edition. You pay only for the server it runs on.
  - q: Is DOCAT a good alternative to Read the Docs?
    a: Yes, if you already build your docs yourself and want to host them, with every version, on your own server. Read the Docs also builds docs from your Git repository and adds search and analytics; DOCAT only hosts the finished HTML you upload, with no ads and no monthly plan.
  - q: Does DOCAT work with MkDocs and Sphinx?
    a: Yes. DOCAT hosts any static HTML, so you zip the site folder that MkDocs, Sphinx, mdBook or a similar tool builds and upload it as a new version. DOCAT does not write or build docs itself.
  - q: How do I sign in to DOCAT the first time?
    a: Reading needs no sign-in. When you upload, tag or delete docs, your browser asks for a username and password; use admin and the password Cloudgate shows on the app's Sign in card.
  - q: Can I upload docs automatically from my build pipeline?
    a: Yes. DOCAT's command-line tool docatl, or a single web request with curl, uploads a zip as a new version and can tag it as latest. Send the admin username and password with the request, because changes need the sign-in.
  - q: How do I back up self-hosted DOCAT?
    a: "Back up DOCAT's one data volume (docat-data), which holds every uploaded version and the project tokens, and keep a copy of the ADMIN_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack))."
  - q: What server size do I need for DOCAT?
    a: The smallest one Cloudgate offers is enough. DOCAT is one light app that serves files, and the space you need grows only with the docs you upload, up to 100 MB per upload.
screenshots:
  - src: screenshots/projects.webp
    alt: "The DOCAT home page listing five documentation projects for a bike shop, such as booking-api 2.3.0 with 4 versions and shop-website 4.0.0 with 2 versions, each with a coloured icon and a favourite star, beside instance stats showing 5 docs, 10 versions and 14 KB"
    caption: "Every project and how many versions it has, with search and favourites."
  - src: screenshots/docs-version.webp
    alt: "A Booking API docs page for version 2.3.0 with a side menu, a quick-start code block and a list of what is new, and DOCAT's home button, a version menu set to 2.3.0 (latest) and a share button in the corner"
    caption: "Read any version and switch between versions from the menu in the corner."
  - src: screenshots/upload.webp
    alt: "DOCAT's Upload Documentation form with Project and Version fields, an area to drag a zip file into and an Upload button"
    caption: "Upload a new version as a zip from the browser."
---

DOCAT is a free, open-source way to self-host your documentation with every version online, a simple alternative to Read the Docs for teams that already build their docs. You upload the HTML that MkDocs, Sphinx or a similar tool produces, and readers choose the project and the version they need from a menu on every page.

It suits anyone who ships more than one release. A small software firm, for example, can keep the manual for version 2.3 and the manual for 1.9 online together, tag the newest as latest for its website link, and still send a customer who hasn't upgraded straight to the docs for their version.

DOCAT only hosts docs; it does not write or build them. Uploads come from the web form in the browser, or automatically from a build pipeline with the docatl command-line tool or a single curl request, and PDFs work too.

Cloudgate installs DOCAT on a server Cloudgate provides or one you connect and gives it a secure web address. Anyone with the address can read the docs, while uploading, tagging and deleting ask for the admin password Cloudgate creates.
