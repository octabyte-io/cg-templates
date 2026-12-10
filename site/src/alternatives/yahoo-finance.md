---
apps:
  openstock:
    fit: "Covers the market side of Yahoo Finance: search stocks on every exchange Finnhub covers, read interactive charts with indicators, company financials, dividends and news, and keep a starred list plus up to ten named watchlists of 50 stocks each, with dashboards for nine markets including the US, Germany, India, crypto and forex. In Cloudgate's template quotes refresh once an hour, with a free Finnhub key most markets outside the US and crypto get charts and company data but no quotes, and there are no email price alerts or holdings tracking. Its charts are TradingView's chart widgets."
    import: no
moving: |
  Get a free API key from Finnhub before you deploy; Cloudgate asks for it. Then open your OpenStock address, create your account on the sign-up page and add the stocks from your Yahoo Finance watchlists by searching for each ticker (Cmd or Ctrl+K), since OpenStock has no watchlist import. Anyone who can reach the address can sign up, so share it only with the people you want to use it. If you also track what you own and how it performs, add a portfolio tracker such as Ghostfolio or Wealthfolio alongside it.
faq:
  - q: "Does OpenStock show real-time stock prices?"
    a: "Not in Cloudgate's template. Quotes and watchlist prices refresh once an hour, while charts are live for US stocks, crypto and forex and delayed or end-of-day for other markets. OpenStock's realtime mode, with quotes every 15 seconds, needs a build from source."
  - q: "Can OpenStock track my portfolio and returns?"
    a: "No. OpenStock follows prices, news and watchlists, but it doesn't record what you own or how it performs. Ghostfolio and Wealthfolio, also in the catalogue, track holdings and returns."
  - q: "Can I trade stocks in OpenStock?"
    a: "No. OpenStock is for tracking and research only. It isn't a broker, it can't place trades, and its makers say nothing in it is financial advice."
  - q: "Which markets does OpenStock cover?"
    a: "It has dashboards for the US, India, Germany, Canada, Australia, Saudi Arabia, Poland, crypto and forex. With a free Finnhub key, quotes work for US stocks and crypto, Saudi and Polish prices come delayed from Yahoo Finance, and other markets show charts and company data only."
---

Yahoo Finance is one of the most used sites for following the stock market: quotes, charts, company financials, market news and watchlists, free with ads, with more data in its paid plans.

People look for an alternative when they want to follow the market without ads, or keep their watchlists on a server of their own rather than in a Yahoo account. Self-hosted OpenStock does that for a person, a family or an investment club, with each member signing up for their own watchlists. It is newer and narrower than Yahoo Finance: hourly quotes in the template, no portfolio tracking and no phone app, though it works in a phone's browser.
