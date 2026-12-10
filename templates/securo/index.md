---
tagline: "Every account, budget, goal and shared bill in one private app."
category: finance
alternativeTo: [monarch, mint, quicken, splitwise]
ease: some-setup
easeNote: Open the setup screen right after deploying to create the admin account, then add your accounts and import your bank files or connect a bank-sync provider.
license: AGPL-3.0-only
goodFor: People, couples and families who want every account, budget, goal and shared expense in one private app, with bank sync for Europe, the US or Brazil
features:
  - title: See all your money in one place
    text: Checking, savings and card accounts, loans, investments and other assets add up to your balance and net worth, in any currency.
  - title: Sort transactions automatically
    text: Rules put each transaction in the right category, and recurring bills and subscriptions are tracked for you.
  - title: Set budgets and savings goals
    text: Give each category a monthly limit, and see whether each savings goal is on track or behind.
  - title: Bring your bank history with you
    text: Import OFX, QIF, CAMT and CSV files from your bank or from Quicken, and export transactions as CSV whenever you like.
  - title: Connect your banks if you want
    text: Turn on bank sync through Enable Banking for European banks, SimpleFIN for US banks or Pluggy for Brazilian banks.
  - title: Split shared costs
    text: Groups split a dinner, a trip or the rent equally, by amount or by percentage, and show who owes whom.
  - title: Keep separate books
    text: Separate workspaces keep household and business money apart, each shared with the people you invite, and business workspaces add invoices.
  - title: Sign in safely
    text: Passkeys, two-step sign-in with an authenticator app, and single sign-on with your own login provider.
switching:
  gain:
    - No subscription and no paid tier; every feature is free and you pay only for your server
    - Your accounts and transactions are stored on your own server, not in a finance company's cloud
    - Bank sync options for Europe and Brazil as well as the US
    - Shared-expense groups and separate business books in the same app
  different:
    - Bank sync is off until you sign up with a provider and add its details, and some providers charge
    - There is no importer for Mint or Monarch exports; you bring your history in as bank or CSV files
    - Budgets are monthly limits per category, not a give-every-dollar-a-job method
    - "Securo is a web app: you use it in a browser on your phone or computer, or add it to your phone's home screen"
faq:
  - q: Is Securo free?
    a: Yes, Securo is free, open-source software under the AGPL-3.0 licence, with no paid edition, seats or locked features. You pay only for your server and, if you use them, for a bank-sync provider or an AI provider.
  - q: Is Securo a good alternative to Monarch Money?
    a: Yes, Securo covers what most people use Monarch for, with every account, net worth, budgets, goals, rules, recurring bills and reports in one place. Monarch connects to your banks for you; with Securo you set up a bank-sync provider yourself, or import files from your bank.
  - q: Does Securo connect to my bank?
    a: Yes, once the admin adds a bank-sync provider in Securo's Admin Settings. Securo supports Enable Banking for about 2,500 European banks, SimpleFIN for US banks and Pluggy for Brazilian banks, and keeps connected accounts in sync every few hours. Without a provider, you import bank files or enter transactions by hand.
  - q: Can I import my data from Quicken or Mint?
    a: Partly. Securo imports QIF and OFX files, which Quicken can export, plus CAMT and any CSV file, with a preview before anything is saved. It has no dedicated importer for Mint or Monarch, so you bring that history in as CSV files.
  - q: How do I sign in to Securo the first time?
    a: Open Securo's web address right after setup and fill in the setup screen with your name, email, password and main currency; that creates the admin account. There is no default password, and until you do this anyone who opens the address could claim it. New people can sign up by default, so turn that off in Admin Settings once your household has joined.
  - q: Can I share Securo with my partner or family?
    a: Yes, you can invite people into a workspace by email or link and give each one a role. Groups also split shared costs with friends or roommates who don't have an account, and track who owes whom.
  - q: How do I back up self-hosted Securo?
    a: "Back up Securo's PostgreSQL volume (securo-db-data), which holds your accounts, transactions and settings, and its attachments volume (securo-attachments), and keep a copy of the SECRET_KEY and POSTGRES_PASSWORD variables. The securo-backups and securo-agent-knowledge volumes hold Securo's own backups and the optional AI assistant's files, and the Redis volume holds only working data. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The Securo dashboard for October 2026 with sample data: an available balance of $39,051.66 across checking, high-yield savings and wallet accounts, monthly income, expenses, net worth and a 53% savings rate, spending by category against budget bars for housing, groceries, shopping, food and transport, a balance evolution chart compared with July, and an emergency fund goal at 79%"
    caption: "The dashboard: balances, income and expenses, spending against budgets, and goal progress."
    credit: { text: "Securo · AGPL-3.0", url: https://github.com/securo-finance/securo/blob/v0.25.0/docs/screenshot.png }
  - src: screenshots/transactions-calendar.webp
    alt: "The Securo transactions page in calendar view for July 2026, filtered to a main checking account, with each day's closing balance and income and expense markers, and the selected day's payments listed on the right with payee, category and amount"
    caption: "Transactions in calendar view, with each day's balance and payments."
    credit: { text: "Securo · AGPL-3.0", url: https://github.com/securo-finance/securo/blob/v0.25.0/docs/transaction-calendar/calendar-single-account-light.png }
  - src: screenshots/goals.webp
    alt: "The Securo goals page in dark theme, with an emergency reserve at 40% marked on track and a vacation fund at 15% marked behind, each showing the amount saved, the monthly contribution and the days left"
    caption: "Savings goals, each marked on track or behind."
    credit: { text: "Securo · AGPL-3.0", url: https://github.com/securo-finance/securo/blob/v0.25.0/docs/pr-356/goal-wallet-list.png }
---

Securo is a free, open-source personal finance app you can self-host as an alternative to Monarch Money, Mint or Quicken. It brings your bank accounts, cards, loans, investments and other assets into one place, sorts your transactions with rules, and shows your budgets, savings goals, net worth and where your money goes, with your data on your own server.

You can import statements from your bank as OFX, QIF, CAMT or CSV files, or turn on bank sync through a provider: Enable Banking for European banks, SimpleFIN for US banks and Pluggy for Brazilian banks. Groups split shared costs and keep track of who owes whom, and separate workspaces keep household and business money apart. A couple, for example, can share one household workspace, budget for groceries and rent, split a holiday with friends in a group, and keep a freelance side business in a workspace of its own.

Securo runs in any web browser, on a phone or a computer, in English, Portuguese, Spanish, French, German and more. Optional extras, such as an AI assistant using the AI provider you choose, stay off until you turn them on.

Cloudgate installs Securo on a server Cloudgate provides or one you connect, together with its database, and gives it a secure web address. Open the setup screen straight away to create your admin account.
