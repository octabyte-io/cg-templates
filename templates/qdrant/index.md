---
tagline: "Self-hosted Qdrant: the vector database behind AI search and chat."
category: ai
alternativeTo: [pinecone]
ease: some-setup
easeNote: You open the dashboard with the generated API key, then point your AI app, n8n workflow or code at Qdrant's web address with the same key.
license: Apache-2.0
goodFor: Developers building AI search, document chatbots or recommendations on their own server
features:
  - title: Search by meaning, not just words
    text: Store the embeddings an AI model makes from your text or images, and find the closest matches fast.
  - title: Filter results like a database
    text: Attach details such as category, price, language or customer to every item and filter on them in the same search.
  - title: Mix meaning and keywords
    text: Hybrid search combines semantic and keyword matches in one query, so exact product codes and names still come first.
  - title: Give your chatbot a memory
    text: Use it as the knowledge store (RAG) for a chatbot that answers from your own documents, with LangChain, LlamaIndex, Haystack or n8n.
  - title: Recommend similar items
    text: Suggest products, articles or images like the ones a customer picked, and steer away from the ones they skipped.
  - title: See your data in the dashboard
    text: Browse collections, run requests in a console, map a collection as a picture and take snapshots, all in the browser.
  - title: Keep memory use in check
    text: Built-in compression and on-disk storage let large collections fit on a smaller server, trading a little speed or precision.
switching:
  gain:
    - Open source, with no bill for each read, write or stored vector
    - Your documents and embeddings stay on your server
    - Every search feature is in the free version, including filters and hybrid search
    - Qdrant's migration tool copies a Pinecone index across
  different:
    - You run the server and its updates; Pinecone does that for you
    - This install is one server, with no automatic failover or sharding
    - Memory use grows with your data, so large collections need a bigger server
    - One API key opens everything; there are no user accounts or roles in the dashboard
faq:
  - q: Is Qdrant free?
    a: "Yes, Qdrant is free and open source under the Apache 2.0 licence, and the self-hosted version has every search feature, the dashboard and snapshots. Qdrant's paid plans are for its managed Qdrant Cloud hosting and support. Self-hosted, you pay only for your server."
  - q: Is Qdrant a good alternative to Pinecone?
    a: "Yes, if you want an open-source vector database on your own server. Qdrant covers similarity search, payload filters, hybrid search and recommendations, and you pay one fixed server cost instead of usage-based fees. Pinecone is fully managed and has no self-hosted option, so with Qdrant you look after the server and updates yourself."
  - q: Can I move my data from Pinecone to Qdrant?
    a: "Yes. Qdrant's free Migration Tool reads a Pinecone index with your Pinecone API key and copies every vector and its metadata into a Qdrant collection, and it can resume if it's interrupted. The same tool also moves data from Weaviate, Chroma and other vector databases."
  - q: How do I sign in to the Qdrant dashboard?
    a: "With the API key Cloudgate generated: open your Qdrant web address with /dashboard at the end and paste the key when the dashboard asks for it. There is no username and there are no user accounts: the same key is what your apps and code send with every request, so keep it private."
  - q: What is a vector database used for?
    a: "A vector database stores the number lists (embeddings) an AI model makes from text, images or other data, and finds the ones closest in meaning. That powers search by meaning, chatbots that answer from your own documents, product recommendations and duplicate or similar-image finding."
  - q: What server size do I need for Qdrant?
    a: "A small server (1 GB of memory) is enough to start, and Cloudgate sets Qdrant up on one. Qdrant keeps vectors in memory by default, so the size you need grows with the number and length of your vectors; for millions of them, pick a bigger server or turn on compression and on-disk storage for the collection."
  - q: How do I back up self-hosted Qdrant?
    a: "Back up its two volumes: qdrant-storage, which holds your collections and their indexes, and qdrant-snapshots, which holds any snapshots you take; keep a copy of the QDRANT__SERVICE__API_KEY variable too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies both volumes from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
  - q: "Do I need to be a developer to use Qdrant?"
    a: "Yes, someone needs to connect it to your app: Qdrant is the memory behind an AI search box or chatbot, used through its REST and gRPC APIs and official client libraries for Python, JavaScript, Go, Rust, .NET and Java. Cloudgate installs it, gives it a secure web address and creates its API key, and the dashboard lets you browse collections and try searches."
screenshots:
  - src: screenshots/collections.webp
    alt: "The Qdrant dashboard's Collections page for a furniture shop, listing three collections, customer-reviews with 5 points, products with 24 points and support-articles with 10 points, each with a green status and its vector settings, plus Create Collection and Upload Snapshot buttons"
    caption: "The dashboard's Collections page: every collection, its size and its health."
  - src: screenshots/collection-points.webp
    alt: "The products collection in the Qdrant dashboard, with tabs for Points, Info, Snapshots and Visualize, a filter box, and items such as an oak dining table and a walnut coffee table shown with their category, description, price and stock details and a Find Similar button"
    caption: "Browse the items in a collection, filter them and find similar ones."
  - src: screenshots/visualize.webp
    alt: "Qdrant's Visualize view of a furniture shop's 24 products as dots on a map, coloured by category such as tables, chairs, sofas, beds, rugs and lighting, with the request that drew it on the right"
    caption: "A collection drawn as a map, so items with similar meaning sit close together."
  - src: screenshots/console.webp
    alt: "The Qdrant console with a request to find tables similar to the oak dining table, and the answer listing a pine kitchen table and a walnut coffee table with their similarity scores, prices and stock"
    caption: "The console: try a search with filters and see the results straight away."
---

Self-hosted Qdrant is a vector database and search engine, and a free, open-source Pinecone alternative that runs on your own server. It stores the embeddings an AI model makes from your text, images or products, and finds the closest matches by meaning, with filters on details such as category, price or language.

Qdrant isn't an app you use on its own: it's the memory behind one. Developers connect it to a chatbot that answers from the company's own documents, a search box that understands what people mean, or a "customers also liked" list. A furniture shop, for example, could store its product descriptions in Qdrant so a customer searching for "something to seat six for dinner" finds the oak dining table, even though the words don't match.

It works with LangChain, LlamaIndex, Haystack, n8n, Make and Pipedream, and with apps such as PrivateGPT and Kotaemon, through official Python, JavaScript, Go, Rust, .NET and Java clients and its REST API. Qdrant's migration tool can copy an existing Pinecone index across.

Cloudgate installs Qdrant on a server Cloudgate provides or one you connect, protects it with a generated API key and gives it a secure web address, with the dashboard at /dashboard. Your documents and embeddings stay on your server.
