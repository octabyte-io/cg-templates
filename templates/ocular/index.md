---
tagline: A self-hosted budget planner for the year ahead, month by month.
category: finance
alternativeTo: [ynab]
ease: easy
easeNote: Sign in as admin with the password Cloudgate shows you, then fill in your income and expense lines for the year.
license: MIT
goodFor: People who plan a yearly budget month by month and want charts instead of a spreadsheet
features:
  - title: Plan the whole year by month
    text: Group your income and expenses into lines such as rent or groceries, and fill in an amount for each month.
  - title: See where your money goes
    text: A dashboard shows income, expenses and what is left, with a chart that follows each income line through to your expenses.
  - title: Look back across years
    text: Keep a budget for every year, carry it over to the next one, and see all-time totals and year-on-year growth.
  - title: Bring in your spreadsheet
    text: Import the Google Sheets annual budget template, and export or import all your data as a JSON file.
  - title: Fit it to how you count
    text: Start your financial year in any month, pick your currency and use the app in 13 languages, in light or dark mode.
  - title: Use it on your phone
    text: Install it from the browser as an app on your phone or computer, and turn on privacy mode to hide amounts in public.
  - title: Give each person their own budget
    text: The admin adds users, and each one signs in to a separate budget.
switching:
  gain:
    - No subscription; Ocular is free and you pay only for your server
    - Your budget stays on your own server
    - A simple year-at-a-glance plan with clear charts, without daily bookkeeping
  different:
    - Ocular plans amounts per month; it does not record transactions or give every dollar a job like YNAB
    - It has no bank connections and cannot import a YNAB budget
    - There are no App Store or Google Play apps; you install the web app from the browser
faq:
  - q: Is Ocular free?
    a: Yes. Ocular is free, open-source software under the MIT licence, with no paid edition or locked features. You pay only for the server it runs on.
  - q: Is Ocular a good alternative to YNAB?
    a: Ocular is a good YNAB alternative only if you want to plan rather than track. It is a budget planner where you set amounts for each month of the year and see charts of the result; YNAB is envelope budgeting with transactions and bank import. If you want the YNAB method on your own server, Actual Budget is the closer match.
  - q: Does Ocular track my spending or connect to my bank?
    a: No. Ocular has no transactions and no bank connections; you type in an amount per line for each month, either what you plan or what you spent. Its makers say plainly that it is not meant for tracking individual expenses.
  - q: Can I import my Google Sheets annual budget into Ocular?
    a: Yes. Ocular began as a replacement for the Google Sheets annual budget template, and it imports that sheet's expenses and income as two CSV files. You can also export all your Ocular data as a JSON file and import it again.
  - q: How do I sign in to Ocular the first time?
    a: Sign in to Ocular with the user name admin and the password Cloudgate created for you, which you find on the app's variables page. There is no public sign-up page, and you can change the password in the app afterwards.
  - q: Can my partner or team have their own Ocular budget?
    a: Yes. The Ocular admin adds, edits and removes users in the app, and each user signs in to their own separate budget.
  - q: How do I back up self-hosted Ocular?
    a: "Back up Ocular's one data volume (ocular-data), which holds every user and budget; you can also export each budget as a JSON file from the app. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together ([user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack))."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The Ocular dashboard for 2026 with cards for income ($59,044), expenses ($54,653, 93%) and ending balance ($4,391), above a flow chart that follows income lines such as client projects, workshops and print shop sales through to expense groups Home, Everyday, Business, Savings and Leisure and lines such as rent, groceries and tax reserve"
    caption: "The dashboard: a year's income and expenses, and a chart of where each part of your income goes."
  - src: screenshots/expenses.webp
    alt: "The Ocular expenses table for 2026 with groups Home, Everyday, Business, Savings and Leisure, lines such as rent, electricity and heating, groceries, software subscriptions, tax reserve and holidays, a column for each month from January to December, and a total and average for every line"
    caption: "Expenses: one line per cost and one column per month, with totals and averages."
  - src: screenshots/summary.webp
    alt: "The Ocular yearly summary with a line chart of income, expenses and ending balance for each month of 2026, followed by tables of monthly income, expenses, net savings and ending balance, and totals per income and expense group"
    caption: "The yearly summary: how income, expenses and your balance move through the year."
  - src: screenshots/all-time.webp
    alt: "The Ocular all-time view for 2025 to 2026 with cards for year-on-year income growth, year-on-year expense growth, all-time income, expenses and savings, and a chart of monthly income and expenses with trend lines across both years"
    caption: "All time: totals and year-on-year growth across every year you have budgeted."
---

Ocular is a free, self-hosted budget planner: you list your income and expenses, fill in an amount for each month of the year, and it shows you where your money goes in clear charts. It began as an open-source replacement for the Google Sheets annual budget template, and it is a simpler, plan-ahead alternative to apps like YNAB.

A freelance designer, for example, could enter expected client income and workshop fees, then rent, groceries, software, a monthly tax reserve and savings, and see straight away whether the year adds up. As the months pass, they can replace the plan with what really came in and went out, and compare this year with last year.

Ocular is deliberately small. It does not connect to your bank or record single purchases, so there is nothing to categorize each day. It works in any browser, installs as an app on phones and computers, and the admin can add a separate budget for each person in the household or team.

Cloudgate installs Ocular on a server Cloudgate provides or one you connect, and gives it a secure web address. You sign in as admin with the password Cloudgate creates.
