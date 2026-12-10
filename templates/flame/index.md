---
tagline: A self-hosted start page for your apps and bookmarks.
category: monitoring
alternativeTo: [start-me]
ease: easy
easeNote: You open Settings, sign in with the password Cloudgate made for you, then add your apps and bookmarks in the browser.
license: MIT
goodFor: People who want a simple start page of apps and bookmarks, edited in the browser rather than in a settings file
features:
  - title: Put your apps on one page
    text: Add each web app with a name, address and icon, and it appears as a tile on your home screen.
  - title: Keep bookmarks in groups
    text: Sort your links into categories, pin the ones you use most and set the order you want.
  - title: Edit everything in the browser
    text: Built-in editors add, change, hide and delete apps and bookmarks, with no settings file to touch.
  - title: Search your page or the web
    text: Type to filter your apps and bookmarks, or start with a short prefix such as /g to search the web with one of 11 search engines or your own.
  - title: Choose a look
    text: Pick one of 15 colour themes, build your own, or add your own CSS.
  - title: See the weather
    text: A small widget shows the temperature and cloud cover for your location, using a free WeatherAPI.com key.
  - title: Keep some links private
    text: Mark apps and bookmarks as private so they show only after you sign in.
switching:
  gain:
    - Your own start page at your own web address, with no ads and no subscription
    - Apps and bookmarks edited in the browser, not in a settings file
    - Private links that only show once you sign in
    - A single light app that the smallest server runs easily
  different:
    - Flame gets few updates; the last new features came in 2022
    - One shared password, with no personal pages or separate accounts
    - No browser extension, RSS feeds, notes or status widgets, only weather
    - Your start.me bookmarks do not move across; you add them one by one
faq:
  - q: Is Flame free?
    a: Yes, Flame is free and open source under the MIT licence. There is no paid edition, so you pay only for the small server it runs on.
  - q: Is Flame still maintained?
    a: "Only occasionally. The latest release, 2.4.0 in April 2026, fixed serious sign-in security problems, and the last new features came in 2022. Cloudgate installs 2.4.0, which has that fix; if you want an app that gets regular new features, look at Dashy or Homarr."
  - q: Is Flame a good alternative to start.me?
    a: Yes, if you want one simple page of your apps and bookmarks at your own web address, with no ads. Flame has no browser extension, RSS feeds or multiple pages like start.me, and it does not import your start.me bookmarks.
  - q: How do I sign in to Flame the first time?
    a: "Open Settings, choose the App tab and sign in with the password Cloudgate generated and shows after deploy; there is no user name. Anyone with the address can see the home page, but only someone with the password can change it."
  - q: How do I get Flame's weather widget working?
    a: You need a free API key from WeatherAPI.com. Sign up there, then paste the key and your location into Flame's Settings on the Weather tab.
  - q: Can Flame add my apps automatically?
    a: No, not as Cloudgate installs it. Flame can read apps from Docker labels, but that needs access to the server's Docker, which Cloudgate leaves off for safety, so you add each app by hand in the built-in editor.
  - q: How do I back up self-hosted Flame?
    a: "Back up Flame's one data volume (flame-data), which holds your apps, bookmarks, settings and uploaded icons, and keep a copy of the PASSWORD and SECRET variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/homescreen.webp
    alt: "Flame's dark start page: the date, a Good afternoon! greeting and a weather widget showing 8°C, then an Applications grid of 16 self-hosted apps such as Bitwarden, BookStack, Nextcloud, Paperless and Plex, each with an icon and address, and bookmarks grouped into categories such as Cloud, Design, Games, Media, Music, News, Programming and Projects"
    caption: "The home screen: your apps as tiles, your bookmarks in groups, and the weather."
    credit: { text: "Flame · MIT", url: https://github.com/pawelmalak/flame/blob/master/.github/home.png }
  - src: screenshots/applications.webp
    alt: "Flame's All Applications editor: a table of apps with name, address, icon name and whether each is visible or hidden, with delete, edit and pin actions on every row and Add and Edit buttons above"
    caption: "The apps editor, where you add, hide, pin and remove apps in the browser."
    credit: { text: "Flame · MIT", url: https://github.com/pawelmalak/flame/blob/master/.github/apps.png }
  - src: screenshots/settings.webp
    alt: "Flame's Settings on the Interface tab, with options for the page title, date format, pinning new apps and categories, sorting, opening links in the same tab and custom greetings, and tabs for Theme, Weather, Search, Interface, Docker, CSS and App"
    caption: "Settings, where you choose how the page looks and behaves."
    credit: { text: "Flame · MIT", url: https://github.com/pawelmalak/flame/blob/master/.github/settings.png }
  - src: screenshots/themes.webp
    alt: "The same Flame start page shown in four colour themes side by side as diagonal stripes, from dark to yellow, navy and white"
    caption: "Four of Flame's 15 built-in colour themes."
    credit: { text: "Flame · MIT", url: https://github.com/pawelmalak/flame/blob/master/.github/themes.png }
---

Flame is a free, open-source, self-hosted start page that puts your web apps and bookmarks on one clean page, a simple alternative to start.me with no ads or subscription. It shows a greeting, the date and the weather, then your apps as tiles and your bookmarks in groups, with a search bar at the top.

Everything is edited in the browser: built-in editors add, pin, hide and reorder apps and bookmarks, so there is no settings file to learn. Anyone with the address can see the page, and one password unlocks editing; links you mark private appear only after you sign in. A bakery, for example, could set Flame as the new tab page on the shop's computers, with tiles for the online shop, the till reports and the rota, and bookmarks for its suppliers grouped together.

Flame is maintained only occasionally. Its latest release, in April 2026, was a security fix, and the last new features came in 2022. If you want status checks, widgets or regular updates, Dashy and Homarr do more.

Cloudgate installs Flame on your server with a secure web address and a generated password for its settings.
