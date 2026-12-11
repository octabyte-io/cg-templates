---
apps:
  vane:
    fit: "Searches the web through its built-in SearXNG engine and writes an answer with numbered citations, in speed, balanced or quality modes, and can answer questions about files you upload. Its answers depend on the AI model you connect, it has no phone apps, and it has no user accounts: the template adds one shared sign-in."
    import: no
  khoj:
    fit: "Searches the web through its bundled SearXNG and answers with sources, with a research mode that digs deeper, and can draw on your own documents in the same answer. It is a broader personal assistant than a search engine, with agents and scheduled questions; answers depend on the AI model you connect, and it has no phone app, though it installs as a web app."
    import: no
  gpt-researcher:
    fit: "Writes long research reports rather than quick answers: it searches the web, reads 20 or more sources and writes a cited report you can download as PDF, Word or Markdown, with the AI and search providers you choose. It has no chat-style follow-ups or user accounts, a report takes a few minutes, and each one costs API usage on your own keys."
    import: no
  local-deep-research:
    fit: "Answers with citations through Quick Summary and writes full cited reports, searching the web through its own private search engine plus academic papers on arXiv, PubMed and Semantic Scholar and your own documents. Each person gets an encrypted account, and it runs with a local model or a hosted one. It is slower than Perplexity, a quick answer taking from 30 seconds to a few minutes depending on the model, and it has no phone apps."
    import: no
moving: |
  There is nothing to import: Vane starts with an empty library. Sign in, connect an AI provider such as OpenAI, Anthropic or Google with an API key, or a local model through [Ollama](../../templates/ollama/) or LM Studio, and choose your default model. To search from your browser's address bar, add Vane as a search engine with your Vane address followed by /?q=%s. Keep any Perplexity threads you need in Perplexity, or copy out the answers you want to keep. Khoj starts empty too: sign in to its admin page, add an AI provider key and a chat model, and web search works through its bundled SearXNG with no extra key. GPT Researcher starts empty as well: add an AI provider key and a search engine, such as Tavily or DuckDuckGo, then run a short Summary report to check it works. Local Deep Research starts empty too: register your account, pick a local model or enter a hosted provider's key in Settings, and ask a Quick Summary question first; its private search engine needs no key. Keep your password safe, because it unlocks your encrypted data and can't be reset.
faq:
  - q: "Does Vane need a paid AI subscription?"
    a: "No, but it needs an AI model. Use an API key from a provider such as OpenAI, Anthropic, Google or Groq, which charge for what you use, or run a local model with Ollama or LM Studio on your own hardware."
  - q: "Should I choose Vane, Khoj, GPT Researcher or Local Deep Research?"
    a: "Choose Vane for a dedicated answer engine that searches the web. Choose Khoj if you also want answers from your own documents and notes, with user accounts, agents and scheduled questions. Choose GPT Researcher for long, cited reports like Perplexity's deep research, which you download as PDF, Word or Markdown. Choose Local Deep Research for cited answers and reports that also search academic papers and your own documents, with an encrypted account for each person."
  - q: "Is Vane the same as Perplexica?"
    a: "Yes. Perplexica was renamed Vane in March 2026; it is the same project by the same developer."
  - q: "Can several people use Vane?"
    a: "Yes, through one shared sign-in. Vane has no user accounts, so everyone with the password sees the same search history."
---

Perplexity is an AI answer engine: you ask a question, and it searches the web and writes an answer with links to its sources, with apps for phones and computers.

People look for an alternative because heavy use means a subscription, and every question goes through Perplexity's service. When we checked its pricing page in November 2026, Pro cost $17 a month and Max $167 a month, both billed yearly. Vane, formerly Perplexica, does the same job on your own server: it searches the web through its own SearXNG engine and answers with the AI model you choose, including one that runs locally.
