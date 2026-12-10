---
app: writefreely
vs: medium
vsUrl: https://medium.com
title: "WriteFreely vs Medium: own blog or platform"
description: "WriteFreely vs Medium: WriteFreely is a free, minimal blog on your own server that Mastodon users can follow; Medium is a hosted platform with readers and pay."
lede: "WriteFreely or Medium comes down to ownership against reach: WriteFreely is a free, open-source blog that runs on your own server and address, and people on Mastodon can follow it, while Medium is a hosted platform where your stories sit in front of Medium's readers. WriteFreely suits writers who want a clean, quiet blog they control. Medium suits writers who want an audience and possible earnings without running anything."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source, with no paid features; you pay only for the server"
    vs: "Free to write and read a few stories; membership $5 a month or $50 a year"
  - label: Hosting
    app: "Self-hosted on your own server; its makers also run Write.as, a paid hosted version"
    vs: "Hosted by Medium only"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary"
  - label: Your web address
    app: "Your own domain, with your own CSS"
    vs: "medium.com, or a custom domain for members"
  - label: Readers
    app: "Followers on Mastodon and the fediverse, plus RSS and search"
    vs: "Medium's recommendations and readers, plus search"
  - label: Earnings
    app: "None built in"
    vs: "Partner Program pays members from reading time, from a $10 payout threshold"
  - label: Reader interaction
    app: "No likes, comments or news feed by design"
    vs: "Claps, responses and follows on Medium"
  - label: Mobile apps
    app: "None; use WriteFreely in a phone's browser"
    vs: "Medium apps for iPhone and Android"
chooseApp:
  - "You want your writing on your own web address and server, with no paywall prompts around your posts."
  - "You want people on Mastodon and other fediverse apps to follow your blog and share your posts."
  - "You want a quiet, distraction-free editor and reading page with no likes, claps or feed."
  - "You want a small community of writers, each with their own blog, on one install."
  - "You want no monthly fee and a light app that runs on a small server."
chooseVs:
  - "You want readers from day one: Medium recommends stories to its own readers."
  - "You want to earn from your writing through Medium's Partner Program without setting up payments."
  - "You want readers to comment: Medium has responses, and WriteFreely has no comments."
  - "You don't want to run a server, apply updates or keep backups."
  - "You want iPhone and Android apps for reading and writing."
moving: "Download your Medium archive from Settings, under Security and apps, with Download your information; Medium emails you a .zip with each story as an HTML file. WriteFreely has no Medium importer. It imports plain-text and Markdown files as posts, so convert the stories you want to keep to Markdown, or paste each one into WriteFreely's editor, and host the images somewhere you control. Your Medium followers, claps and responses stay on Medium. Set your WriteFreely blog to Public, share its fediverse address and add a link to it on your Medium profile so readers can follow you."
faq:
  - q: Is WriteFreely better than Medium?
    a: "WriteFreely is better than Medium if you want a free, minimal blog on your own address that people on Mastodon can follow, with no paywall or algorithm. Medium is better if you want ready-made readers, comments, phone apps and possible earnings from its Partner Program, with nothing to run yourself."
  - q: Is WriteFreely free?
    a: "Yes. WriteFreely is free and open source under the AGPL-3.0 licence, with no paid features, while Medium is free to write on but charges readers for membership. To run WriteFreely you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Medium cost compared with WriteFreely?
    a: "As of December 2026, Medium's help centre lists membership at $5 a month or $50 a year, and Friend of Medium at $15 a month or $150 a year; writing on Medium is free. WriteFreely has no fee at all; you pay only for the server it runs on."
  - q: Can I import my Medium posts into WriteFreely?
    a: "Not automatically. Medium lets you download every story as HTML, but WriteFreely has no Medium importer. WriteFreely imports plain-text and Markdown files, so you convert or paste each Medium story and host its images yourself."
  - q: Can people follow a WriteFreely blog from Mastodon like they follow writers on Medium?
    a: "Yes. A public WriteFreely blog has a fediverse address, so people on Mastodon, Pleroma and other ActivityPub apps can follow it and share its posts. Medium followers follow you inside Medium only."
  - q: What is the difference between WriteFreely and Write.as?
    a: "WriteFreely is the free, open-source software you run on your own server. Write.as is the paid hosted service run by the same team on that software, an option if you want WriteFreely without running a server, while Medium is a separate hosted platform."
sources:
  - title: Become a Medium member
    url: https://help.medium.com/hc/en-us/articles/115004545567-Become-a-Medium-Member
  - title: Become a Friend of Medium
    url: https://medium.com/blog/become-a-friend-of-medium-dd2fa7bf16c3
  - title: Medium Partner Program eligibility
    url: https://help.medium.com/hc/en-us/articles/39121627791639-Medium-Partner-Program-eligibility
  - title: Export your Medium account data
    url: https://help.medium.com/hc/en-us/articles/115004745787-Export-your-account-data
  - title: Medium on the App Store
    url: https://apps.apple.com/us/app/medium/id828256236
  - title: WriteFreely
    url: https://writefreely.org/
  - title: WriteFreely on GitHub
    url: https://github.com/writefreely/writefreely
  - title: WriteFreely v0.17.3 release
    url: https://github.com/writefreely/writefreely/releases
---

### WriteFreely and Medium pricing

As of December 2026, Medium's help centre lists two memberships, in US dollars:

- **Medium Member**: $5 a month or $50 a year, for unlimited reading of member-only stories without ads.
- **Friend of Medium**: $15 a month or $150 a year, with the same benefits and more of your reading time paid to the writers you read.

Writing and publishing on Medium is free, and readers without a membership can read a few member-only stories. Prices can vary by country.

WriteFreely has no fee and no paid features. You pay for the server, and a small one is enough: WriteFreely is a single Go program with a database, and its makers say it can run on a Raspberry Pi. If you would rather not run it, the same team sells Write.as, a hosted version.

### Ownership and your web address

On WriteFreely, the blog is yours: your domain, your posts and your settings, all on your server. You decide whether each blog is public, unlisted, private or password-protected, and nobody else's rules put a paywall in front of it.

On Medium, your stories live on Medium's site and design. Members can set up a custom domain for a profile or publication, but the platform, the reading page and the paywall rules are Medium's.

### Readers: the fediverse or Medium's audience

Medium's main advantage is its audience. Stories can be recommended to Medium's own readers, who can clap, respond and follow you inside Medium.

WriteFreely has no recommendation system. Instead, each public blog joins the fediverse through ActivityPub, so people on Mastodon, Pleroma and similar apps can follow it, bookmark posts and share them with their own followers. Readers can also follow by RSS, and every follower you gain follows your own site.

### Earnings

Medium members can join the Partner Program, which pays writers from members' reading time. To join, you need a membership, a published story, a complete profile and a bank in a country where payouts are offered; payouts generally need at least $10.

WriteFreely has no paid memberships, newsletter or payouts built in. Writers who want to earn use their own links or services.

### Writing and features

WriteFreely is deliberately small. You get a distraction-free editor that saves as you type and takes Markdown, hashtags to group posts, pinned posts that become pages such as About, several blogs from one account under different pen names (Cloudgate starts it at one blog per account; the admin can raise the limit in the Admin panel), and an optional Reader page for a community of writers. It has no comments, themes or plugins; you change the look with custom CSS, and you host images elsewhere.

Medium gives you a clean editor, publications for groups of writers, responses from readers and a fixed design. It has apps for iPhone and Android, where WriteFreely works in a phone's browser.
