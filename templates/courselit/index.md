---
tagline: Sell online courses and downloads from your own website.
category: education
alternativeTo: [teachable, thinkific, podia, kajabi, skool]
ease: some-setup
easeNote: You sign in with a code sent to the admin email, connect your Stripe, Razorpay or Lemon Squeezy account, and set up CourseLit's file service before you upload videos or files.
license: AGPL-3.0-only
goodFor: Solo course creators and coaches selling courses from their own site
features:
  - title: Build courses your way
    text: Organise lessons into sections, with text, video, files, embeds and graded quizzes, or upload SCORM packages.
  - title: Release lessons over time
    text: Drip sections by date or a set number of days after a student joins, and issue certificates when they finish.
  - title: Sell digital downloads
    text: Sell e-books, templates and other files once, or give them away to grow your email list.
  - title: Run your school's website
    text: Edit your home page, sales pages and blog with a no-code page builder and themes, on your own domain.
  - title: Take payments directly
    text: Connect your own Stripe, Razorpay or Lemon Squeezy account for one-off prices and subscriptions.
  - title: Email your students
    text: Send broadcasts and automatic email sequences to your audience from the same dashboard.
  - title: Host a community
    text: Run free or paid communities where members post, comment and report content for you to review.
  - title: Track students and your team
    text: See each student's progress, invite customers and give your team only the permissions they need.
switching:
  gain:
    - No monthly plan and no limit on courses, students or pages
    - Payments go straight to your own Stripe, Razorpay or Lemon Squeezy account
    - Courses, students and email list stay on your server
    - Single sign-on and the API are included, with no higher plan to buy
  different:
    - No phone app for students; they learn in the web browser
    - Email marketing and communities are still marked beta
    - No import tool, so courses from another platform must be rebuilt
    - No support team or automatic updates, unlike the hosted plans
    - Uploading videos and files needs CourseLit's separate file service and S3-compatible storage
faq:
  - q: Is CourseLit free?
    a: Yes, CourseLit is free and open source under the AGPL-3.0 licence. Self-hosted, it has no monthly fee and takes no cut of your sales; you pay only for your server and your payment provider's usual fees.
  - q: Is CourseLit a good alternative to Teachable or Thinkific?
    a: Yes, if you want to sell courses from your own website without a monthly plan. CourseLit covers courses, quizzes, certificates, sales pages and checkout, but it has no phone app and its email and community features are still in beta.
  - q: How do I sign in to CourseLit the first time?
    a: You sign in with a one-time code sent by email, not a password. The admin email address is set when CourseLit is installed; enter it on the login page and type the code you receive to reach the dashboard.
  - q: How do I self-host CourseLit?
    a: "With Cloudgate, you pick CourseLit from the catalogue, enter the admin email and your email server details, and install. Cloudgate sets up CourseLit, its email service, MongoDB and Redis on your server and gives it a secure web address. Then sign in at /login with the code CourseLit emails you, and set up backups of its database and secret keys before you rely on it."
  - q: How do I back up self-hosted CourseLit?
    a: "Back up its MongoDB volume (courselit-mongo-data), which holds your school, courses, users and sales, together with its Redis volume, and keep a copy of the MONGO_PASSWORD, AUTH_SECRET, COURSELIT_JWT_SECRET and PIXEL_SIGNING_SECRET variables. CourseLit has no backup guide of its own. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
  - q: How do I update self-hosted CourseLit safely?
    a: "Read the release notes for every version between yours and the new one, back up the volumes, then change both CourseLit image tags, the app and the queue, to the same version in the stack's compose file and deploy. CourseLit has no upgrade guide, and some of its database changes ship as scripts the container does not run, so check the release notes before a big jump."
  - q: Can I upload videos and files to CourseLit?
    a: Yes, once you set up MediaLit, CourseLit's separate file service, with S3-compatible storage or a MediaLit cloud key. Cloudgate's install does not include it, so until then you can build text lessons, quizzes, pages and emails and embed videos hosted elsewhere.
  - q: Which payment providers does CourseLit work with?
    a: CourseLit works with Stripe, Razorpay and Lemon Squeezy, one at a time. You connect your own account, so students' payments go straight to you, for one-off prices or subscriptions.
  - q: Can I move my courses from Teachable, Thinkific or Podia?
    a: No, CourseLit has no import tool for other course platforms, so you recreate your courses and upload your videos again. It can import SCORM packages made with tools such as Articulate Rise or iSpring once MediaLit, its file service, is set up.
  - q: Can students take courses on their phones?
    a: Yes, in the phone's web browser. CourseLit has no phone or tablet app, but the course viewer and your school's website work on small screens.
afterDeploy:
  lede: "To self-host CourseLit with Cloudgate, deploy the template with your admin email and email server details, then open /login at CourseLit's new address and sign in with the one-time code it emails you. After that, back up its MongoDB database and secret keys, and update both CourseLit images together."
  signIn: |
    Open `/login` at CourseLit's address as soon as the deploy finishes and enter the **admin email** you chose at setup. CourseLit has no passwords: it emails a one-time code, and that address is the school's super admin. Then open `/dashboard` to set up your school.

    Then lock it down:

    - **The admin is set once.** CourseLit makes the `SUPER_ADMIN_EMAIL` address the admin only the first time it starts; changing that variable later does not move the admin role.
    - **Protect the admin mailbox.** Every sign-in is a code sent by email, and CourseLit's docs describe no two-factor setting, so whoever can read that inbox can sign in to your school. Turn on two-factor sign-in at your email provider.
    - **Give each person their own account** instead of sharing yours. Have them sign in once, then open them from your school's users list and tick only the [permissions](https://docs.courselit.app/users/permissions) they need, such as **Manage products** or **Manage blog**. The owner's permissions cannot be changed.
    - **Block someone** by turning off **Account active** on their user page; they can no longer get a sign-in code.
  domain: |
    CourseLit's web pages follow whatever address they are opened on, but its background email service builds the links in your emails (notification emails, drip and sequence emails, unsubscribe links and the open and click tracking links) from the `APP_HOST` variable, which Cloudgate fills in once, at setup. If you add or change the domain later (see [using your own domain](/guides/use-your-own-domain/)), set `APP_HOST` on the stack's **Variables** tab to the new host name alone, such as `learn.example.com`, and deploy again. Links in emails sent before the change still point to the old address.
  backup: |
    CourseLit's docs have no backup page, so this list comes from the template's compose file. The data that matters is in one volume, plus four variables:

    - **`courselit-mongo-data`**, the MongoDB database: your school, its pages, products and lessons, users, sales and emails.
    - **`courselit-redis-data`**, Redis, holding the email service's queue of jobs. **`courselit-cache`** holds only a cache.
    - **`MONGO_PASSWORD`** on the stack's **Variables** tab. MongoDB creates its user with this password only when it first creates the database, so a restored database still expects the old one.
    - **`AUTH_SECRET`**, which secures sign-in sessions, **`COURSELIT_JWT_SECRET`**, which the app and its email service share, and **`PIXEL_SIGNING_SECRET`**, which signs the tracking links in your emails. Keep a copy of all four with your backups, along with your email server details.

    This template has no file uploads (they need CourseLit's separate MediaLit service), so there are no uploaded files to back up. If you add MediaLit, its files live in your S3 bucket, not on this server.

    To copy every volume from the same moment, open the stack's **Volume backups** tab, choose **Add a backup** and keep **The whole stack**. It copies every volume to your S3-compatible storage on the schedule you set, and stops the stack for the copy because CourseLit runs a MongoDB database. **Restore** on that backup puts every volume back together. [How backups work for apps you run with Cloudgate](/guides/backup-and-restore/) has the steps, and Cloudgate's user guide explains each field in [back up a whole Compose stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack) and [restore a moment of a whole-stack backup](https://cloudgate.octabyte.io/docs/guide/backups#restore-a-moment-of-a-whole-stack-backup).
  upgrade: |
    The template pins exact versions in its compose file: `codelit/courselit-app:v0.74.6` for the school and `codelit/courselit-queue:v0.74.6` for its email service, at the time of writing. CourseLit publishes no upgrade guide. To upgrade:

    1. Read the [release notes](https://github.com/codelitdev/courselit/releases) for the versions between yours and the new one. CourseLit ships some database changes as one-off scripts in the `apps/web/.migrations` folder of its repository, which the container does not run for you; if a new script appeared since your version, ask in CourseLit's [Discord](https://discord.com/invite/GR4bQsN) before you upgrade.
    2. Back up the volumes (press **Run now** on the stack's whole-stack backup), so you can go back if the new version misbehaves.
    3. Change **both** image tags to the same new version in the stack's **Compose file** and **Deploy**. Keep a pinned version rather than `latest`.
  sources:
    - title: "CourseLit: Self hosting guide"
      url: https://docs.courselit.app/self-hosting/self-host
    - title: "CourseLit: User permissions"
      url: https://docs.courselit.app/users/permissions
    - title: "CourseLit: Manage users"
      url: https://docs.courselit.app/users/manage
    - title: "CourseLit: Source code and docker-compose.yml"
      url: https://github.com/codelitdev/courselit
    - title: "CourseLit: Releases"
      url: https://github.com/codelitdev/courselit/releases
    - title: "Docker Official Image: mongo (initialisation variables)"
      url: https://hub.docker.com/_/mongo
screenshots:
  - src: screenshots/products-dashboard.webp
    alt: "The CourseLit dashboard for a demo school, showing the Products page with an example course card listing sales and 161 customers, and a sidebar with Overview, Products, Communities, Blogs, Pages, Users, Mails and Settings"
    caption: "The dashboard: every course and download you sell, with its sales and customers."
    credit: { text: "CourseLit · AGPL-3.0", url: "https://github.com/codelitdev/courselit/blob/v0.74.6/apps/docs/public/assets/courses/product-dashboard.png" }
  - src: screenshots/course-player.webp
    alt: "A student's view of a Baking Basics course, with a sidebar of sections and lessons such as Setting up your kitchen and Preparing the dough, and the open lesson on the right"
    caption: "What students see: lessons grouped into sections, one step at a time."
    credit: { text: "CourseLit · AGPL-3.0", url: "https://github.com/codelitdev/courselit/blob/v0.74.6/apps/docs/public/assets/courses/course-preview.png" }
  - src: screenshots/page-builder.webp
    alt: "The CourseLit page builder editing a school's home page, with a large headline, a call-to-action button, a video, and Publish and preview buttons at the top"
    caption: "The page builder for your school's home page and sales pages."
    credit: { text: "CourseLit · AGPL-3.0", url: "https://github.com/codelitdev/courselit/blob/v0.74.6/apps/docs/public/assets/pages/page-builder-home.png" }
  - src: screenshots/email-sequences.webp
    alt: "The CourseLit Mails page listing email sequences such as New User Welcome and Product Joined Funnel, each with its status and number of people in it"
    caption: "Automatic email sequences for new students and buyers."
    credit: { text: "CourseLit · AGPL-3.0", url: "https://github.com/codelitdev/courselit/blob/v0.74.6/apps/docs/public/assets/emails/sequences-hub.png" }
---

CourseLit is a free, open-source, self-hosted course platform for selling online courses and digital downloads from your own website, in place of Teachable, Thinkific, Podia or Kajabi. One dashboard holds your courses, your school's website and blog, your students, your email list and your checkout.

You build a course from sections and lessons with text, video, files and quizzes, set a price or make it free, and publish a sales page for it with the page builder. Students pay through your own Stripe, Razorpay or Lemon Squeezy account, follow their progress lesson by lesson and get a certificate at the end. A baker, for example, could sell a "Baking Basics" course with lessons released weekly, give away a free recipe e-book to collect email addresses, and send new students a welcome email sequence.

Students learn in their web browser, on a computer or a phone; there is no separate app. CourseLit signs people in with a one-time code sent by email, so Cloudgate asks for your email sending service when it installs it.

Cloudgate installs CourseLit on a server Cloudgate provides or one you connect, with the database it needs, and gives it a secure web address. Your courses, students and sales records stay on your server. Uploading videos and files needs CourseLit's separate file service, which you set up yourself.
