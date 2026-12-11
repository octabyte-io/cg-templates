---
apps:
  octobot:
    fit: "Runs grid, DCA, crypto basket, TradingView-signal, AI and copy-trading strategies on more than 15 exchanges, with backtesting and paper trading to test them first, and keeps your exchange API keys on your own server. It has no bot subscription and no limit on bots by plan. It has no SmartTrade-style manual trading terminal, and its strategy designer and extra ready-made profiles need the paid Premium OctoBot extension."
    import: no
moving: |
  There is no import from 3Commas, so note each bot's settings, such as pair, order size, safety orders or grid range, before you switch. Sign in to OctoBot with the password Cloudgate created, accept its terms and pick the profile closest to your bot, such as Simple DCA, grid or TradingView signals, then set it up the same way. Backtest it and leave it in paper trading for a while before you connect your exchange account with a new API key, and stop the 3Commas bot on that pair first so the two don't trade against each other. If you trade on TradingView alerts, set up OctoBot's TradingView webhook in its settings and send your alerts there instead.
faq:
  - q: "Does OctoBot have DCA and grid bots like 3Commas?"
    a: "Yes. OctoBot includes Simple DCA, grid and staggered-order strategies, plus TradingView signals, crypto baskets, market making and copy trading, all free in the open-source version."
  - q: "Is it safer to keep exchange API keys on my own server?"
    a: "Your keys stay on a server only you control instead of a third-party platform, but you are then responsible for securing that server. Turn off withdrawals on the API keys you give any trading bot."
cost: "Yes, the open-source OctoBot is free, including grid, DCA, TradingView, AI trading, backtesting and paper trading, so you pay only for your server. Its makers sell a Premium OctoBot extension for the strategy designer and more profiles, and a separate hosted service, OctoBot cloud."
---

3Commas is a hosted crypto trading bot platform: you connect your exchange accounts with API keys and run DCA, grid and signal bots, or trade by hand with its SmartTrade terminal. It is sold as a monthly subscription, and each plan caps how many bots of each kind you can run.

Traders look for an alternative to avoid the subscription and bot limits, or to keep their exchange API keys off a third-party platform. Self-hosted OctoBot runs the same kinds of strategies on your own server, with backtesting and paper trading before real money is involved. Like any trading bot it can lose money, and it only trades while your server is running.
