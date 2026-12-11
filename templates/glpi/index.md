---
tagline: A self-hosted IT service desk with an inventory of every device.
category: help-desk
alternativeTo: [servicenow, freshservice, jira-service-management, asset-panda, ezofficeinventory]
ease: some-setup
easeNote: Sign in as glpi with the password Cloudgate generates, then add your technicians, ticket categories and, if you like, a mailbox for tickets.
license: GPL-3.0-or-later
goodFor: Internal IT teams that want tickets and an inventory of every computer in one tool
features:
  - title: Handle IT requests as tickets
    text: Incidents and requests get a timeline of replies, tasks, approvals and solutions, with response-time targets.
  - title: Manage problems and changes
    text: Link recurring incidents to a problem and plan changes with their impact, the ITIL way.
  - title: Know every device
    text: Keep computers, monitors, printers, phones and network devices with serial numbers, locations and status.
  - title: Track software and licences
    text: See which software is installed where and how many licences you have left.
  - title: Give staff a self-service portal
    text: Build request forms and a service catalogue so people ask for help in the right way.
  - title: Write a knowledge base
    text: Keep how-to articles and an FAQ for your technicians or for every member of staff.
  - title: Plan projects and visits
    text: Run IT projects with Gantt and Kanban views, and schedule technicians' interventions.
  - title: Support several sites or clients
    text: Split GLPI into separate entities, each with its own tickets, assets and permissions.
switching:
  gain:
    - No fee per technician and no paid packs for tracking more assets
    - The help desk and a full inventory of your equipment in one tool
    - Tickets, users and asset records stay on your own server
    - Request forms, a self-service portal, dashboards and two-step sign-in are all included
  different:
    - It takes more setup, such as categories, profiles and notifications, before the team starts
    - The screens are dense and use ITIL words such as incident, problem and change
    - There is no importer from ServiceNow, Freshservice or Jira Service Management
    - GLPI AI and some extra plugins come only with Teclib's paid GLPI Network subscription
faq:
  - q: Is GLPI free?
    a: Yes. GLPI is free and open source under the GPL-3.0 licence, and the self-hosted software has no limit on technicians or assets. Its maker, Teclib', sells an optional GLPI Network subscription with support and extra plugins such as GLPI AI; those are not part of this template.
  - q: Is GLPI a good alternative to ServiceNow or Freshservice?
    a: Yes, for small and mid-sized IT teams. GLPI covers the same core of incidents, requests, problems, changes and an asset database, with no fee per technician. ServiceNow is a much larger enterprise platform, and Freshservice is quicker to start with, while GLPI needs more setup.
  - q: How do I sign in to GLPI the first time?
    a: Sign in with the username glpi and the password Cloudgate generated, shown with the app's settings in Cloudgate. GLPI normally creates four accounts with well-known passwords; this template gives glpi a strong password and turns the other three (tech, normal and post-only) off, so no default password is left open.
  - q: How do I self-host GLPI?
    a: "Pick GLPI in Cloudgate's template list and press Set up. Cloudgate installs GLPI and its MariaDB database on your server, gives it a secure web address and secures the default accounts; you then sign in as glpi with the password Cloudgate generated. Before you rely on it, create named accounts, turn on two-factor sign-in and set up backups of its two volumes."
  - q: How do I back up self-hosted GLPI?
    a: "Back up both of its volumes from the same moment: the MariaDB database (glpi-db-data), with your tickets, assets, users and settings, and the data volume (glpi-data), with GLPI's config folder, uploaded documents and plugins. The config folder holds glpicrypt.key, without which the passwords GLPI saves encrypted, such as mail receiver, LDAP and SMTP passwords, cannot be read. Keep a copy of the DB_PASSWORD and DB_ROOT_PASSWORD variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
  - q: How do I update self-hosted GLPI safely?
    a: "Read GLPI's release notes, check that your plugins support the new version, back up both volumes, then change the glpi/glpi image tag in the stack's compose file and deploy. The image updates GLPI's database by itself when the new version starts, so the backup is your way back. After a major update, resume your plugins from Setup, Plugins."
  - q: Can GLPI inventory our computers automatically?
    a: Yes, with the GLPI Agent, a separate free program you install on each Windows, macOS, Linux or Android device. It sends each machine's hardware and software details to GLPI; you can also add equipment by hand.
  - q: Can staff email the help desk?
    a: Yes. Once you add your mailbox in GLPI's settings, it turns incoming emails into tickets and sends email updates to requesters. Email is optional, and GLPI works without it.
  - q: Should I choose GLPI, Zammad or Snipe-IT?
    a: Choose GLPI for an internal IT service desk with a full inventory of computers, licences and network devices. Zammad suits support teams answering customers by email, chat and other channels, and Snipe-IT is a simpler asset tracker built around checking equipment in and out.
  - q: Can I import my tickets from ServiceNow, Freshservice or Jira Service Management?
    a: No, GLPI has no built-in importer for those tools. Most teams start fresh in GLPI and keep the old system read-only for past tickets.
afterDeploy:
  lede: "To self-host GLPI with Cloudgate, deploy the template, then sign in as glpi with the password Cloudgate generated. After that, create named accounts for your technicians, turn on two-factor sign-in, back up GLPI's database and data volume together, and check your plugins before each upgrade."
  signIn: |
    Open GLPI's address and sign in with the user name `glpi` and the password Cloudgate generated, shown as `ADMIN_PASSWORD` on the stack's **Variables** tab. GLPI normally ships four accounts with publicly known passwords; on the first start this template gives `glpi` the generated password and turns off the other three (`tech`, `normal` and `post-only`). It does this only once, so changing `ADMIN_PASSWORD` later changes nothing; change the password in GLPI instead.

    Then lock it down:

    - **Give each technician and requester their own account** under **Administration** → **Users**, with the [profile](https://help.glpi-project.org/glpi-12/administration/profiles) that fits their work, instead of sharing the `glpi` super-admin login.
    - **Turn on two-factor sign-in.** Each person sets it up from their preferences, on the **Two-Factor Authentication (2FA)** tab, with an authenticator app. To make it compulsory, turn on **Enforce 2FA** under **Setup** → **Security**, where you can also set a password policy and see and revoke active sessions.
  domain: |
    GLPI builds the links in its notification emails from the `GLPI_URL` variable, and Cloudgate fills it in once, at setup. The template copies `GLPI_URL` into GLPI's own address setting at every start, so if you add or change the domain later (see [using your own domain](/guides/use-your-own-domain/)), set `GLPI_URL` on the stack's [**Variables** tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file) to the full new address with `https://`, such as `https://helpdesk.example.com`, and deploy again. A change made in GLPI's own settings is replaced at the next start.
  backup: |
    GLPI keeps its data in two volumes, and a restore needs both from the same moment, plus the database passwords:

    - **`glpi-db-data`**, the MariaDB database: tickets, assets, users, profiles and settings.
    - **`glpi-data`**, GLPI's folder at `/var/glpi`: the `config` folder, the `files` folder with uploaded documents and attachments, plugins installed from the marketplace, and logs. GLPI's [update guide](https://glpi-install.readthedocs.io/en/latest/update.html) singles out the `glpi.key`, `glpicrypt.key`, `oauth.pem` and `oauth.pub` files in the config folder. GLPI encrypts the passwords and tokens it saves, such as mail receiver, LDAP and SMTP passwords and API tokens, with `glpicrypt.key`, so a database restored without its key cannot use them.
    - **`DB_PASSWORD`** and **`DB_ROOT_PASSWORD`** on the stack's **Variables** tab. MariaDB sets these passwords only when it first creates the database, so a restored database still expects the old ones. Keep a copy with your backups.

    To copy both volumes from the same moment, open the stack's **Volume backups** tab, choose **Add a backup** and keep **The whole stack**. It copies every volume to your S3-compatible storage on the schedule you set, and stops the stack for the copy because GLPI runs a MariaDB database. **Restore** on that backup puts both volumes back together. [How backups work for apps you run with Cloudgate](/guides/backup-and-restore/) has the steps, and Cloudgate's user guide explains each field in [back up a whole Compose stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack) and [restore a moment of a whole-stack backup](https://cloudgate.octabyte.io/docs/guide/backups#restore-a-moment-of-a-whole-stack-backup).
  upgrade: |
    The template pins exact versions in its compose file (`glpi/glpi:12.0.2` and `mariadb:11.8.9` at the time of writing). To upgrade:

    1. Read GLPI's [release notes](https://github.com/glpi-project/glpi/releases) for the versions between yours and the new one, and check under **Setup** → **Plugins** that each plugin you use has a version for it.
    2. Back up both volumes (press **Run now** on the stack's whole-stack backup). The official image updates GLPI's database by itself when the new version starts, and going back to the old image does not undo that; your backup is the way back.
    3. Change the `glpi/glpi` image tag in the stack's **Compose file** and **Deploy**. Keep a pinned version rather than `latest`.
    4. Check your plugins. GLPI suspends plugins when it detects new files and resumes them by itself only after a minor or bug-fix update; after a bigger one, resume them from the plugins page under **Setup** → **Plugins**. Plugins updated from the marketplace need enabling again afterwards.

    The template sets `MARIADB_AUTO_UPGRADE`, so when you move the `mariadb` image to a newer version, MariaDB checks whether its upgrade step is needed and runs it before it starts. GLPI 12 needs MariaDB 10.11 or later.
  sources:
    - title: "GLPI: Official Docker images"
      url: https://github.com/glpi-project/docker-images
    - title: "GLPI installation guide: Update"
      url: https://glpi-install.readthedocs.io/en/latest/update.html
    - title: "GLPI 12 documentation: Security"
      url: https://help.glpi-project.org/glpi-12/setup/security
    - title: "GLPI 12 documentation: Manage my preferences (two-factor authentication)"
      url: https://help.glpi-project.org/glpi-12/manage-my-preferences/manage-my-preferences
    - title: "GLPI 12 documentation: Users"
      url: https://help.glpi-project.org/glpi-12/administration/users
    - title: "GLPI 12 documentation: Profiles"
      url: https://help.glpi-project.org/glpi-12/administration/profiles
    - title: "GLPI 12 documentation: Plugins"
      url: https://help.glpi-project.org/glpi-12/setup/plugins
    - title: "GLPI releases"
      url: https://github.com/glpi-project/glpi/releases
    - title: "GLPI source: encrypted fields (GLPIKey)"
      url: https://github.com/glpi-project/glpi/blob/main/src/GLPIKey.php
    - title: "MariaDB: Docker Official Image environment variables"
      url: https://mariadb.com/docs/server/server-management/automated-mariadb-deployment-and-administration/docker-and-mariadb/mariadb-server-docker-official-image-environment-variables
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The GLPI home dashboard for a small company: coloured tiles counting software, computers, network devices, phones, licences, monitors, racks and printers, donut charts of computers by manufacturer and monitors by model, a stacked bar chart of ticket status by month, counters for tickets, late tickets, problems and changes, and bar charts of top requesters and ticket categories, with the main menu on the left"
    caption: "The dashboard: assets, tickets, problems and changes at a glance."
  - src: screenshots/tickets.webp
    alt: "The GLPI tickets list with counters for incoming, pending, assigned, solved and closed tickets, and a table of nine tickets such as Office colour printer jams on every print, Backup failed last night on SRV-01 and Cannot connect to the warehouse Wi-Fi, each with status, priority, requester and category"
    caption: "Every IT request in one list, with its status and priority."
  - src: screenshots/ticket.webp
    alt: "A GLPI ticket titled Laptop battery drains in two hours, showing the request and a technician's follow-up in a timeline, tabs for approvals, knowledge base, items, costs, problems and changes on the left, and a panel on the right with type, category Hardware, status, urgency, impact, priority and requester"
    caption: "A ticket's conversation, with its category, priority and linked items."
  - src: screenshots/computers.webp
    alt: "The GLPI computers inventory listing machines named WS-100 and SRV-01 and so on, with status In use or In stock, manufacturer Lenovo, Dell, HP or Apple, serial number, type laptop, desktop or server, location and last update"
    caption: "The computer inventory, with serial numbers, locations and status."
---

GLPI is a free, open-source IT service desk and asset inventory that you can self-host, an alternative to ServiceNow, Freshservice and Jira Service Management for internal IT teams. It turns every IT request into a ticket and keeps a record of every computer, monitor, printer, phone, software licence and network device your organisation owns.

Technicians see each ticket's history, link it to the laptop or printer it is about, and track problems and planned changes. Staff can ask for help through request forms and a self-service portal, and read answers in the knowledge base. A two-person IT team at a regional chain of opticians, for example, could log every till and printer fault from five shops, see which shop's machines fail most often, and know which laptops are due for replacement.

GLPI works in any web browser. It can turn emails into tickets once you add a mailbox, sign people in with your company directory, and fill in its inventory automatically from the free GLPI Agent installed on each computer.

Cloudgate installs GLPI on a server Cloudgate provides or one you connect, with its database, and gives it a secure web address. Sign in as glpi with the password Cloudgate generates. The template has already turned off GLPI's other default accounts, so no well-known password is left open.
