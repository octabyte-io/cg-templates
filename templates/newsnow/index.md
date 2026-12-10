---
tagline: Trending headlines from 40+ news sites and platforms on one page.
category: reading
alternativeTo: [tophub]
ease: easy
easeNote: Open the web address and the news is there, with no account to create; GitHub sign-in to sync your layout is optional.
license: MIT
goodFor: Chinese-reading teams who want one page of what's trending on Chinese and tech sites
features:
  - title: Every hot list side by side
    text: See Weibo hot searches, Zhihu, Baidu, Bilibili, Hacker News, GitHub trending and more as cards on one page.
  - title: Ready-made views
    text: Switch between your starred sources, the hottest lists, real-time news, and sections for China, world, tech, finance and sports.
  - title: Pick your sources
    text: Search the sources, preview one, and star it to add it to your own view.
  - title: Arrange the page your way
    text: Drag cards into the order you like and refresh any single card when you want the latest.
  - title: Sync with GitHub sign-in
    text: If you turn on GitHub sign-in, people can keep the same layout on every computer and phone.
  - title: Light, dark or automatic
    text: Pick a colour theme, and add the page to a phone's home screen like an app.
switching:
  gain:
    - No ads, membership or account with another company
    - One private page your team opens with no sign-up
    - What you choose to follow stays in your browser or on your server
    - Free and open source, with nothing held back for paying users
  different:
    - The interface is in Chinese only
    - Fewer sources than TopHub, and no alerts, daily digests or phone app
    - You can't add your own websites or RSS feeds without changing the code
    - Headlines only; each one links to the original site to read the story
faq:
  - q: Is NewsNow free?
    a: Yes, NewsNow is free and open source under the MIT licence, with no paid plan or paid features. You pay only for your server.
  - q: Is NewsNow a good alternative to TopHub (今日热榜)?
    a: Yes, NewsNow is a good fit if you want TopHub's idea, many hot lists side by side, on a private page with no ads or membership. NewsNow follows fewer sources than TopHub and has no trend alerts, daily digests or phone app.
  - q: Do people need an account to use NewsNow?
    a: No, anyone with the web address sees the news straight away, and each person's starred sources and card order are kept in their own browser. If you add a GitHub sign-in app during setup or later, people can sign in with GitHub to sync their layout between devices.
  - q: Is NewsNow available in English?
    a: No, the NewsNow interface is in Chinese only, and most of its sources are Chinese platforms. It does include English-language sources such as Hacker News, GitHub trending, Product Hunt and Steam.
  - q: Can I add my own news sites or RSS feeds to NewsNow?
    a: No, NewsNow shows a fixed list of 40+ sources, and adding a new one means changing its code. To follow any website or blog you choose, a feed reader such as FreshRSS is a better fit.
  - q: How often does NewsNow update the headlines?
    a: NewsNow fetches each source again when its saved headlines are more than 30 minutes old, and you can refresh any card by hand. People signed in with GitHub can force a fresh fetch at once.
  - q: What server size do I need for NewsNow?
    a: The smallest server is enough for NewsNow. It is one small program that keeps the fetched headlines in a single file, so Cloudgate gives it the smallest size.
screenshots:
  - src: screenshots/news-columns.webp
    alt: "NewsNow in the dark theme, with the views More, Focus, Hottest and Real-time at the top and six source cards: V2EX latest posts, Weibo real-time hot searches as a numbered list, IT Home tech news, Cailian Press newsflashes, Hacker News stories with points, and Lianhe Zaobao, each showing when it was last updated with refresh, star and drag buttons"
    caption: "Your starred sources as cards, each with its latest or hottest headlines."
    credit: { text: "NewsNow · MIT", url: "https://github.com/newsnext/newsnow/blob/main/screenshots/preview-1.png" }
  - src: screenshots/source-search.webp
    alt: "The NewsNow source search open over the page, listing tech sources such as V2EX, Coolapk, IT Home, Solidot, Hacker News, Product Hunt and GitHub and China sources such as Zhihu, Weibo, Douyin, Baidu Tieba and Toutiao with star buttons, next to a preview of GitHub's trending repositories for today"
    caption: "Search the sources, preview one and star it to add it to your page."
    credit: { text: "NewsNow · MIT", url: "https://github.com/newsnext/newsnow/blob/main/screenshots/preview-2.png" }
---

NewsNow is a free, open-source news page that shows the trending and latest headlines from more than 40 news sites and social platforms side by side, a self-hosted alternative to TopHub (今日热榜). Each source gets its own card: Weibo and Baidu hot searches, Zhihu, Bilibili, Douyin, Toutiao, The Paper, Cailian Press and Wallstreetcn, plus Hacker News, GitHub trending, V2EX and Steam.

There are no accounts and no admin. Anyone who opens the address sees the news at once, stars the sources they care about and drags the cards into their own order, which their browser remembers. A small trading desk, for example, could keep one page open with Cailian Press, Wallstreetcn and Xueqiu side by side, and glance at it between calls instead of checking five apps.

The interface is in Chinese, and most sources are Chinese platforms, so NewsNow suits people who read Chinese. It works in any browser on a computer or phone and can be added to a phone's home screen. If you create a GitHub sign-in app, people can sign in with GitHub to keep their layout on every device.

Cloudgate installs NewsNow on a server Cloudgate provides or one you connect, and gives it a secure web address. Open it and the headlines are already there.
