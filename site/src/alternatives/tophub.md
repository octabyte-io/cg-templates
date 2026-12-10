---
apps:
  newsnow:
    fit: "Shows the hot lists and latest headlines from more than 40 sources side by side, one card per source: Weibo and Baidu hot searches, Zhihu, Bilibili, Douyin, Toutiao, The Paper, Cailian Press and Wallstreetcn, plus Hacker News, GitHub trending, V2EX and Steam. You star the sources you want and drag them into order, with no account. It has fewer sources than TopHub, no daily digests, trend alerts or phone app, you can't add your own feeds without changing its code, and the interface is in Chinese only."
    import: no
moving: |
  There is nothing to export from TopHub. Open your NewsNow address, use the search box to find each hot list you follow on TopHub, such as Weibo, Zhihu or Bilibili, and star it so it appears in your Focus view; then drag the cards into the order you like. Your browser remembers the layout. To keep the same layout on your phone and computer, create a GitHub sign-in app and add its client ID and secret to NewsNow, then sign in with GitHub on each device.
faq:
  - q: "Does NewsNow have an English interface?"
    a: "No. NewsNow's interface is in Chinese only, and most of its sources are Chinese platforms, so it suits people who read Chinese. Its international sources, such as Hacker News, GitHub trending and Steam, show their headlines in their original language."
  - q: "Can I add my own sites or RSS feeds to NewsNow?"
    a: "Not from the page. NewsNow's sources are built into its code, so adding a new one means changing the code. For your own feeds, a feed reader such as FreshRSS is the better fit."
  - q: "How often does NewsNow update the hot lists?"
    a: "NewsNow keeps each source's headlines for 30 minutes by default, then fetches them again, spacing out its requests so the source sites don't block it. You can refresh a single card yourself at any time."
  - q: "Do I need an account to use NewsNow?"
    a: "No. Anyone who opens the address sees the headlines at once, and their starred sources are kept in their browser. GitHub sign-in is optional and only syncs the layout between devices."
---

TopHub (今日热榜, tophub.today) gathers the trending lists of Chinese sites in one place: Zhihu, Weibo, Baidu, Bilibili, Douyin, shopping sites and many more, sorted into categories, with daily digests, trend alerts, an app and a paid membership.

People look for an alternative when they want the same "what is hot right now" page without an account or membership, kept on their own server for themselves or their team. Self-hosted NewsNow does the core job: the hot lists you choose, side by side on one page that refreshes itself. Its makers now work on a successor called NewsNext and no longer take contributions, so treat NewsNow as finished software that does one thing.
