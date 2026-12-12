---
apps:
  marimo:
    fit: "Runs Python notebooks on your own server, with SQL cells, an interactive table viewer, sliders, dropdowns and charts, notebooks you can present as apps, and AI help with your own API key. It is reactive, so changing a cell re-runs the cells that depend on it, and notebooks are saved as plain Python files. It has no free GPUs, runs only as fast as your server, and has one shared password instead of the Google account sharing Colab has."
    import: partly
  livebook:
    fit: "Livebook is a notebook for Elixir first: Markdown and code cells, charts, tables, maps and forms as output, Smart cells that query databases without code, and several people editing the same notebook at once, live. Notebooks are saved as .livemd files that read well in Git and can be deployed as small apps. Python cells are newer and experimental, there is no import of Colab's .ipynb notebooks and no free GPUs, and everyone shares one password; per-person accounts and single sign-on are in the paid Livebook Teams."
    import: no
moving: |
  Download each notebook from Colab with File, Download, Download .ipynb, and convert it with marimo's convert command on a computer with marimo installed, which turns a Jupyter or Colab .ipynb file into a marimo notebook saved as a .py file. Put the converted files in the app's notebooks folder, the marimo-notebooks volume, and open them from marimo's file browser. A converted notebook may need small fixes, for example where two cells define the same variable, which marimo does not allow, and Colab-only code such as mounting Google Drive needs replacing; keep your data files next to the notebook instead. Install the packages each notebook needs from the editor, and list them in the notebook, because installed packages are lost when the app is recreated.

  Livebook can't open Colab notebooks, so code moves by hand: create a notebook, copy your text into Markdown cells and rewrite the code, in Elixir or in Livebook's experimental Python cells. Sign in with the password Cloudgate created and start from the guides in its Learn section.
faq:
  - q: "Does marimo give me free GPUs like Google Colab?"
    a: "No. Self-hosted marimo runs on your own server, so it has the memory and processors of the server you choose and no free GPUs; work that needs a GPU needs a server with one."
  - q: "Can I open my Google Colab notebooks in marimo?"
    a: "Yes, after converting them. Download the notebook from Colab as .ipynb and run marimo's convert command, which turns it into a marimo notebook; some notebooks need small fixes afterwards."
  - q: "Can several people work in marimo at once like in Colab?"
    a: "Not the way Colab does it. Colab shares a notebook with other Google accounts; marimo has one shared password, no accounts and no live co-editing, and anyone with the password can run any Python code on your server. Share it only with people you trust, or give each person their own installation."
  - q: "Can marimo run R or Julia notebooks?"
    a: "No. marimo supports Python and SQL only."
  - q: "Should I choose marimo or Livebook to replace Google Colab?"
    a: "Choose marimo for Python notebooks, since it converts your Colab notebooks and Python is its main language. Choose Livebook if your team works in Elixir or wants to edit the same notebook together, live; its Python cells are still experimental and it can't import Colab notebooks."
---

Google Colab is Google's hosted notebook service: Jupyter-style Python notebooks that run on Google's computers, saved to Google Drive and shared with Google accounts, with free access to limited computing power and paid plans for faster machines and GPUs.

People look for a Colab alternative when their data must stay on their own server, when sessions that stop after a while get in the way, or when they want notebooks that are easier to version and reuse. Self-hosted marimo, free and open source under the Apache-2.0 licence, runs Python notebooks on your server, keeps every result in step with the code, and saves notebooks as plain Python files that work in Git and run as scripts or apps. It has no free GPUs and suits one person or a small trusted group better than a large team. Livebook, open source under the Apache 2.0 licence, is the choice for Elixir teams, with several people editing a notebook at once.
