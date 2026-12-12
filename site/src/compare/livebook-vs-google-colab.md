---
app: livebook
vs: google-colab
vsUrl: https://colab.research.google.com/
title: "Livebook vs Google Colab: price, GPUs, hosting"
description: "Livebook vs Google Colab: Livebook is a free, open-source Elixir notebook on your own server; Colab runs Python on Google's computers, with paid GPUs."
lede: "Livebook or Google Colab comes down to language and where your notebooks run: Livebook is a free, open-source notebook for Elixir that runs on your own server, with live co-editing built in, while Google Colab runs Python notebooks on Google's computers, with GPUs and paid plans for more power. Livebook suits Elixir teams who want shared notebooks and small apps they control. Colab suits Python users who need GPUs and nothing to install."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source; you pay only for the server. Paid Livebook Teams is optional"
    vs: "Free with limits; Colab Pro $9.99 and Pro+ $49.99 a month; Pay As You Go from $9.99 for 100 compute units"
  - label: Hosting
    app: "On your own server; your notebooks and data stay there"
    vs: "Google's cloud, with notebooks saved to Google Drive; Colab Enterprise runs in Google Cloud"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary"
  - label: Language
    app: "Elixir first, plus Erlang; Python cells are newer and experimental"
    vs: "Python, in Jupyter-style notebooks"
  - label: Computing power and GPUs
    app: "The CPU and memory of your server; no GPU in this template"
    vs: "GPUs and TPUs on Google's computers, with faster GPUs on paid plans, subject to availability"
  - label: Working together
    app: "Several people edit the same notebook at once, live; everyone shares one password"
    vs: "Share with Google accounts like a Google Doc, with comments"
  - label: Notebook format
    app: "Markdown-based .livemd files that read well in Git"
    vs: "Jupyter .ipynb files in Google Drive or GitHub"
  - label: Session limits
    app: "None set by Livebook; notebooks run as long as your server does"
    vs: "Free sessions run at most about 12 hours and stop when idle; Pro+ keeps running for up to 24 hours"
chooseApp:
  - "Your team works in Elixir: Livebook is built for it, with Smart cells, Kino charts, tables and maps, and connections to running Elixir systems."
  - "You want your notebooks and data on a server you control, not in Google Drive."
  - "You want several people to edit the same notebook at the same time and see each other's cursors and results."
  - "You want to turn a notebook into a small internal app, such as a form colleagues fill in, without the code showing."
  - "You want no monthly fee and no compute units: Livebook is free under the Apache-2.0 licence."
chooseVs:
  - "You work in Python: Colab is a Python notebook, while Livebook's Python cells are still experimental."
  - "You need GPUs or TPUs, for example to train machine learning models: Colab offers them, and this Livebook template has none."
  - "You want nothing to install or look after: Colab runs in the browser with a Google account."
  - "You want per-person Google account sharing and comments without paying extra; separate accounts and single sign-on in Livebook need the paid Livebook Teams."
  - "You rely on Google Drive, BigQuery or Gemini in Colab, which are built in."
moving: "Livebook cannot open Colab or Jupyter .ipynb notebooks, so there is no import: code moves by hand. Create a new notebook in Livebook, copy your text into Markdown cells, and rewrite the code in Elixir, or paste Python into Livebook's experimental Python cells and check that it runs. Copy your data files to the server instead of mounting Google Drive. Sign in with the password Cloudgate created, shown on the app's variables page, and start from the guides in the Learn section. If your notebooks are mostly Python and need GPUs, Colab or a Python notebook is the better home for them."
faq:
  - q: Is Livebook better than Google Colab?
    a: "Livebook is better than Google Colab for Elixir teams who want free notebooks on their own server, live co-editing and notebooks they can turn into small apps. Google Colab is better for Python work, for anything that needs GPUs, and for people who want nothing to install."
  - q: Is Livebook free?
    a: "Yes. Livebook is free and open source under the Apache-2.0 licence, including notebooks, live co-editing, Smart cells and apps inside your own Livebook, while Google Colab charges for Pro, Pro+ and extra compute units. Livebook Teams is an optional paid service from the same makers. To run Livebook you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Google Colab cost compared with Livebook?
    a: "As of December 2026, Google Colab is free with limited, unguaranteed resources; Colab Pro is $9.99 a month with 100 compute units, Colab Pro+ is $49.99 a month with 600 compute units, and Pay As You Go sells 100 units for $9.99. Self-hosted Livebook has no licence fee; you pay only for your server."
  - q: Can I import my Google Colab notebooks into Livebook?
    a: "No. Livebook has no converter for Google Colab or Jupyter .ipynb notebooks, so you copy the text into Markdown cells and rewrite the code in Elixir, or try it in Livebook's experimental Python cells."
  - q: Can Livebook run Python like Google Colab?
    a: "Partly. Livebook added Python cells as an experimental feature in version 0.16 and Python code completion in 0.19, but Elixir remains its main language. For Python-first work, Google Colab or a Python notebook such as marimo fits better than Livebook."
  - q: Does Livebook give me free GPUs like Google Colab?
    a: "No. Self-hosted Livebook runs on the CPU and memory of your own server, and this Cloudgate template has no GPU, so Livebook does not replace Google Colab for GPU-heavy work such as training large models."
sources:
  - title: Colab paid services pricing
    url: https://colab.research.google.com/signup
  - title: Google Colab FAQ
    url: https://research.google.com/colaboratory/faq.html
  - title: Livebook website
    url: https://livebook.dev/
  - title: Livebook README
    url: https://github.com/livebook-dev/livebook/blob/v0.19.12/README.md
  - title: Livebook changelog
    url: https://github.com/livebook-dev/livebook/blob/v0.19.12/CHANGELOG.md
  - title: Intro to Livebook Teams
    url: https://github.com/livebook-dev/livebook/blob/v0.19.12/docs/teams/intro_to_teams.md
  - title: Livebook authentication
    url: https://github.com/livebook-dev/livebook/blob/v0.19.12/docs/authentication.md
  - title: Livebook licence (Apache-2.0)
    url: https://github.com/livebook-dev/livebook/blob/v0.19.12/LICENSE
---

### Livebook and Google Colab pricing

As of December 2026, Google's Colab pricing page lists these options, in US dollars:

- **Colab**: free. Google says its resources are not guaranteed and not unlimited, and usage limits change.
- **Colab Pro**: $9.99 a month, with 100 compute units a month, faster GPUs, more memory and a larger Gemini quota.
- **Colab Pro+**: $49.99 a month, with 600 compute units a month, priority access to premium GPUs and background execution.
- **Pay As You Go**: no subscription; $9.99 for 100 compute units or $49.99 for 500.
- **Colab Enterprise**: pay for what you use in Google Cloud.

Compute units expire after 90 days, and how long they last depends on the machine and GPU you pick.

Self-hosted Livebook has no licence fee and no compute units. Your only cost is the server it runs on. Livebook Teams is a separate paid service from the same makers, with a free trial, that adds deploying apps to your own app servers, single sign-on, audit logs and shared team secrets. You don't need it to use Livebook.

### Elixir or Python

This is the difference that decides most choices. Colab is a hosted Jupyter notebook for Python, and most of its users, guides and libraries are Python.

Livebook is made for Elixir. Code cells run Elixir (and Erlang), Smart cells query PostgreSQL, MySQL or BigQuery, plot charts or build maps from a form, and Kino shows results as interactive charts, tables, maps and inputs. Livebook can also connect to a running Elixir system for debugging and automation. Python cells arrived as an experimental feature in version 0.16, so Livebook is not a Python-first replacement for Colab.

### Where your notebooks run

Google Colab runs your code on Google's computers and saves notebooks to Google Drive, or loads them from GitHub. There is nothing to install, but your data passes through Google, and sessions stop when you are idle or after a limit Google sets.

Livebook runs on a server you choose, and your `.livemd` notebooks and data stay in its storage. Cells run in a set order, packages are part of the notebook, and Livebook marks any result that is out of date. The trade-off is that you look after the server, its updates and its backups, and the computing power is only what your server has.

### Working together

Colab shares notebooks the way Google Docs does: you add people by Google account, and they can comment.

Livebook lets several people edit the same notebook at once, with no extra setup, and each person sees the others' cursors and results. In the free app everyone signs in with one shared password and shares the same settings and files, and anyone signed in can run any code on the server, so it suits a trusted team. Separate accounts, single sign-on and audit logs come with the paid Livebook Teams.

### What Colab has that self-hosted Livebook lacks

- **GPUs and TPUs.** Colab offers accelerators, with faster ones on paid plans. This Livebook template has no GPU.
- **Python first.** Colab is built around Python; Livebook's Python support is experimental.
- **Google integrations.** Colab connects to Google Drive and BigQuery and has Gemini for code generation.
- **No setup.** Colab needs only a browser and a Google account.
