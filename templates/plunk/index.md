---
tagline: Self-hosted email for your app, newsletters and automations.
category: customers-sales
alternativeTo: [resend, loops, sendgrid, customer-io]
ease: some-setup
easeNote: You create Amazon SES keys before installing, sign up as the first user, then verify your sending domain in Plunk and add its DNS records.
license: AGPL-3.0-only
goodFor: SaaS teams that want app email, newsletters and automated sequences in one app, on their own Amazon SES account
features:
  - title: Send emails from your app
    text: Send sign-up confirmations, receipts and password resets through Plunk's API, using templates that fill in each person's details.
  - title: Send campaigns
    text: Write newsletters and product updates and send them to all your contacts or to one segment.
  - title: Automate email sequences
    text: Start a workflow when something happens in your app, such as a sign-up, with delays and conditions, and choose whether a contact can go through it once or every time.
  - title: Know your contacts
    text: Keep custom details and a full activity history for every contact, import them from a CSV file, and group them into segments with filters that update themselves.
  - title: See what happened to every email
    text: Track opens, clicks, bounces and complaints, with the open rate and deliverability on the dashboard.
  - title: Send from your own domain
    text: Verify your domains with DKIM and SPF, and Plunk shows the DNS records to add.
  - title: Receive email too
    text: Plunk can also take in email sent to your domain and route it with rules.
  - title: Work as a team
    text: Invite colleagues to a project and protect accounts with two-factor sign-in.
switching:
  gain:
    - App emails, campaigns and automated sequences in one dashboard instead of two or three services
    - You pay Amazon per email sent, with no monthly plan and no fee per contact
    - Your contacts, events and email history stay on your server
    - Free and open source under AGPL-3.0, with no paid features when you host it yourself
  different:
    - It only sends through Amazon SES, so you need an AWS account and must ask Amazon to lift the new-account sending limits
    - Email only, with no SMS or push messages like Customer.io
    - Moving over means changing your app's sending code; contacts come across by CSV, email history does not
    - This setup has no SMTP relay, so your app sends through Plunk's API
faq:
  - q: Is Plunk free?
    a: Yes, Plunk is free and open source under the AGPL-3.0 licence, and the self-hosted version has no paid features. You pay for your server and for Amazon SES, which charges per email you send.
  - q: Do I need an AWS account to use Plunk?
    a: Yes, Plunk sends every email through Amazon SES, so you need an AWS account and SES access keys, which Cloudgate asks for during setup. New SES accounts start in the SES sandbox and can only send to verified addresses until you ask Amazon for production access.
  - q: Is Plunk a good alternative to Resend or Loops?
    a: Yes, if you want to run your email yourself. Like Resend, Plunk sends your app's emails through an API, and like Loops it also sends campaigns and automated sequences triggered by events in your app. The difference is that Plunk delivers through your own Amazon SES account and you run the server.
  - q: How do I sign in to Plunk the first time?
    a: You sign up on Plunk's dashboard with your email and a password, because Plunk has no default admin account, and then create your first project. Sign-ups stay open so your team can join; afterwards set DISABLE_SIGNUPS to true on the app's variables page so nobody else can.
  - q: Can I import my contacts into Plunk?
    a: Yes, Plunk imports contacts from a CSV file on its Contacts page. Email history, templates and workflows from Resend, Loops or SendGrid do not move across.
  - q: Can my app send through Plunk with SMTP?
    a: No, not with this setup. Cloudgate does not set up Plunk's SMTP relay, which needs its own mail ports and certificate, so your app sends through Plunk's API instead.
  - q: How do I back up self-hosted Plunk?
    a: "Back up Plunk's PostgreSQL volume (plunk-db-data), which holds your contacts, campaigns, workflows and email history, its uploads volume (plunk-minio-data), with the images used in your emails, and its data volume (plunk-data). Keep a copy of the JWT_SECRET, DB_PASSWORD and MINIO_ROOT_PASSWORD variables and your Amazon SES keys. The Redis volume (plunk-redis-data) holds only working data. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The Plunk dashboard for a sample project called Northwind Bakery, with cards for total contacts, emails sent, open rate and deliverability, a quick-start card to verify a domain, send a first campaign and set up an automation, and a feed of recent events such as signed-up and order-placed"
    caption: "The dashboard: contacts, sending numbers and the latest events from your app."
  - src: screenshots/contacts.webp
    alt: "The Plunk Contacts page listing 14 sample contacts marked Subscribed, with Import CSV and Add contact buttons, a search box and a status filter"
    caption: "Contacts, with CSV import, search and subscription status."
  - src: screenshots/create-workflow.webp
    alt: "The Plunk Create new workflow dialog with fields for a name, a description and the trigger event user.signup, and options for who can enter: once per contact, every time the event fires, or at most once per period"
    caption: "Starting a workflow that runs when someone signs up."
---

Plunk is an open-source email platform you can self-host, an alternative to Resend, Loops and SendGrid that puts three jobs in one app: the emails your product sends, such as sign-up confirmations and receipts, the newsletters and product updates you send to your contacts, and automated email sequences that start when something happens in your app.

Plunk does not deliver email on its own: it sends every message through Amazon SES on your own AWS account, so you pay Amazon per email, with no fee per contact. Each contact keeps its own details and a history of what it did, so you can group people into segments and see who opened or clicked. A software company, for example, could send a welcome series to every new sign-up, a password reset from its app and a monthly product update to paying customers, all from one dashboard.

Your developers send from your app through Plunk's API. Plunk also tracks bounces and complaints, verifies your sending domains and can receive email.

Cloudgate installs Plunk on your server, with its database and image storage, and gives the dashboard, the API and the image storage each a secure web address. Sign up as the first user, then verify your domain and send.
