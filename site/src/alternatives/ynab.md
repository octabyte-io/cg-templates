---
apps:
  actual-budget:
    fit: "The closest match: the same envelope method, where you budget only the money you have and unspent money rolls over. It imports your YNAB budget with its history, works offline, has flexible rules and goal templates and custom reports. YNAB handles credit cards with existing debt more smoothly and has bank sync built in; in Actual, bank sync needs an account with a separate provider."
    import: yes
  firefly-iii:
    fit: "Not envelope budgeting: you set a monthly amount for each budget and track every account in detail with double-entry bookkeeping, rules, bills, savings goals and many reports. Choose it if you want a full record of your money rather than YNAB's give-every-dollar-a-job method. It has no YNAB importer and no built-in bank sync."
    import: partly
  sure:
    fit: "Category budgets rather than YNAB's envelope method, inside a wider view of every account, your investments and your net worth. It imports YNAB's register CSV exports, from the current YNAB and YNAB 4, so your transactions come across, but you set up your budget amounts again."
    import: partly
  paisa:
    fit: "Has monthly budgets per category with what is left to spend and rollover, but budgeting is one part of a wider record of spending, investments, bills and goals kept in a plain-text journal. Budgets are set in the journal text rather than YNAB's screens, it has no YNAB importer and no bank sync, and the double-entry format takes some learning."
    import: no
  openbudgeteer:
    fit: "Uses the same envelope idea with buckets: you put income into buckets for each purpose, and unspent or overspent amounts carry into the next month. It is much smaller than Actual Budget, with no YNAB importer, no bank sync, no phone app and one shared login, and you import bank statements as CSV files."
    import: no
  budget-board:
    fit: "Monthly category budgets with optional rollover of unspent money, rather than YNAB's give-every-dollar-a-job method, with goals, recurring transactions, trends and net worth across all your accounts. It has no YNAB importer, so only your transactions come across, as a CSV file, and bank sync needs a paid service such as SimpleFIN Bridge."
    import: partly
  wygiwyh:
    fit: "Not a budgeting app, on purpose: you record income and spending across accounts and currencies and see what you have left each month, with savings kept apart. It suits people leaving YNAB because they no longer want to budget. It has no YNAB importer, so budgets don't carry over; transactions come in through a CSV import profile."
    import: partly
  ocular:
    fit: "A budget planner rather than envelope budgeting: you set an amount for each income and expense line for every month of the year and see the result in charts, with no transactions and no bank sync. It suits people who used YNAB mainly to plan their year and want something simpler. It has no YNAB importer, so you type your categories and amounts in again."
    import: no
moving: |
  Export your budget from YNAB as a JSON file, then bring it in with Actual's YNAB importer when you open or create a budget. Accounts, categories, payees and transactions come across with your history. Check your credit card accounts after the import, since Actual handles card debt a little differently, and set up your rules again. If you want transactions to arrive on their own, connect a bank sync provider for your region, such as SimpleFIN Bridge in North America; otherwise import bank files. Firefly III has no YNAB importer: export your transactions from YNAB as a CSV file and bring them in with Firefly III's separate Data Importer app, which this template does not include, then set up your budgets again. Sure imports YNAB's register CSV export with your transactions; then set a budget for each category. Paisa has no YNAB importer: export your transactions from YNAB as a CSV file, bring them in with a Paisa import template you set up for its columns, then write your monthly budgets in the journal. Budget Board takes the same CSV export through its CSV import, where you match the columns; then set a monthly budget for each category. OpenBudgeteer has no YNAB importer: add your bank accounts with their current balances, set up a bucket for each YNAB category, then import new transactions from your bank's CSV files. WYGIWYH takes YNAB's CSV export through an import profile you write for its columns; your budgets stay behind, since WYGIWYH does not budget. Ocular has no YNAB importer and no transactions: create a group for each YNAB category group, add a line for each category and type in the monthly amounts you plan.
faq:
  - q: "Is there an alternative for people who want to stop budgeting?"
    a: "Yes, WYGIWYH. It is deliberately not a budgeting app: you track income and spending across accounts and currencies and see what is left each month, while savings stay untouched."
  - q: "Should I choose Actual Budget, Sure, Firefly III, Paisa, Budget Board, OpenBudgeteer or Ocular?"
    a: "Choose Actual Budget if you budget the YNAB way, giving every dollar a job; it uses the same envelope method and imports your YNAB budget. Choose Sure if you want every account, your investments and your net worth in one view, with simpler category budgets. Choose Firefly III if you want detailed tracking of every account with double-entry bookkeeping and reports, rather than envelopes. Choose Paisa if you want budgets, spending and investments in a plain-text journal you own. Choose Budget Board for simple monthly category budgets and savings goals in a Mint-style overview. Choose OpenBudgeteer if you want a simple bucket budget and are happy to import bank CSV files. Choose Ocular if you only want to plan your year month by month, without recording transactions."
  - q: "Can Actual Budget import from YNAB?"
    a: "Yes. Actual has a built-in importer for YNAB's current version and for the older YNAB 4, and it keeps your transaction history."
  - q: "Does Actual Budget connect to my bank?"
    a: "Only through a separate provider you sign up with, such as SimpleFIN Bridge in North America, which has its own small fee. Without one, you import bank files such as CSV, OFX or QFX, or type transactions in."
  - q: "Is there an Actual Budget phone app?"
    a: "The web app works on a phone and can be added to your home screen. An iOS app is in beta, and there is no official Android app."
---

YNAB, short for You Need A Budget, is a budgeting app built on envelope budgeting: you give every dollar you have a job before you spend it. It connects to banks in North America to bring in transactions.

People look for an alternative because YNAB is a subscription. When we checked its pricing page in November 2026, it cost $14.99 a month or $109 a year. Some also want their financial data on their own server rather than a company's. Actual Budget uses the same envelope method, imports your YNAB budget and has no subscription; you run it on your own server and bring your own bank sync if you want one. Sure suits people who want their net worth and investments alongside a simpler budget, Firefly III people who would rather track every account in detail than budget with envelopes, Paisa people who want their whole financial record, investments included, in plain text, and OpenBudgeteer people who want a simple bucket budget fed by bank files.
