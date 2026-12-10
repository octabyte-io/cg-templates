---
apps:
  big-agi:
    fit: "A ChatGPT-style chat for one person or a small group that talks to OpenAI's GPT models and to Anthropic, Google Gemini, Mistral, DeepSeek, xAI, OpenRouter and models on your own computer, through your own API keys. It adds Beam, which asks several models the same question and merges the answers, plus personas, image generation, web search and voice. It has no ChatGPT phone apps, memory or custom GPTs, and chats stay in the browser you used."
    import: no
  odysseus:
    fit: "Keeps your chats on your own server, so they follow you to any browser, and adds agents with tools, deep research with cited reports, blind comparison of models, documents, an email inbox, notes and a calendar, with the AI provider you choose through an API key, an OpenAI-compatible service or Ollama. It has no phone apps, though it works in a phone's browser, and it is a young project with no tagged releases."
    import: no
moving: |
  big-AGI cannot import ChatGPT chats; it opens only its own backup files. Export your ChatGPT data first if you want to keep a copy of your old conversations. Create an API key with OpenAI, and with any other provider you want to try, such as Anthropic or Google, and add some credit to each account; API use is billed separately from a ChatGPT subscription. Sign in to big-AGI with the password Cloudgate shows you, add the keys in its model settings, and pick a model in each chat. Rebuild the custom instructions or GPTs you rely on as custom personas. Because chats are kept in each browser, use the same browser for the conversations you want to keep, and export important ones. Cancel ChatGPT Plus once you are happy with the switch.

  Odysseus cannot import ChatGPT chats either. Sign in as admin with the password Cloudgate generated, add an AI provider in Settings, such as an OpenAI API key or an [Ollama](../../templates/ollama/) address, and pick a model in each chat. Your chats are kept on the server, so you can carry on from any browser.
faq:
  - q: "Can I use GPT models without ChatGPT Plus?"
    a: "Yes. With an OpenAI API key, big-AGI chats with OpenAI's GPT models and you pay OpenAI for what you use, instead of a monthly subscription. The same window can also use Claude, Gemini and other models with their own keys."
  - q: "Is paying for the API cheaper than ChatGPT Plus?"
    a: "It depends on how much you chat. Light and occasional users often pay less through the API, because they pay only for what they use; heavy users of large models can pay more. Each provider shows your usage, and you can set spending limits there."
  - q: "Does big-AGI sync chats between my phone and computer?"
    a: "No. The self-hosted big-AGI keeps chats, settings and keys in the browser you use, so each device has its own history. You can export chats and install big-AGI on a phone from the browser."
  - q: "Should I choose big-AGI or Odysseus instead of ChatGPT Plus?"
    a: "Choose big-AGI for a light chat window that compares many companies' models side by side. Choose Odysseus if you want your chats kept on your own server and one workspace that also does deep research, email, documents, notes and a calendar."
---

ChatGPT Plus is OpenAI's paid personal plan for ChatGPT. For a monthly fee it gives one person more use of OpenAI's latest models than the free plan, with extras such as memory, custom GPTs, image generation, voice and apps for phones and computers.

People look for an alternative for a few reasons. The subscription costs the same whether you chat every day or once a week, and it only covers OpenAI's models, while many people now want to try Claude, Gemini or open models too. Some also prefer that their chat history is not kept in a chat company's account. big-AGI is open source and uses your own API keys, so you pay each provider only for what you use, switch between many companies' models in one window, and keep your chats in your own browser. It gives up ChatGPT's polished apps and memory in return.
