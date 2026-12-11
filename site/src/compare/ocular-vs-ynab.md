---
app: ocular
vs: ynab
vsUrl: https://www.ynab.com
title: "Ocular vs YNAB: planning vs envelope budgets"
description: "Ocular vs YNAB: Ocular is a free, self-hosted planner for a year's budget by month; YNAB is a paid envelope budget app with bank import and phone apps."
lede: "Ocular and YNAB solve different budgeting jobs: Ocular is a free, open-source planner on your own server where you set an amount for each income and expense line for every month of the year, while YNAB is a subscription at $14.99 a month or $109 a year for envelope budgeting with transactions and bank import. Ocular suits people who want to plan a year at a glance. YNAB suits people who want to track every purchase against their budget."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay for the server"
    vs: "$14.99 a month or $109 a year (USD), after a 34-day free trial"
  - label: Hosting
    app: "On your own server only"
    vs: "YNAB's cloud only"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: Budget method
    app: "A plan: an amount for each income and expense line, for every month of the year"
    vs: "Envelope budgeting: give every dollar a job, with targets for each category"
  - label: Transactions and bank sync
    app: "None; you type monthly amounts, planned or actual"
    vs: "Records every transaction; bank import built in for select US, Canadian, UK and EU banks"
  - label: Charts
    app: "Dashboard with a flow chart from income to expenses, yearly summary and all-time view"
    vs: "Reports on spending, income and net worth"
  - label: Mobile apps
    app: "None in the app stores; install the web app from the browser"
    vs: "Apps for iPhone, Android and Apple Watch, plus the web"
  - label: Import
    app: "Google Sheets annual budget (CSV) and its own JSON files; no YNAB importer"
    vs: "Bank import and bank files"
chooseApp:
  - "You want no subscription: Ocular is free, and you pay only for a small server."
  - "You plan your year ahead by month and don't want to record every purchase."
  - "You budget in the Google Sheets annual budget template today: Ocular imports it."
  - "You want your budget on your own server, with a separate budget for each person you add."
chooseVs:
  - "You want to track every purchase against your budget: Ocular does not record transactions."
  - "You want transactions to arrive on their own: YNAB imports from select US, Canadian, UK and EU banks."
  - "You want the envelope method, where every dollar you have gets a job."
  - "You budget on your phone: YNAB has iPhone, Android and Apple Watch apps."
  - "You would rather not run or back up a server yourself."
moving: "Ocular has no YNAB importer, and it does not keep transactions, so your YNAB history stays behind; keep a YNAB export for reference. In Ocular, create an expense group for each YNAB category group, add a line for each category, and type in what you plan to spend each month, using your YNAB targets or recent months as a guide. Add your income lines the same way. If you also kept a budget in the Google Sheets annual budget template, Ocular can import that sheet's income and expenses as two CSV files."
faq:
  - q: Is Ocular better than YNAB?
    a: "Ocular is better than YNAB if you want a free, simple plan for the year on your own server, with no transactions to enter. YNAB is better if you want envelope budgeting that tracks every purchase, bank import and phone apps."
  - q: Is Ocular free?
    a: "Yes. Ocular is free and open source under the MIT licence, with no paid edition, while YNAB costs $14.99 a month or $109 a year. To run Ocular you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can I import my YNAB budget into Ocular?
    a: "No. Ocular has no YNAB importer and does not store transactions, so you set up your categories and monthly amounts again. Ocular can import the Google Sheets annual budget template and its own JSON exports."
  - q: Does Ocular connect to my bank like YNAB?
    a: "No. Ocular has no bank connections and no transaction list; you type in an amount for each line per month. YNAB imports transactions from select US, Canadian, UK and EU banks."
  - q: Can I share Ocular like a YNAB subscription?
    a: "Partly. The Ocular admin can add users, but each user gets a separate budget rather than a shared one. One YNAB subscription can be shared with up to six people."
sources:
  - title: YNAB pricing
    url: https://www.ynab.com/pricing
  - title: YNAB features
    url: https://www.ynab.com/features
  - title: Ocular quickstart
    url: https://simonwep.github.io/ocular/pages/quickstart
  - title: Ocular deployment guide
    url: https://simonwep.github.io/ocular/pages/deploy
  - title: Ocular source code
    url: https://github.com/simonwep/ocular
---

### What each one is for

Ocular is a budget planner. You list your income and your expenses in groups, such as Home, Everyday and Savings, and fill in an amount for each month of the year. Ocular adds it all up and shows whether the year balances. Its own docs say its goal is not to track individual expenses.

YNAB is envelope budgeting. You give every dollar you have now a job, record or import each purchase, and move money between categories when one runs short. It is built around the day-to-day record of what you spend.

### Ocular and YNAB pricing

As of December 2026, YNAB has one set of features and two ways to pay, in US dollars:

- **Monthly**: $14.99 a month.
- **Yearly**: $109 a year, which YNAB shows as $9.08 a month.

There is a 34-day free trial, and one subscription can be shared with a group of up to six people.

Ocular has no licence fee and no paid edition. Your cost is the server, and Ocular needs very little: it runs as one small container.

### Transactions, banks and imports

YNAB imports transactions from select US, Canadian, UK and EU banks, and you can import bank files elsewhere.

Ocular has no transactions at all, so there is nothing to import from a bank. You type one figure per line per month: what you plan, or what you really spent once the month is over. It imports the Google Sheets annual budget template, and exports and imports all your data as a JSON file. It has no YNAB importer.

### Charts and looking back

Ocular's dashboard shows a year's income, expenses and ending balance, and a flow chart that follows each income line through to your expense groups and lines. A yearly summary charts each month, and an all-time view gives totals and year-on-year growth across every year you have budgeted. You can start the financial year in any month and carry a budget over to the next year.

### Apps, users and privacy

YNAB has apps for iPhone, Android and Apple Watch, plus the web, and your budget lives in YNAB's cloud.

Ocular works in any browser and can be installed as an app from the browser on a phone or computer. It has a privacy mode that hides amounts, 13 interface languages and light and dark themes. The admin adds users, and each user signs in to a separate budget. Everything is kept on your own server.
