---
tagline: Self-hosted crypto trading bot you test on paper before going live.
category: finance
alternativeTo: [3commas, cryptohopper]
ease: some-setup
easeNote: Sign in with the password Cloudgate created, accept OctoBot's terms and pick a strategy; it trades on paper until you add your own exchange API keys.
license: GPL-3.0-or-later
goodFor: Crypto investors who want to test and automate grid, DCA or TradingView strategies on their own server
features:
  - title: Start from a ready-made strategy
    text: Pick a profile such as grid, simple DCA, crypto basket or index, staggered orders, market making or copy trading, and adjust its settings.
  - title: Test before you risk money
    text: Run a strategy on past market data with backtesting, or on a simulated portfolio with paper trading, which is where OctoBot starts.
  - title: Trade on your own exchange account
    text: Connect Binance, Coinbase, Bybit, Hyperliquid, MEXC, KuCoin, OKX or other supported exchanges with your own API keys.
  - title: Act on TradingView alerts
    text: Turn your TradingView alerts into orders; this needs a paid TradingView plan that can send webhooks.
  - title: Try AI trading
    text: Let an OpenAI model or a local Ollama model weigh in on trades, with your own key or server.
  - title: Follow it from anywhere
    text: Watch your portfolio and trades in the web interface, in Telegram, or in OctoBot's iPhone and Android app.
  - title: Add indicators and plugins
    text: Use technical signals such as RSI, moving averages and MACD, and extend OctoBot with add-ons called tentacles.
switching:
  gain:
    - No bot subscription for the open-source features, only the cost of your server
    - Your exchange API keys stay on your own server
    - Backtesting and paper trading included, so you can test a strategy without real money
    - Open-source code under GPL-3.0 that you can read and keep running
  different:
    - You look after the server, and the bot only trades while it runs
    - The strategy designer and extra ready-made profiles need the paid Premium OctoBot extension
    - No strategy marketplace like Cryptohopper's and no SmartTrade-style terminal like 3Commas'
    - Some exchanges block certain countries or server locations
faq:
  - q: Is OctoBot free?
    a: Yes, OctoBot is free and open source under the GPL-3.0 licence, including grid, DCA, basket, TradingView, AI trading, backtesting and paper trading. Its makers sell a Premium OctoBot extension, which unlocks the strategy designer and more profiles, and a separate hosted service, OctoBot cloud.
  - q: Is OctoBot a good alternative to 3Commas or Cryptohopper?
    a: Yes, if you want grid, DCA and signal bots on your own server with no subscription and your API keys kept there. OctoBot has no strategy marketplace like Cryptohopper's or SmartTrade terminal like 3Commas', and its strategy designer is part of the paid extension.
  - q: How do I sign in to OctoBot the first time?
    a: "Open the app's web address and enter the password Cloudgate created, shown on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file); there is no user name. Accept OctoBot's terms, then choose a strategy profile. A password changed inside OctoBot is replaced by the Cloudgate one at the next restart, so change it in Cloudgate instead."
  - q: Does OctoBot trade with real money straight away?
    a: No, OctoBot starts in paper trading, with a simulated portfolio. It can trade real money only after you connect your own exchange account with its API keys, so you can test a strategy with backtesting and paper trading first.
  - q: Can I lose money with OctoBot?
    a: Yes. A trading bot can lose money like any trading strategy, and OctoBot promises no profit; its makers say to use it at your own risk and not to risk money you are afraid to lose. Test a strategy in paper trading first and start with small amounts.
  - q: Which exchanges does OctoBot work with?
    a: OctoBot works with more than 15 exchanges, including Binance, Coinbase, Bybit, Hyperliquid, MEXC, KuCoin, OKX, Crypto.com, Bitget and Gate.io. Some exchanges block certain countries or server locations, so check that yours accepts connections from where your server is.
  - q: What server size do I need for OctoBot?
    a: Cloudgate gives OctoBot a medium server with 2 GB of memory, because backtests and a running strategy together need room. OctoBot's own stated minimum is one 1 GHz core, 250 MB of memory and 1 GB of disk.
  - q: How do I back up self-hosted OctoBot?
    a: "Back up OctoBot's user volume (octobot-user), which holds its settings, profiles and exchange accounts; the backtesting volume (octobot-backtesting) keeps downloaded market data, the tentacles volume (octobot-tentacles) holds add-ons it can download again, and the logs volume (octobot-logs) holds logs. Keep a copy of the OCTOBOT_WEB_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/strategy-profiles.webp
    alt: "OctoBot's Select the profile your OctoBot should use page in a light theme, with a top menu of Home, Trading, Portfolio, Profile, Accounts, Strategy design, Simulated trading, Backtesting, Community, Help and About, and six ready-made profile cards: Index trading, Profile copy trading, TradingView Signals Trading, Staggered Orders Trading, Simple DCA and Market making"
    caption: "Pick a ready-made strategy profile, such as simple DCA or TradingView signals, to start from."
  - src: screenshots/backtesting-report.webp
    alt: "OctoBot's Backtesting results page in a dark theme for a DCA strategy, with a summary table comparing the bot's result with the market average from a starting portfolio of 1000 USDC, a BTC/USDC candlestick chart from Binance with buy and sell markers and volume bars, and a table of simulated buy orders"
    caption: "A backtest (shown in OctoBot 2.0) replays a strategy on past market data before any real money is involved."
    credit:
      text: "OctoBot · GPL-3.0"
      url: https://raw.githubusercontent.com/Drakkar-Software/OctoBot/assets/backtesting_report.jpg
---

OctoBot is an open-source crypto trading bot that you host yourself, a free alternative to subscription bot platforms such as 3Commas and Cryptohopper. You pick a strategy, such as grid trading, dollar cost averaging, a crypto basket or TradingView alerts, test it on past data and on a simulated portfolio, and only then let it place orders on your own exchange account.

It suits people who already invest in crypto and want a fixed plan to run on its own rather than trading by hand. A shop owner who puts a set amount into Bitcoin each week, for example, could run the simple DCA profile in paper trading for a month, check the results in the web interface, and then connect their exchange account. Trading carries real risk: OctoBot promises no profit, and its makers say to use it at your own risk.

You follow the bot in the web interface, in Telegram or in OctoBot's phone app. The open-source bot includes backtesting, paper trading and AI trading with your own OpenAI key or Ollama; the strategy designer and extra profiles need the paid Premium extension.

Cloudgate installs OctoBot on a server Cloudgate provides or one you connect, gives it a secure web address and protects it with a password Cloudgate creates. It starts in paper trading.
