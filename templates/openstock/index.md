---
tagline: A self-hosted stock market app for prices, charts and watchlists.
category: finance
alternativeTo: [yahoo-finance]
ease: some-setup
easeNote: Before you deploy, get a free Finnhub API key for the market data; afterwards each person creates an account on the sign-up page.
license: AGPL-3.0-only
goodFor: Individual investors, students and investment clubs who want a private stock watchlist with no ads
features:
  - title: Watch the whole market
    text: A dashboard for the US, India, Germany, Canada, Australia, Saudi Arabia, Poland, crypto and forex, with the main indexes, top stories, a heatmap and the day's leaders.
  - title: Find any stock fast
    text: Search every exchange Finnhub covers with a keyboard shortcut, and keep the stocks you're reading open as tabs.
  - title: Read the chart your way
    text: Candlestick charts with drawing tools and indicators such as moving averages, Bollinger Bands, RSI and MACD that stay on every chart.
  - title: Dig into a company
    text: Financials, technicals, the company profile, dividend yield and recent news on each stock's page.
  - title: Keep your watchlists
    text: A starred list of up to 50 stocks plus up to 10 named lists, saved to your own account.
  - title: Share public stock pages
    text: Every S&P 500 and Nasdaq-100 company gets a public page with its chart and latest SEC filings, with no account needed.
  - title: Use it in your language
    text: The app works in English, Polish and Arabic, on screens from a phone up to a desktop.
switching:
  gain:
    - No ads and no subscription; watchlists stay on your own server
    - Everyone in your club or class gets their own account and lists
    - Charts, news, financials and watchlists in one clean screen
  different:
    - In this template, quotes and watchlist prices refresh once an hour
    - Email price alerts aren't set up; they need a custom build of the app
    - Free market data gives quotes only for US stocks and crypto; other markets get charts only, some delayed or end of day
    - It tracks the market, not your holdings, and it isn't a broker, so you can't trade from it
faq:
  - q: Is OpenStock free?
    a: Yes, OpenStock is free and open source under the AGPL-3.0 licence, with no ads and no paid features in the app. It gets its prices and news from Finnhub, whose free API key is enough to run it, so you pay only for your server.
  - q: Is OpenStock a good alternative to Yahoo Finance?
    a: Yes, if you mainly use Yahoo Finance for watchlists, quotes, company financials and market news and want them without ads on your own server. OpenStock does not track your holdings or returns, its quotes refresh hourly in this template, and it can't import your Yahoo Finance watchlists, so you add stocks again.
  - q: Is OpenStock a free TradingView alternative?
    a: Partly. OpenStock's charts are TradingView's own free chart widgets, with drawing tools and indicators, placed next to OpenStock's watchlists, news and company pages. It has no paper trading, community scripts or TradingView-style alerts, so it replaces casual charting and watching, not TradingView's paid plans for active traders.
  - q: Are OpenStock's prices real-time?
    a: No, not in the Cloudgate template. OpenStock's quotes and watchlist prices refresh once an hour and are shared by everyone on your copy; charts are live for US stocks, crypto and forex and delayed or end of day for some other markets. OpenStock's 15-second mode and email price alerts need the app built from its source code.
  - q: Which stock markets does OpenStock cover?
    a: OpenStock's dashboard covers nine markets, the US, India, Germany, Canada, Australia, Saudi Arabia, Poland, crypto and forex. With a free Finnhub key, quotes and watchlist prices work for US stocks and crypto, Saudi and Polish prices come delayed from Yahoo Finance, and other markets show charts and company data only.
  - q: How do I sign in to OpenStock the first time?
    a: You create your own account; OpenStock has no default login. Open your OpenStock address, choose Get started and create an account with your name, email and a password, then answer a few short questions about your goals. There is no admin role, and anyone who can open the address can sign up, so share it only with the people you want.
  - q: How do I back up self-hosted OpenStock?
    a: "Back up OpenStock's MongoDB volume (openstock-mongo-data), which holds every account, watchlist and named list, and keep a copy of the BETTER_AUTH_SECRET, MONGO_PASSWORD and FINNHUB_API_KEY variables. Prices and news are fetched again from Finnhub, so they need no backup. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/home.webp
    alt: "OpenStock's home page in dark mode, with the headline Markets, minus the paywall, a market-hours dial showing New York time and the pre-market, regular and after-hours sessions, and an index pulse row with S&P 500, Nasdaq 100, Dow 30 and Russell 2000 prices above SPY and QQQ mini charts"
    caption: "The home page: a market-hours clock, the main US indexes and quick charts."
    credit: { text: "OpenStock · AGPL-3.0", url: "https://github.com/Open-Dev-Society/OpenStock" }
---

OpenStock is a self-hosted, open-source stock market app: prices, interactive charts, company financials, market news and your own watchlists in one place, and a free, ad-free alternative to Yahoo Finance for following the market. Search any stock, keep it on a watchlist and read its chart, news and numbers on one page. It is for tracking and research only; it isn't a broker and gives no financial advice. To track what you own rather than what you watch, use a portfolio tracker such as [Ghostfolio](/templates/ghostfolio/) or [Wealthfolio](/templates/wealthfolio/).

An investment club, for example, could run one OpenStock for its members. Each person signs up, keeps a watchlist of the companies the club is studying, and checks the S&P 500, the Nasdaq and the day's top stories on the dashboard before the monthly meeting.

Prices and news come from Finnhub, which needs a free API key, and the charts are TradingView's chart widgets. In this template quotes refresh once an hour; charts are live for US stocks, crypto and forex. There is no phone app, but OpenStock works in a phone's browser, in English, Polish and Arabic.

Cloudgate installs OpenStock with its database on a server Cloudgate provides or one you connect and gives it a secure web address. Open the address, create your account on the sign-up page, and start your first watchlist.
