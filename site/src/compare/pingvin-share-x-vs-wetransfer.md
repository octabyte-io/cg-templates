---
app: pingvin-share-x
vs: wetransfer
vsUrl: https://wetransfer.com
title: "Pingvin Share X vs WeTransfer: price, limits"
description: "Pingvin Share X vs WeTransfer: Pingvin Share X is free, open-source file sharing on your own server; WeTransfer is a paid cloud service. See price and limits."
lede: "Pingvin Share X or WeTransfer comes down to cost and control: Pingvin Share X is free, open-source file sharing on your own server, with passwords, view limits, upload links for clients and company sign-in, while WeTransfer is a cloud service that charges $25 a month for Ultimate. Pingvin Share X suits teams that send big files to clients and want them in their own hands. WeTransfer suits people who want phone apps, branded pages and nothing to run."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition and no fee per user; you pay only for the server and its disk"
    vs: "Free for personal use; Starter $10, Ultimate $25 and Teams $25 per user a month, billed monthly"
  - label: Hosting
    app: "On your own server, with files on its disk or in S3 storage"
    vs: "WeTransfer's own cloud service"
  - label: Source code
    app: "Open source, BSD-2-Clause"
    vs: "Proprietary"
  - label: Size and expiry
    app: "1 GB per share at first, which the admin can raise; links last minutes to years, or until deleted"
    vs: "3 GB per transfer and 3 days on Free; no transfer size limit and any expiry on Ultimate"
  - label: Protecting a share
    app: "Password, view limit and your own link name on every share"
    vs: "Passwords on Ultimate and up"
  - label: Receiving files
    app: "Reverse shares: upload links with their own expiry, size limit and number of uses"
    vs: "File requests; every uploader verifies their email address first"
  - label: Sign-in
    app: "Password with two-step sign-in, or Google, Microsoft, GitHub, Discord, LDAP or OIDC single sign-on"
    vs: "WeTransfer accounts; single sign-on and SCIM on Enterprise"
  - label: Apps
    app: "Works in any web browser, in 34 languages; no phone apps"
    vs: "Web app, plus iPhone, iPad and Android apps"
chooseApp:
  - "You want passwords, long-lasting links and upload links for clients without a monthly plan."
  - "You want your files to go from your own server to your client, not through another company."
  - "Your team grows: Pingvin Share X has no fee per user, while WeTransfer Teams is $25 per user a month."
  - "Your team should sign in with Google, Microsoft, LDAP or your own single sign-on, which WeTransfer keeps for Enterprise."
  - "You want an open-source app under a permissive licence (BSD-2-Clause) that you can read and audit."
chooseVs:
  - "You send from your phone: WeTransfer has iPhone, iPad and Android apps, and Pingvin Share X has none."
  - "You want branded pages and backgrounds for clients, which Pingvin Share X does not have."
  - "You would rather not set up an email account to get emailed links and download alerts."
  - "You send single transfers far bigger than your server's disk can hold."
  - "You want a managed service with no server to update or back up, or you send only now and then for personal use, which WeTransfer Free covers."
moving: "There is nothing to import: WeTransfer transfers are temporary, so let open links run out and download anything you still need first. Open Pingvin Share X right after setup and create your account, which becomes the admin. In the admin settings, set the App URL to the app's web address so links point to it, turn off open sign-up if only your team should have accounts, and add your logo, name and colours. Connect your email account there if you want Pingvin Share X to email links and download alerts, and raise the 1 GB share size if you send larger files. Use a reverse share where you used a WeTransfer file request. WeTransfer branded backgrounds and download history do not carry over."
faq:
  - q: Is Pingvin Share X better than WeTransfer?
    a: "Pingvin Share X is better than WeTransfer for teams that want password-protected links, view limits, upload links for clients and company sign-in on their own server, with no monthly plan. WeTransfer is better for people who want phone apps, branded pages and a managed service with nothing to run."
  - q: Is Pingvin Share X free?
    a: "Yes. Pingvin Share X is free and open source under the BSD-2-Clause licence, with no paid edition and no fee per user, while WeTransfer charges for business use. To run Pingvin Share X you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does WeTransfer cost compared with Pingvin Share X?
    a: "As of November 2026, WeTransfer is free for personal use up to 3 GB in 30 days, and costs $10 a month for Starter, $25 a month for Ultimate and $25 per user a month for Teams, billed monthly; billed yearly, Ultimate is $19 a month. Pingvin Share X has no licence fee; you pay only for the server and its disk."
  - q: How big can files be in Pingvin Share X and WeTransfer?
    a: "Pingvin Share X allows 1 GB per share by default, and the admin can raise that until the only limit is the server's disk. WeTransfer allows 3 GB per transfer on its Free plan and removes the transfer size limit on Ultimate."
  - q: Can clients send files to me with Pingvin Share X, like a WeTransfer file request?
    a: "Yes. A Pingvin Share X reverse share is an upload link with its own expiry, size limit and number of uses, and the client needs no account. WeTransfer file requests do the same job, and everyone who uploads to one verifies their email address first."
  - q: Can I import my WeTransfer transfers into Pingvin Share X?
    a: "No, Pingvin Share X has no WeTransfer importer, and WeTransfer transfers expire anyway. Download any files you still need from WeTransfer before their links run out, then send them again from Pingvin Share X."
sources:
  - title: WeTransfer pricing
    url: https://wetransfer.com/pricing
  - title: WeTransfer plan limits
    url: https://wetransfer.com/help-center/subscriptions/plan-limits
  - title: How long WeTransfer transfers are available
    url: https://wetransfer.com/help-center/how-to/transfer-availability
  - title: WeTransfer file requests
    url: https://wetransfer.com/help-center/how-to/request-files
  - title: WeTransfer for iPhone and iPad
    url: https://apps.apple.com/us/app/id1569379048
  - title: Pingvin Share X on GitHub
    url: https://github.com/smp46/pingvin-share-x
  - title: Pingvin Share X example configuration
    url: https://github.com/smp46/pingvin-share-x/blob/main/config.example.yaml
  - title: Pingvin Share archive notice
    url: https://github.com/stonith404/pingvin-share
---

### Pingvin Share X and WeTransfer pricing

As of November 2026, WeTransfer has five plans, with these prices in US dollars billed monthly (the pricing page also offers yearly billing):

- **Free**: $0, for personal, non-commercial use only. Up to 10 transfers or 3 GB in any 30 days, and links last up to 3 days.
- **Starter**: $10 a month, for one person. Up to 10 transfers or 300 GB in any 30 days, still with links that last up to 3 days.
- **Ultimate**: $25 a month, or $19 a month billed yearly. Unlimited transfers with no size limit, any expiry, passwords and branded pages.
- **Teams**: $25 per user a month, or $19 billed yearly, with at least 2 users, shared workspaces, admin tools and up to 5 TB of storage.
- **Enterprise**: a custom price, with single sign-on and SCIM.

Because the free plan is for non-commercial use, a business compares Pingvin Share X with Starter or Ultimate.

Pingvin Share X has no paid edition, no locked features and no fee per user. You pay for the server and its disk. It runs as one small container with a built-in database, so the disk for files waiting to be downloaded is what matters most.

### Sending files: size, expiry and protection

Both send files and whole folders by one link, and recipients need no account. In Pingvin Share X you drag files in, pick a folder or paste from the clipboard, then choose the link name, such as /s/unit-7-handover, or let the app make one up. Each share can last from minutes to years, or stay until you delete it, and can have a password and a limit on how many times it is opened. Recipients download file by file or everything at once as a ZIP.

A new Pingvin Share X allows 1 GB per share, and the admin can raise it. WeTransfer's limits come from the plan: 3 GB per transfer and 3 days on Free, 3 days on Starter, and no size or expiry limit on Ultimate.

### Receiving files from clients

A Pingvin Share X reverse share is an upload link you send to a client, with its own expiry, size limit and number of uses, and an optional simple mode for the person uploading. WeTransfer file requests do the same job, and each uploader has to verify their email address first.

### Sign-in, emails and branding

Pingvin Share X is built for a team: people sign in with a password and two-step sign-in, or with Google, Microsoft, GitHub, Discord, LDAP or any OpenID Connect provider. The admin manages users and invites, sees every share, and sets the app's name, logo and colours. Once you connect an email account, it emails links to recipients and tells you when files are downloaded.

WeTransfer sends its emails with no setup, keeps branded pages for Ultimate and up, and keeps single sign-on for Enterprise.

### What WeTransfer has that Pingvin Share X lacks

- **Apps.** WeTransfer has iPhone, iPad and Android apps; Pingvin Share X works in a phone's browser.
- **Branded pages.** WeTransfer's paid plans show branded pages and backgrounds; Pingvin Share X has your logo and colours but no backgrounds.
- **No setup.** WeTransfer runs the servers and sends its emails; with Pingvin Share X you look after a server, its backups and your own email account.
