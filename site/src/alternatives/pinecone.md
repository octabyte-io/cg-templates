---
apps:
  qdrant:
    fit: "Does Pinecone's main job, storing embeddings and finding the closest matches fast, with filters on the details attached to each item, hybrid search that mixes meaning and keywords, recommendations and a web dashboard, all in the free open-source version. Pinecone runs and scales the database for you; with Qdrant you look after the server, its updates and backups, and this install is one server with no automatic failover or sharding."
    import: yes
moving: |
  Qdrant's migration tool has a Pinecone mode that streams an index into a Qdrant collection, vectors and metadata included. Open Qdrant's dashboard with the API key Cloudgate generated, then run the migration tool from your own computer with your Pinecone API key and index name, and your Qdrant address and API key. Check the point count and run a few of your usual searches in the dashboard's console. Then change your app, LangChain or LlamaIndex setup or n8n workflow to Qdrant's client with the new address and key, since Pinecone's client does not talk to Qdrant. Size the server for your data: vectors are kept in memory unless you turn on on-disk storage or compression.
faq:
  - q: "Can I self-host Pinecone?"
    a: "No. Pinecone's database is closed source and runs only as Pinecone's managed service. Qdrant is an open-source vector database you can run on your own server, with every search feature in the free version."
  - q: "Can I move my data from Pinecone to Qdrant?"
    a: "Yes. Qdrant's migration tool copies a Pinecone index into a Qdrant collection, vectors and metadata included. Your code then switches to Qdrant's client with your server's address and API key."
  - q: "Does Qdrant work with LangChain, LlamaIndex and n8n?"
    a: "Yes. Qdrant has integrations for LangChain, LlamaIndex, Haystack, n8n and many other frameworks and tools, and official clients for Python, JavaScript and TypeScript, Go, Rust, .NET and Java."
  - q: "How much memory does Qdrant need?"
    a: "It depends on how many vectors you store and how large they are. Vectors sit in memory by default, so large collections need a bigger server, or Qdrant's compression and on-disk storage, which trade a little speed or precision for less memory."
developer: "Yes. Qdrant is a database for other apps, so a developer connects your AI app, code or n8n workflow to it. Cloudgate installs it, gives it a secure web address and generates its API key, and the dashboard lets you browse collections and test searches in the browser."
---

Pinecone is a managed vector database: it stores the embeddings an AI model makes from your text or images and finds the closest matches, for AI search, chatbots that answer from your own documents (RAG) and recommendations. It is closed source and billed by usage, for storage, reads and writes, above a minimum on its paid plans.

Teams look for an alternative when the usage bill grows with their data and traffic, or when their documents and embeddings should stay on their own servers. A self-hosted Qdrant does the same search work with no charge per read, write or stored vector, and its migration tool brings a Pinecone index across. In return, you run the server yourself.
