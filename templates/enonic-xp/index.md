---
tagline: A self-hosted headless CMS with a drag-and-drop page editor.
category: websites
alternativeTo: [contentful, storyblok, sanity, sitecore, prismic]
ease: some-setup
easeNote: You sign in as the admin user su with the password Cloudgate shows; a developer then adds your content types and connects your website or app.
license: GPL-3.0-only AND Enonic-2.0
goodFor: Teams with a developer or agency running several websites or languages from one place, with a visual page editor
features:
  - title: Organise content in a tree
    text: Keep pages, articles, images and documents in folders that mirror your website, and find anything with search and filters.
  - title: Build pages by drag and drop
    text: Editors place and arrange the page parts your developer has built and see the real page while they edit.
  - title: Review before it goes live
    text: Mark work as in progress or ready, send publish requests to colleagues, and publish now or at a set time.
  - title: Go back to any version
    text: Every save and publish is kept, so you can compare two versions and restore an earlier one.
  - title: Run several sites and languages
    text: Give each website or brand its own project, and add language layers that copy content from the main site until you translate it.
  - title: Prepare images once
    text: Upload images in bulk, set the focal point, crop and make basic edits, and use them across your sites.
  - title: Feed any website or app
    text: Websites and apps fetch your content through a GraphQL API, with ready-made support for Next.js and live preview in the editor.
  - title: Control who can do what
    text: Create users, groups and roles, and set permissions on any part of the content tree.
switching:
  gain:
    - No fee per editor, record or API call; you pay only for your server
    - Your content and images stay on your own server
    - A drag-and-drop page editor, which Contentful and Sanity don't have
    - Several websites and language versions in one installation
  different:
    - Content types and page parts are built in code by a developer, not in the editor
    - The editor, Content Studio, is free but source-available, and AI, content variants and a few other extras need a paid Enonic licence
    - No importer from Contentful, Storyblok or Sanity, so moving content takes a developer
    - It needs more server memory than most headless CMSs
faq:
  - q: Is Enonic XP free?
    a: Yes, Enonic XP and its Content Studio editor are free to self-host for your own organisation, and you pay only for your server. The XP platform's code is published under the GPL-3.0 licence, while Content Studio is source-available under the Enonic License 2.0, and its AI features, content variants and a few other extras need a paid Enonic subscription.
  - q: Is Enonic XP a good alternative to Contentful or Storyblok?
    a: Yes, Enonic XP suits you if you have a developer and want your content on your own server. Like Contentful it delivers content to websites and apps through an API, and like Storyblok it has a visual page editor; its marketplace of ready-made add-ons is smaller than either.
  - q: What does headless CMS mean, and do I need a developer?
    a: A headless CMS stores and manages your content while your website or app, built separately, fetches it through an API. You need a developer for Enonic XP, because content types, page parts and the website itself are built in code; after that, editors work without code.
  - q: How do I sign in to Enonic XP the first time?
    a: Open your Enonic XP web address with /admin at the end and sign in with the user name su and the password Cloudgate shows for this app. su is the built-in administrator; create named accounts for your team in the Users tool.
  - q: How do I self-host Enonic XP?
    a: "Pick Enonic XP in Cloudgate's template list and press Set up. Cloudgate installs Enonic XP with its Content Studio editor on your server and gives it a secure web address; you then sign in at /admin as su with the password Cloudgate generated. Before you rely on it, set up backups of its volumes, with the stack stopped while they are copied."
  - q: How do I back up self-hosted Enonic XP?
    a: "Back up the blobstore (enonic-xp-blob) and the index (enonic-xp-index) from the same moment, because the index and the blobs it points to must match; the snapshots volume (enonic-xp-snapshots) holds any snapshots you took. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume in one run to S3-compatible storage on a schedule, and Restore puts them back together. Turn on Stop the stack while it runs, so the copies are taken while Enonic XP is stopped."
  - q: How do I update self-hosted Enonic XP safely?
    a: "Read Enonic's release notes for every feature release between yours and the new one, back up the stack, then change the enonic/xp image tag in the stack's compose file and deploy. A single Enonic XP server is offline while it restarts on the new version. Apps built for XP 8, including Content Studio, keep working across 8.x releases."
  - q: Can I move my content from Contentful, Storyblok or Sanity?
    a: Not directly. Enonic XP has no importer for those services, so a developer recreates your content types in code and brings your entries and images across through Enonic's APIs.
  - q: Can Enonic XP run several websites and languages?
    a: Yes. In Enonic XP, each website or brand can be its own project, and a language layer copies content from a parent project until an editor translates each item. Automatic AI translation is a paid extra.
  - q: What server size do I need for Enonic XP?
    a: Enonic recommends at least 4 GB of memory and 2 CPU cores for a server running Enonic XP, because it includes its own search index. Cloudgate sets everything up in one app, and you can move to a bigger server as your content grows.
afterDeploy:
  lede: "To self-host Enonic XP with Cloudgate, deploy the template, then sign in at /admin as su with the password Cloudgate generated and open Content Studio. After that, give your team named accounts, back up the blobstore and index together with the stack stopped, and read the release notes before each upgrade."
  signIn: |
    Open `/admin` at Enonic XP's address and sign in with the user name `su` and the password Cloudgate generated, shown as `SU_PASSWORD` on the stack's **Variables** tab. `su` is Enonic XP's built-in super user, with unrestricted access; Enonic describes it as the account for privileged tasks and for getting started before other users exist. Content Studio, the editing app, is installed on the first start; if Enonic's download server could not be reached then, install it from the **Applications** tool.

    Then lock it down:

    - **Give your team named accounts** instead of sharing `su`. Enonic's [ID providers guide](https://developer.enonic.com/docs/platform/stable/security/idproviders) advises against adding people to the built-in **System** ID provider: install an ID provider app from Enonic Market (the [Users guide](https://developer.enonic.com/docs/platform/stable/admin/users) names the Simple ID provider, which keeps users in Enonic XP itself), create it in the **Users** tool and add each person there with the roles they need.
    - **Change the `su` password** by setting `SU_PASSWORD` on the stack's **Variables** tab and deploying again. The template passes Enonic XP a hash of that variable at every start, so the variable is always the current password.
  domain: |
    Enonic XP is not told its own address anywhere in this template, so a new domain only needs adding on the stack's **Domains** tab (see [using your own domain](/guides/use-your-own-domain/)). After the change, sign in at the new address followed by `/admin`, and point your website or app at the new address for its API calls.
  backup: |
    Enonic XP keeps its content in two folders that must be restored from the same moment, and Enonic's [Docker guide](https://developer.enonic.com/docs/platform/stable/deployment/docker) lists the others this template keeps:

    - **`enonic-xp-blob`**, the blobstore: the files, text and binary, in which Enonic XP keeps most of its data, including your content and uploaded images.
    - **`enonic-xp-index`**, the indexes: the metadata index, which holds the repository, branch and tree structure and the version history, and the search index. Enonic's [backup and restore guide](https://developer.enonic.com/docs/platform/stable/deployment/backup-restore) says the blobstore must be intact from the same moment as the index snapshot, and that a restore must use the same Enonic XP version the backup came from.
    - **`enonic-xp-snapshots`**, index snapshots, if you take any (with the Enonic CLI or a management app from Enonic Market).
    - **`enonic-xp-deploy`**, **`enonic-xp-data`** and **`enonic-xp-work`**: the Content Studio app, extra data such as dumps, and caches such as resized images. Enonic counts them as less important; the template downloads Content Studio again if it is missing.

    `SU_PASSWORD` is not stored in the volumes, so a restored stack uses whatever the variable holds; keep a copy with your backups all the same.

    To copy every volume in one run, open the stack's **Volume backups** tab, choose **Add a backup** and keep **The whole stack**. It copies every volume to your S3-compatible storage on the schedule you set. Turn on **Stop the stack while it runs** yourself: it starts on by itself only for database images, and Enonic XP writes its index while it runs, so copying it while stopped keeps the index and blobstore in step. **Restore** on that backup puts every volume back together. [How backups work for apps you run with Cloudgate](/guides/backup-and-restore/) has the steps, and Cloudgate's user guide explains each field in [back up a whole Compose stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack) and [restore a moment of a whole-stack backup](https://cloudgate.octabyte.io/docs/guide/backups#restore-a-moment-of-a-whole-stack-backup).
  upgrade: |
    The template pins exact versions in its compose file: `enonic/xp:8.1.3-ubuntu` for Enonic XP, and Content Studio 6.1.0 in the `enonic-xp-apps` service's `CS_VERSION` and `CS_SHA1`. To upgrade:

    1. Read Enonic's [release notes](https://developer.enonic.com/docs/platform/stable/release) for every feature release between yours and the new one. Enonic's [upgrading guide](https://developer.enonic.com/docs/platform/stable/upgrade) says apps built for XP 8 keep working across 8.x releases.
    2. Back up the stack (press **Run now** on its whole-stack backup) and keep the backup until the new version runs well. A restore needs the Enonic XP version the backup was taken with, so note the old image tag too.
    3. Change the `enonic/xp` image tag in the stack's **Compose file** and **Deploy**. Enonic says a single server cannot be upgraded without downtime, so the site is offline while Enonic XP stops and starts again, which can take a few minutes.

    To move to a newer Content Studio, set `CS_VERSION` to the new version and `CS_SHA1` to its checksum, published beside each release in Enonic's repository (the `.jar.sha1` file under `repo.enonic.com/public/com/enonic/app/contentstudio/`), then deploy. The template replaces the old copy at the next start.
  sources:
    - title: "Enonic XP: Docker image"
      url: https://developer.enonic.com/docs/platform/stable/deployment/docker
    - title: "Enonic XP: Backup and restore"
      url: https://developer.enonic.com/docs/platform/stable/deployment/backup-restore
    - title: "Enonic XP: Upgrading"
      url: https://developer.enonic.com/docs/platform/stable/upgrade
    - title: "Enonic XP: Release notes"
      url: https://developer.enonic.com/docs/platform/stable/release
    - title: "Enonic XP: ID providers"
      url: https://developer.enonic.com/docs/platform/stable/security/idproviders
    - title: "Enonic XP: Users"
      url: https://developer.enonic.com/docs/platform/stable/admin/users
    - title: "Enonic XP: System configuration (su password)"
      url: https://developer.enonic.com/docs/platform/stable/config/system
screenshots:
  - src: screenshots/content-tree.webp
    alt: "Enonic Content Studio showing the content tree of a bakery website, with folders for news, breads, cakes and pastries, our shops, classes and events, catering and images, each marked Online or Offline, and an Autumn menu banner image previewed on the right"
    caption: "The content tree: every page, folder and image of the site, with what is live and what is still offline."
  - src: screenshots/image-editor.webp
    alt: "The Content Studio image editor with caption, alternative text, artist, copyright and tags fields on the left and an Autumn menu banner in crop mode on the right, with Apply and close buttons"
    caption: "Editing an image: add a caption and alt text, then crop, set the focus point, rotate or flip it."
  - src: screenshots/publishing-wizard.webp
    alt: "The Content Studio Publishing Wizard for a bakery website, warning that three items are still in progress, listing the folders and images that will go live with it, with Add comment, Schedule and Publish now buttons"
    caption: "Publishing a site: see what goes live with it, mark drafts as ready, and publish now or on a schedule."
  - src: screenshots/language-layer.webp
    alt: "The Norwegian layer of the bakery website in Content Studio, with a Norwegian flag and the same folders as the English site, each marked with a layer icon to show it is inherited and not yet translated"
    caption: "A Norwegian language layer that starts with the English site's content, ready to translate item by item."
---

Self-hosted Enonic XP is a headless CMS that keeps the content of your websites and apps on your own server, as an alternative to Contentful, Storyblok and Sanity. Editors work in Content Studio, Enonic's editor, where content sits in a tree like your website and pages are built by dragging page parts into place, with the real page shown as they edit.

Because it is headless, a developer builds your content types, page parts and the website or app that shows them, usually with Next.js or another front end that reads Enonic's GraphQL API. After that, editors work without code. A chain of garden centres, for example, could run a website for each country from one installation, with a Norwegian layer that copies the English pages until each one is translated, and managers approving changes before they go live.

Enonic XP is partly open source: the XP platform's code is under the GPL-3.0 licence, while Content Studio is free to use but source-available under Enonic's own licence, and AI tools, content variants and a few other extras need a paid Enonic subscription.

Cloudgate installs Enonic XP and Content Studio on a server Cloudgate provides or one you connect, and gives it a secure web address. Sign in at /admin as su with the password Cloudgate shows, then add your team in the Users tool.
