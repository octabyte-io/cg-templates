---
tagline: Sell courses and memberships, with a community, on your own server.
category: education
alternativeTo: [teachable, thinkific, skool, kajabi, circle]
ease: some-setup
easeNote: You open a one-time setup link to create your academy and admin account (the setup screen is in Spanish), then connect your email service and, to sell, your own Stripe account.
license: SUL-1.0
goodFor: Trainers and small academies selling courses and memberships with a community, happy to use beta software
features:
  - title: Build courses in sections
    text: Add lessons as text, video, PDF, quizzes or uploaded SCORM packages, and release them over time after a student joins.
  - title: Sell courses and memberships
    text: Put a price on a single course or sell monthly to yearly memberships with an optional trial, paid by card through your own Stripe account.
  - title: Enrol students yourself
    text: Invite students one by one or in bulk into access groups, or let people request a place and approve them with one click.
  - title: Exams and certificates
    text: Grade quizzes and exams and issue PDF certificates that students can verify and add to LinkedIn.
  - title: A community next to your courses
    text: Members post, reply and mention each other, chat in rooms or direct messages, and share files in a resource library.
  - title: Keep students coming back
    text: Points, challenges, streaks and badges, automatic messages and a list of members at risk of dropping out.
  - title: Live classes
    text: Schedule live classes on a calendar and run them through Zoom.
  - title: Optional AI helpers
    text: Draft course content, grade answers against a rubric and offer an AI tutor, using your own key from an AI provider.
switching:
  gain:
    - No monthly plan and no fee per student or per sale from Didacta itself
    - Courses, community, memberships and live classes in one place instead of several paid tools
    - Card payments go straight to your own Stripe account
    - Students, courses and sales records stay on your server
  different:
    - Didacta is early beta software, with frequent updates and rough edges to expect
    - It is fair-code, not open source; single sign-on, SCIM and full white-label need a paid Enterprise licence
    - No import from Teachable, Thinkific, Skool or Kajabi, and no phone app for students
    - You set up your own email service; until then invitations and reminders are not sent
faq:
  - q: Is Didacta free?
    a: Yes, the Didacta Community edition is free to self-host for your own academy, with no fee per student or per sale; you pay only for your server and Stripe's card fees. Single sign-on, SCIM user provisioning and full white-label are part of a paid Enterprise licence.
  - q: Is Didacta open source?
    a: No, Didacta is fair-code, not open source. Its code is public under the Didacta Sustainable Use License, which lets you run and change it for your own business, but offering Didacta as a paid hosted service or reselling it for others needs an agreement with its makers, VA360 LABS.
  - q: Is Didacta a good alternative to Teachable or Thinkific?
    a: Yes, if you want courses, paid memberships and a member community on your own server without a monthly plan, and you are comfortable with beta software. Teachable and Thinkific are mature hosted services with phone apps and support teams; Didacta is newer, browser-only and you run it yourself.
  - q: How do I sign in to Didacta the first time?
    a: You open your Didacta address with the one-time setup link that Cloudgate shows with the app's settings. A short wizard, currently in Spanish, asks for your academy's name, the optional features you want and your admin name, email and password; after that you sign in normally.
  - q: How do I self-host Didacta?
    a: "With Cloudgate, you pick Didacta from the catalogue and install it. Cloudgate sets up Didacta, PostgreSQL and Redis on your server and gives it a secure web address. Then open /setup with the setup token from the stack's Variables tab to create your academy and admin account, add an email server, and set up backups before you rely on it."
  - q: How do I back up self-hosted Didacta?
    a: "Back up the PostgreSQL volume (didacta-postgres-data) and the data volume (didacta-data) from the same moment. The data volume holds uploads, certificates and the encryption key Didacta creates on its first start; without it, the Stripe, email and single sign-on credentials saved in the database cannot be read. Keep a copy of the AUTH_SECRET, AI_CONFIG_ENCRYPTION_KEY and POSTGRES_PASSWORD variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
  - q: How do I update self-hosted Didacta safely?
    a: "Read the release notes for every version between yours and the new one, back up both volumes, then change the image tag and DIDACTA_CORE_VERSION in the stack's compose file and deploy. Didacta migrates its database when the new version starts, and an older version cannot use the changed database, so going back means restoring the backup. Until version 1.0, only the newest release is supported."
  - q: Can I move my courses to Didacta from another platform?
    a: Partly. Didacta documents a migrator for WordPress sites running LearnDash, installed as an extra module, that brings over courses, lessons, quiz titles without their questions, users and enrolments, but not groups, student progress, files or passwords. You can also upload SCORM 1.2 or 2004 packages as lessons. There is no import from Teachable, Thinkific, Skool or Kajabi.
  - q: Is Didacta ready for a live school?
    a: Didacta is in public beta, at version 0.1.0-beta.24 in November 2026, so expect frequent updates and some rough edges. Try it with a small group first and keep backups before you move a paying school to it.
  - q: Can students use Didacta on their phones?
    a: Yes, in the phone's web browser. Didacta has no phone or tablet app; courses, the community and messages all open in the browser.
afterDeploy:
  lede: "To self-host Didacta with Cloudgate, deploy the template, then open /setup with the one-time setup token from the stack's Variables tab to create your academy and admin account. After that, add an email server, back up the database and the data volume (it holds Didacta's encryption key) together, and read the release notes before each upgrade."
  signIn: |
    Open `/setup?token=` followed by the value of `DIDACTA_SETUP_TOKEN` from the stack's **Variables** tab, at the address you will keep using. The wizard names your academy, chooses its modules and creates the first administrator, with a password of at least 12 characters. It works once: after that `/setup` is closed, and you sign in normally.

    Then lock it down:

    - **Turn on two-factor sign-in** for your account: open `/account`, the **Security** tab, **Set up MFA**, and scan the code with an authenticator app. To make it compulsory for every administrator, add `DIDACTA_REQUIRE_MFA_ADMIN: "true"` to the `didacta` service in the stack's **Compose file** and deploy again.
    - **Add an email server.** This template leaves Didacta's email off, and invitations and password resets depend on it. Enter your server under **Administration** → **Settings** → **Notifications**, where you can also send a test email; Didacta stores those details encrypted.
    - **Invite people** from **Administration** → **Users & roles** → **Invite person** instead of sharing your login. Public sign-up is closed by default, so accounts come only from invitations, purchases and registrations you set up; keep it that way.
  domain: |
    Didacta finds your academy by the address in each request: the wizard registers the address you opened it from as the academy's main domain, and any address that is not registered answers 404. If you add a domain later (see [using your own domain](/guides/use-your-own-domain/)):

    1. Add it under **Administration** → **Tenants** while signed in as the first administrator. Every address must be added exactly; there are no wildcards.
    2. On the stack's **Variables** tab, change `WEB_PUBLIC_URL` to the full new address, such as `https://learn.example.com`, and `WEB_PUBLIC_HOST` to the host name alone. Cloudgate fills both in once, at setup. Deploy again.

    Didacta builds the links in its emails from the academy's main domain first, and the main domain cannot be removed, so run the setup wizard from the address you intend to keep.
  backup: |
    Didacta's own [backup guide](https://docs.didacta.io/en/installation/backups/) names two things to save, and a restore needs both from the same moment:

    - **`didacta-postgres-data`**, the PostgreSQL database: your academy, users, courses, enrolments, sales and settings.
    - **`didacta-data`**, Didacta's folder at `/app/data`: course uploads, certificates and the **encryption key** Didacta creates on its first start (`/app/data/secrets/.didacta-secret-key`). Without that key, the Stripe, email, single sign-on and Zoom credentials saved in the database cannot be read, and this volume is the only copy of it.
    - **`AUTH_SECRET`**, **`AI_CONFIG_ENCRYPTION_KEY`** and **`POSTGRES_PASSWORD`** on the stack's **Variables** tab. Changing `AUTH_SECRET` signs everyone out, `AI_CONFIG_ENCRYPTION_KEY` encrypts the AI provider keys saved in the app, and PostgreSQL keeps the password it was created with. Keep a copy of all three with your backups.

    `didacta-redis-data` holds Redis's working data and is not on Didacta's list. To copy every volume from the same moment, open the stack's **Volume backups** tab, choose **Add a backup** and keep **The whole stack**. It copies every volume to your S3-compatible storage on the schedule you set, and stops the stack for the copy because Didacta runs a PostgreSQL database. **Restore** on that backup puts every volume back together. [How backups work for apps you run with Cloudgate](/guides/backup-and-restore/) has the steps, and Cloudgate's user guide explains each field in [back up a whole Compose stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack) and [restore a moment of a whole-stack backup](https://cloudgate.octabyte.io/docs/guide/backups#restore-a-moment-of-a-whole-stack-backup).
  upgrade: |
    The template pins an exact version (`ghcr.io/va360labs/didacta-community:0.1.0-beta.24` at the time of writing). Didacta is in beta, and until version 1.0 its makers support only the newest release, so plan to keep up. To upgrade:

    1. Read the [release notes](https://github.com/va360labs/didacta-io/releases) for every version between yours and the new one. Changes between betas are listed there, and breaking changes always come with a migration note. Didacta's [upgrading guide](https://docs.didacta.io/en/installation/upgrading/) also lists behaviour changes since earlier betas.
    2. Back up the volumes (press **Run now** on the stack's whole-stack backup). Didacta applies its database migrations when the new version starts, and its guide warns never to roll back the image alone: an older version cannot use a database a newer one has changed, so going back means restoring this backup with the old version.
    3. In the stack's **Compose file**, change both the image tag and `DIDACTA_CORE_VERSION` to the new version, and **Deploy**. If a migration fails, Didacta stops on start without changing your data; its log on the stack's **Logs** tab says why.
  sources:
    - title: "Didacta: Backups"
      url: https://docs.didacta.io/en/installation/backups/
    - title: "Didacta: Upgrading Didacta, versioning and update policy"
      url: https://docs.didacta.io/en/installation/upgrading/
    - title: "Didacta: Setup wizard"
      url: https://docs.didacta.io/en/installation/setup-wizard/
    - title: "Didacta: Email"
      url: https://docs.didacta.io/en/configuration/email/
    - title: "Didacta: Environment variables"
      url: https://docs.didacta.io/en/configuration/environment-variables/
    - title: "Didacta: Branding and own domain"
      url: https://docs.didacta.io/en/configuration/branding/
    - title: "Didacta: Authentication API (MFA)"
      url: https://docs.didacta.io/en/api/authentication/
    - title: "Didacta: Visual walkthrough"
      url: https://docs.didacta.io/en/installation/visual-walkthrough/
screenshots:
  - src: screenshots/course-catalog.webp
    alt: "The Didacta course catalogue for a made-up pottery school, with a search box, a topic filter and four course cards: Kiln firing guide, Hand-building mugs, Glazing at home and Wheel throwing for beginners, each with its topic, about 3 hours and a Start link, beside a sidebar with Community feed, Courses, Certificates, Calendar, Members, Messages, Leaderboard and Challenges"
    caption: "What students see: your published courses, with a sidebar for the community and messages."
  - src: screenshots/course-editor.webp
    alt: "The Didacta course editor for Wheel throwing for beginners, showing a price field with a currency menu and a Put on sale button, a Published badge with Edit, Preview and Archive, counts of 2 sections, 6 lessons and 90 minutes, and a certificate template picker"
    caption: "Set a course's price, publish it and pick the certificate students get at the end."
  - src: screenshots/course-lessons.webp
    alt: "The lessons of a Didacta course arranged in two sections, Getting started and Your first bowl, with lessons such as Centring on the wheel, Pulling walls and Trimming the foot, Add lesson and Add section buttons, and a Scheduled release form that unlocks lessons every 7 days"
    caption: "Arrange lessons into sections and release them gradually after a student joins."
  - src: screenshots/admin-dashboard.webp
    alt: "The Didacta admin panel showing a link for new members to sign up and counters for active users, published courses, enrolments, certificates issued and completion rate, with an admin menu for users, enrolment requests, invitations, access groups, community spaces and course categories"
    caption: "The admin panel: members, enrolments, certificates and completion at a glance."
---

Didacta is a fair-code, self-hosted course platform for selling online courses and memberships with a member community, in place of Teachable, Thinkific, Skool or Kajabi. It is early beta software from VA360 LABS, a Spanish company, and its free Community edition runs on your own server.

You build courses from sections of text, video, PDF or quiz lessons, then fill your academy three ways: enrol students yourself, sell single courses, or sell memberships that unlock a group of courses. Payments go through your own Stripe account, and access is removed on its own when a member stops paying. Students get certificates, a community feed, messages, points and badges, and live classes through Zoom. A pottery teacher, for example, could sell a beginners' wheel-throwing course, offer a monthly membership with every course included, release a new lesson each week and host a live glazing class for members.

Didacta works in English, Spanish and Brazilian Portuguese, in the web browser. It can bring over courses and students from a WordPress site running LearnDash. The AI helpers are optional and need a paid key from an AI provider.

Cloudgate installs Didacta with its database on a server Cloudgate provides or one you connect, and gives it a secure web address. Your courses, students and sales records stay on your server.
