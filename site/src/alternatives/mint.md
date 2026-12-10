---
apps:
  budget-board:
    fit: "Built by its author to replace Mint: bank accounts, cards, loans and assets such as a house or car in one place, transactions sorted into categories, monthly budgets with rollover, savings and debt-payoff goals, spending trends and net worth. It can learn your categories from the transactions you have already sorted. Bank sync goes through a paid service you sign up for, such as SimpleFIN Bridge or LunchFlow, and there is no phone app from an app store."
    import: partly
  securo:
    fit: "Covers Mint's everyday view: every account in one place, transactions sorted into categories by rules, monthly budgets per category, savings goals marked on track or behind, recurring bills and net worth. It has no Mint importer, so history comes in from CSV or bank files, bank sync needs a provider you sign up for, and on a phone you use it in the browser."
    import: partly
moving: |
  Mint has shut down, so nothing can be exported from it now. If you downloaded your Mint transactions as a CSV file before it closed, create your accounts in Budget Board, then bring the file in through its CSV import, which lets you match the columns, choose the date format, pick the account for each row and review possible duplicates. If you have no Mint file, export recent transactions from your bank's website as CSV files instead. Then set your monthly budgets and goals, and add rules for payees you see often. For transactions that arrive on their own, connect SimpleFIN Bridge or LunchFlow in Budget Board's settings; both charge their own fee, and Budget Board syncs every 8 hours by default. Securo takes the same Mint or bank CSV file through its import, with column mapping, a preview and duplicate detection, and also reads OFX, QIF and CAMT files from your bank. Set up your category budgets and goals there, and for automatic transactions an admin adds a bank sync provider: Enable Banking for European banks, SimpleFIN for US banks or Pluggy for Brazilian banks.
faq:
  - q: "Can I still export my data from Mint?"
    a: "No. Intuit has shut Mint down, so its export is gone. A CSV file you downloaded before it closed can still be imported into Budget Board or Securo."
  - q: "Do Budget Board and Securo connect to my bank like Mint did?"
    a: "Only through a bank sync service you sign up for. Budget Board uses SimpleFIN Bridge or LunchFlow, both paid; Securo uses Enable Banking for European banks, SimpleFIN for US banks or Pluggy for Brazilian banks, and some providers charge. Without one, you import files from your bank or type transactions in."
  - q: "Do Budget Board and Securo have phone apps?"
    a: "Budget Board has no app in the app stores. Both run in your phone's browser with a layout for phones, and Securo can be added to the home screen."
  - q: "Can my partner and I share one budget?"
    a: "Yes, in Securo: you invite your partner into a shared workspace by email or link, each with their own sign-in. Budget Board has no shared household budget; each person signs in with their own account."
---

Mint was a free personal finance app from Intuit. It connected to your bank and card accounts, sorted spending into categories, and showed budgets, bills and your credit score in one place. Intuit shut Mint down in 2024 and moved its users to Credit Karma.

People who used Mint look for a replacement that keeps the same everyday view of their money: every account, where the money went this month, and how each budget is doing. Many also want that history kept somewhere it cannot be switched off. Budget Board was written as a self-hosted Mint replacement and keeps your accounts and transactions on your own server. The trade-off is that bank sync is not built in: you connect a paid sync service or import files. Securo covers the same ground with shared household workspaces and bank sync providers for Europe and Brazil as well as the US.
