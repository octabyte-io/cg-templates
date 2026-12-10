---
app: mailtrain
vs: mailchimp
vsUrl: https://mailchimp.com
title: "Mailtrain vs Mailchimp: price, teams, hosting"
description: "Mailtrain vs Mailchimp: Mailtrain is free, open source and self-hosted with no fee per contact; Mailchimp is a cloud service priced by contacts. Compare both."
lede: "Mailtrain or Mailchimp comes down to cost and who runs it: Mailtrain is free, open source and runs on your own server with no price per contact, while Mailchimp is a cloud service whose price rises with your contacts. Mailtrain suits organisations with several teams or brands that send newsletters through their own sending service. Mailchimp suits teams that want email delivered for them, a polished builder, landing pages, many integrations and phone apps."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no limit on subscribers; you pay for the server and an email sending service"
    vs: "Free up to 250 contacts; Essentials from $13, Standard from $20 and Premium from $350 a month"
  - label: Hosting
    app: "On your own server; there is no official hosted version"
    vs: "Mailchimp's cloud only"
  - label: Source code
    app: "Open source, GPL-3.0"
    vs: "Proprietary"
  - label: Sending email
    app: "Through an SMTP server or Amazon SES account you connect"
    vs: "Included: Mailchimp delivers the email, within each plan's monthly send limit"
  - label: Users and teams
    app: "Any number of users with granular permissions, and namespaces to keep teams or brands apart"
    vs: "1 seat on Free, 3 on Essentials, 5 on Standard, unlimited on Premium"
  - label: Automations
    app: "Triggered campaigns on subscriber actions and RSS campaigns in version 2"
    vs: "Automation flows on paid plans: 4 flow steps on Essentials, up to 200 flows on Standard"
  - label: Releases
    app: "Last stable release June 2021 (version 2); version 3 is a release candidate"
    vs: "A managed service, updated by Mailchimp"
  - label: Mobile apps
    app: "None; use Mailtrain in a phone's browser"
    vs: "iPhone and Android apps"
chooseApp:
  - "You want no price per contact: Mailtrain's cost stays the same however big your lists grow."
  - "You want your subscriber lists and campaign statistics on your own server."
  - "Several teams or brands share one tool, and each should see only its own lists through permissions and namespaces."
  - "You want to choose your sending service, such as Amazon SES, and pay its own rates."
  - "You need an open-source licence (GPL-3.0) with no paid edition."
chooseVs:
  - "You want email delivered for you, without setting up a sending service and your domain's sender records."
  - "You want an actively developed product: Mailtrain's stable release dates from June 2021 and its screens look dated."
  - "You rely on journeys, landing pages, a website builder, SMS on paid plans or a large gallery of ready-made designs."
  - "You connect email to other tools: Mailchimp lists more than 300 integrations."
  - "You want a managed service with support and phone apps, and would rather not run a server."
moving: "Export your audience from Mailchimp as a CSV file and import it into a Mailtrain list from the list's Imports tab, matching Mailchimp's columns to the list's custom fields. Bring over only people who are still subscribed. Before the first send, add your SMTP server or Amazon SES account under Administration, Send Configurations, and set up the SPF and DKIM records for your domain. Campaigns, templates, automations and landing pages do not carry over, so rebuild your email design in Mailtrain's Mosaico or code editor and point your website's sign-up form at a Mailtrain subscription form."
faq:
  - q: Is Mailtrain better than Mailchimp?
    a: "Mailtrain is better than Mailchimp for organisations that want to send newsletters to their own lists with no price per contact, on their own server, with several teams kept apart by permissions. Mailchimp is better when you want email delivered for you, an actively developed product, landing pages, more than 300 integrations and phone apps."
  - q: Is Mailtrain free?
    a: "Yes. Mailtrain is free and open source under the GPL-3.0 licence, with no paid edition and no limit on subscribers, while Mailchimp is free only up to 250 contacts. To run Mailtrain you need Cloudgate and a server, which hosted Cloudgate can provide, plus an email sending service."
  - q: How much does Mailchimp cost compared with Mailtrain?
    a: "As of December 2026, Mailchimp is free for up to 250 contacts and 500 emails a month, and its paid plans start at $13 a month for Essentials, $20 for Standard and $350 for Premium, rising with your contacts. Mailtrain has no licence fee; you pay for the server and your email sending service."
  - q: Can I import my Mailchimp subscribers into Mailtrain?
    a: "Yes. Export your Mailchimp audience as a CSV file and import it into a Mailtrain list, with extra columns mapped to the list's custom fields. Mailchimp campaigns, templates and automations do not move to Mailtrain, so you rebuild them."
  - q: Is Mailtrain still maintained?
    a: "Mailtrain's last stable release is version 2 from June 2021, which is the version the Cloudgate template installs. Version 3 has been a release candidate since November 2026; it updates the app but drops RSS and triggered campaigns, custom reports and the version 2 API. Mailchimp is a managed service that Mailchimp keeps updating."
  - q: Does Mailtrain have automations like Mailchimp?
    a: "Partly. Mailtrain version 2 has triggered campaigns, which send when a subscriber does something, and RSS campaigns that mail new posts from a feed. Mailchimp has automation flows with more steps and ready-made journeys, and Mailtrain version 3 removes triggered and RSS campaigns."
sources:
  - title: Mailchimp pricing
    url: https://mailchimp.com/pricing/marketing/
  - title: Mailchimp features
    url: https://mailchimp.com/features/
  - title: Mailchimp integrations
    url: https://mailchimp.com/integrations/
  - title: Mailtrain repository
    url: https://github.com/Mailtrain-org/mailtrain
  - title: Mailtrain version 2 README
    url: https://github.com/Mailtrain-org/mailtrain/blob/v2.20210609.0/README.md
  - title: Mailtrain releases
    url: https://github.com/Mailtrain-org/mailtrain/releases
  - title: Mailtrain licence
    url: https://github.com/Mailtrain-org/mailtrain/blob/v2/LICENSE
---

### Mailtrain and Mailchimp pricing

As of December 2026, Mailchimp has four plans, shown in US dollars and billed monthly:

- **Free**: up to 250 contacts and 500 emails a month (250 a day), one user, and email support for the first 30 days.
- **Essentials**: from $13 a month, with 3 users, sends of up to 10 times your contacts and automation flows of up to 4 steps.
- **Standard**: from $20 a month, with 5 users, sends of up to 12 times your contacts and up to 200 automation flows.
- **Premium**: from $350 a month, with unlimited users, sends of up to 15 times your contacts and phone support.

Each price rises as your contact count grows. Lists of 10,000 contacts or more get 15% off their first 12 months.

Mailtrain has no licence fee, no paid edition and no limit on subscribers, lists or users. You pay for your server (Mailtrain recommends at least 2 CPU cores and 4 GB of memory) and for your sending service, which usually charges per thousand emails. Mailchimp's bill follows your contacts; Mailtrain's follows the emails you send.

### Who delivers your email

Mailchimp writes, sends and delivers your campaigns in one service. Mailtrain sends through an SMTP server or Amazon SES account you add as a send configuration, and handles bounces and complaints that your sending service reports back. Getting into inboxes depends on that service and on your domain's SPF and DKIM records, which you set up yourself.

### Lists, segments and campaigns

Both tools keep subscriber lists with custom fields, segments, sign-up forms with double opt-in, unsubscribe links and open and click tracking. Mailtrain builds segments from nested rules and designs emails in the Mosaico drag-and-drop editor, a rich-text editor or a code editor for HTML and MJML. Its version 2 also sends triggered campaigns when a subscriber does something, and RSS campaigns from a feed. An API lets other apps add subscribers and send emails from a template.

Mailchimp adds more ready-made templates, AI help with copy and subject lines, A/B tests, automation flows and reports that include revenue.

### Teams and permissions

Mailtrain is built for several people and groups in one install. Each user gets only the permissions they need, and namespaces keep each team's or brand's lists, templates and campaigns apart. Mailchimp counts seats per plan: one on Free, three on Essentials, five on Standard and unlimited on Premium.

### Releases and upkeep

Mailtrain's stable line is old. Version 2, released in June 2021, is the latest stable release and the one the Cloudgate template installs. Version 3 has been in release candidate testing since November 2026; it moves the app to newer software but removes RSS and triggered campaigns, custom reports and the version 2 API. With Mailtrain you also look after the server, its updates and its backups, where Mailchimp does that for you.

### What Mailchimp has that Mailtrain lacks

- **Delivery included.** Mailchimp sends the email; Mailtrain needs your own sending service.
- **Landing pages and websites.** Mailchimp includes a website builder and landing pages; Mailtrain does not.
- **SMS.** Paid Mailchimp plans add SMS marketing.
- **Integrations.** Mailchimp lists more than 300.
- **Phone apps.** Mailchimp has iPhone and Android apps; Mailtrain runs in a browser.
