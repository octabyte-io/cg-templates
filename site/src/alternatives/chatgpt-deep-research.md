---
apps:
  gpt-researcher:
    fit: "Does the same job: it plans research questions, searches the web, reads 20 or more sources and writes a cited report of 2,000 words or more, in one of 17 tones, which you download as PDF, Word or Markdown. You choose the AI provider, including local models, and the search engine, and can limit research to sites you trust or your own documents. It works best with OpenAI's models, each report costs API usage on your own keys, and it has no chat-style follow-ups or user accounts."
    import: no
  odysseus:
    fit: "Deep Research is one part of a larger AI workspace: it searches the web through the private SearXNG search engine installed with it, reads the sources and writes back a cited report, next to chat, agents, documents, email and notes. GPT Researcher is dedicated to reports, with report types, tones and PDF or Word downloads; Odysseus suits people who want research inside their everyday AI chat. Each report uses your own AI provider."
    import: no
  local-deep-research:
    fit: "Does the same job with privacy first: Quick Summary returns a cited answer in minutes, and Detailed Report writes a multi-section report with citations, from the web, academic papers on arXiv, PubMed and Semantic Scholar, and your own documents. Each person gets an encrypted account, sources go into a searchable library, and it runs with a local model or a hosted one such as OpenAI, Anthropic or Gemini. Reports are slower than ChatGPT's, especially with a local model on a server without a graphics card."
    import: no
moving: |
  There is nothing to import: GPT Researcher starts with an empty history, so download any ChatGPT reports you want to keep. Before your first report, add an OpenAI API key, or another provider's, and a search engine in the app's variables: Tavily needs a key, while DuckDuckGo works without one. Run a short Summary report first to check that everything works, then try the Detailed and Deep Research types. Each report pays your providers for what it uses, so start small and watch the bill.

  Odysseus starts empty too. Sign in as admin with the password Cloudgate generated, add an AI provider in Settings, then open Deep Research from its tools and ask your question. Web search goes through the SearXNG search engine installed with it, so no search key is needed.

  Local Deep Research starts empty as well. Register your account, with no default admin, and keep the password safe: it unlocks your encrypted data and can't be reset. Pick an AI model in Settings, a local one or a key for a hosted provider, then run a Quick Summary before a Detailed Report. Its private search engine is installed with it, so web search needs no key.
faq:
  - q: "How much does a GPT Researcher report cost?"
    a: "Only what your AI and search providers charge for it. The project's own figures put a typical report at about 10 US cents with OpenAI models, and a Deep Research report at about 40 cents."
  - q: "Can GPT Researcher use Gemini or Claude instead of OpenAI?"
    a: "Yes. It works with Anthropic, Google Gemini, Mistral, Groq, Azure OpenAI, local models through Ollama and more, though the project says it is most tested on OpenAI's models."
  - q: "Are these apps also alternatives to Gemini Deep Research?"
    a: "Yes. Gemini Deep Research does the same job inside Google's Gemini, and GPT Researcher and Local Deep Research replace it the same way, with Gemini models if you prefer them."
  - q: "Should I choose GPT Researcher, Local Deep Research or Odysseus for deep research?"
    a: "Choose GPT Researcher for the most complete research reports, with report types, tones and downloads. Choose Local Deep Research if privacy comes first or several people need their own accounts: it keeps each user's research encrypted, searches academic papers and your own documents, and is built to run on local models. Choose Odysseus if you want deep research as one tool in a private AI workspace that also has chat, documents, email and notes."
  - q: "Can I run deep research with a local AI model, with nothing sent to OpenAI?"
    a: "Yes. Local Deep Research and GPT Researcher both work with local models through Ollama, and Local Deep Research installs Ollama with it. Web searches still go out to the search engines you use, and local models are slow on a server without a graphics card."
---

ChatGPT deep research is the research mode in OpenAI's ChatGPT: you ask a question, and it browses the web for several minutes and writes a long report with citations. Google's Gemini has a similar Deep Research mode.

People look for an alternative because deep research runs only in OpenAI's cloud, on OpenAI's models, and how much you can use it depends on your ChatGPT plan: the free plan gets limited use, and the most goes to the highest paid plan. GPT Researcher runs on your own server with the AI and search providers you choose, keeps your report history with you, and costs only what each report uses. Local Deep Research does the same with an encrypted account for each person, academic search and a library of your own sources, and can run entirely on a local model.
