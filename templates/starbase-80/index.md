---
tagline: A simple self-hosted start page with an icon for every app.
category: monitoring
alternativeTo: [start-me]
ease: some-setup
easeNote: Starbase 80 opens with a sample page; you swap in your own links by editing one short settings file and restarting the app.
license: MIT
goodFor: People and small teams who want a clean, fast page of links to their apps, set up once and left alone
features:
  - title: Every app on one page
    text: Group links into categories, each with a name, a few words of description, an icon and its web address.
  - title: Icons by name
    text: Type an app's name, such as nextcloud or jellyfin, to use its icon, or use a Material Design icon in your own colour.
  - title: Light and dark mode
    text: The page follows each visitor's light or dark setting, and a link can show a different icon in each mode.
  - title: Loads instantly
    text: The page is plain HTML with nothing running in the browser, so it opens at once.
  - title: Make it look like yours
    text: Set your own page title and logo, background colours, smaller category labels or panels around a category.
  - title: Hide a link for now
    text: Mark a link hidden to take it off the page without deleting it, and choose whether links open in a new tab.
switching:
  gain:
    - One page of links at your own web address, with no ads, account or plan
    - Free and open source, with nothing to pay for
    - Nothing to keep up once it is set up; it is a single light page
    - Clear app icons, in light and dark mode
  different:
    - You change the page by editing a settings file, not by dragging links in the browser
    - Everyone sees the same page; there is no sign-in and no personal pages
    - No search bar, notes, news feeds or live status widgets
    - No browser extension, and your start.me pages do not move across
faq:
  - q: Is Starbase 80 free?
    a: Yes, Starbase 80 is free and open source under the MIT licence, with no paid edition. You pay only for the small server it runs on.
  - q: Is Starbase 80 a good alternative to start.me?
    a: Yes, if what you want is one good-looking page of links to your apps at your own web address. It has no ads or plans, but it also has no browser extension, notes or news widgets, and you change it by editing a settings file rather than in the browser.
  - q: How do I sign in to Starbase 80 the first time?
    a: You don't, because Starbase 80 has no sign-in or admin account. Anyone with its web address sees the page, so keep private details out of it and keep the address to yourself if the links are private.
  - q: How do I add my own apps and links to Starbase 80?
    a: "Edit the config.json file that came with the Starbase 80 template ([editing a template's config files](https://cloudgate.octabyte.io/docs/guide/compose-stacks#edit-the-config-files-a-template-shipped)) and restart the app. The file lists your categories and, for each link, its name, web address, a short description and an icon; the page is rebuilt from it in a few seconds."
  - q: Can I import my start.me pages into Starbase 80?
    a: No, Starbase 80 has no import. Add the links you still use to its config.json file, category by category; that file is also your copy of the page.
  - q: Can Starbase 80 show whether my apps are up?
    a: No, Starbase 80 only shows links. It does not connect to your apps, so there are no status dots or live figures; [Homer](/templates/homer/), [Homepage](/templates/homepage/) or [Dashy](/templates/dashy/) can show them.
  - q: Starbase 80 or Homer, which should I choose?
    a: Choose Starbase 80 for the simplest page of large app icons, and Homer if you also want a search box, a notice banner or live status for some apps. Both are set up by editing a settings file and have no sign-in.
  - q: What server size do I need for Starbase 80?
    a: The smallest server is enough for Starbase 80, because it is a single light page with no database, and it can share a server with other apps.
screenshots:
  - src: screenshots/start-page-light.webp
    alt: "Starbase 80 start page in light mode: the Starbase 80 logo and title on the left, a Services category with 18 app icons in four columns, such as Authelia, Calibre, Draw.io, GitLab, Jellyfin, Mastodon, Mealie, Outline, Portainer and Wallabag, each with a short description, and a Devices category with Router, Home Assistant, Synology and Proxmox"
    caption: "The start page: every app as an icon with a short description, grouped by category."
    credit: { text: "Starbase 80 · MIT", url: https://github.com/notclickable-jordan/starbase-80 }
  - src: screenshots/start-page-dark.webp
    alt: "The same Starbase 80 start page in dark mode, with white text and the same app icons on a near-black background"
    caption: "The same page in dark mode, which follows each visitor's system setting."
    credit: { text: "Starbase 80 · MIT", url: https://github.com/notclickable-jordan/starbase-80 }
---

Starbase 80 is a free, open-source, self-hosted start page: one web page with an icon for every app and site you use, grouped into categories, a simple alternative to start.me or a long list of bookmarks. Each link shows the app's icon, its name and a few words on what it is for, and one click opens it.

The page is deliberately plain. There is no sign-in, no editor and nothing to keep up: you list your links in one short settings file, and Starbase 80 builds a light page that opens at once and follows each visitor's light or dark mode. Icons for well-known apps come by name, so most links need no picture of your own. A bakery could give its staff one address with the online shop, the till reports, the recipes, the rota and the team chat under Shop, Kitchen and Office, instead of different bookmarks on every computer.

Starbase 80 suits a page of links more than private information, because anyone with the address can see it, and it does not show whether your apps are up. It works in any browser, on phones too, and can be set as the browser's home page. Cloudgate installs Starbase 80 on your server with a secure web address and a sample page to start from.
