---
tagline: "Self-hosted Pezzo: version AI prompts and track each request's cost."
category: ai
alternativeTo: [promptlayer, langsmith]
ease: some-setup
easeNote: The first person signs up at the console address, adds an OpenAI API key in the project settings, then connects the AI app with Pezzo's Node.js or Python client.
license: Apache-2.0
goodFor: Small teams with an OpenAI feature who want prompts managed outside the code
features:
  - title: Keep every prompt in one place
    text: Write and edit your app's AI prompts in Pezzo instead of in the code, with variables such as {customerName} that your app fills in.
  - title: Test before you save
    text: Fill in sample values and run the prompt against OpenAI to see the answer, then tune the model, temperature and answer length.
  - title: Save numbered versions
    text: Each change is saved as a version with a note and its author, and you can go back to any older version.
  - title: Publish without a new release
    text: Publish a version to Production or to a test environment, and your app picks up the new prompt straight away.
  - title: See every AI request
    text: A list of each request your app made, with its status, time taken, tokens and cost, filterable by status, date or cost.
  - title: Open a request to find the problem
    text: See the model, cost and duration of one request, with the exact prompt sent and the answer that came back.
  - title: Watch cost and speed per prompt
    text: Charts of total cost, tokens, number of calls and average time for each prompt, by hour, day, week or month.
  - title: Skip repeat calls with caching
    text: Identical requests can be answered from Pezzo's cache instead of OpenAI, which saves time and money while you build.
switching:
  gain:
    - Free and open source, with no plan, seat or request limits
    - Your prompts, customer messages and answers stay on your server
    - Self-hosting is free; PromptLayer and LangSmith keep it for Enterprise plans
    - A short, simple tool focused on prompts and request costs
  different:
    - Works with OpenAI only; PromptLayer and LangSmith support many AI providers
    - No release since May 2024, so expect no new features or quick fixes
    - No evaluations, test datasets or step-by-step agent traces
    - Nothing imports from PromptLayer or LangSmith; prompts are copied across by hand
faq:
  - q: Is Pezzo free?
    a: "Yes, Pezzo is free and open source under the Apache 2.0 licence, with no paid edition, licence key or usage limit. You pay for your server and for the OpenAI requests your app already makes."
  - q: Is Pezzo a good alternative to PromptLayer?
    a: "Yes, if you use OpenAI and mainly want a prompt registry and a log of every request with its cost: Pezzo versions prompts, publishes them to environments and shows each request's tokens, cost and answer, on your own server. PromptLayer supports more AI providers, has evaluations and is still developed, and it offers self-hosting only on its Enterprise plan."
  - q: Is Pezzo still maintained?
    a: "Only lightly. The latest release, 0.9.2, came out in May 2024, and since then the project has had only a security fix in March 2025. The makers' hosted Pezzo Cloud no longer answers. Pezzo still runs as it is, but don't expect new features or support for new AI providers."
  - q: How do I sign in to Pezzo the first time?
    a: "Open the Pezzo console address and sign up with your name, email and password; there is no default admin account. Pezzo then creates your organization and first project, and you add your OpenAI API key in the project settings. Anyone who can reach the address can sign up too, and Pezzo has no setting to turn that off, so keep the address to your team."
  - q: Which AI providers does Pezzo work with?
    a: "OpenAI. In Pezzo 0.9.2 prompts run on OpenAI's chat models only; Azure OpenAI and Anthropic were planned but never released. Your app connects through Pezzo's Node.js or Python client, or through its LangChain integration."
  - q: What server size do I need for Pezzo?
    a: "A medium server with 2 GB of memory. Pezzo runs its console and server together with PostgreSQL, ClickHouse, Redis and a sign-in service, and Cloudgate sets them all up. Request history grows with use, so leave room on the disk."
  - q: How do I back up self-hosted Pezzo?
    a: "Back up its PostgreSQL volume (pezzo-db-data), which holds accounts, projects, prompts, versions and environments; its ClickHouse volume (pezzo-clickhouse-data), which holds the request history; and its key store volume (pezzo-kms-data). Keep a copy of the KMS_MASTER_KEY variable too: without it a restored copy can't read your saved OpenAI key. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/prompt-editor.webp
    alt: "The Pezzo prompt editor for a prompt called GenerateTasks, with tabs Edit, Metrics, Versions and Settings, a version selector showing Latest (0f09f45), Publish and Commit buttons, the prompt text 'You are a talented task generator' using the variables goal and numTasks, and a settings panel for OpenAI Chat Completion with the gpt-3.5-turbo model, temperature, maximum response length, top P and penalty sliders"
    caption: "The prompt editor: the prompt text, its variables and the OpenAI model settings, with Commit and Publish."
    credit: { text: "Pezzo · Apache-2.0", url: "https://github.com/pezzolabs/pezzo/blob/v0.9.2/docs/platform/prompt-management/prompt-editor.png" }
  - src: screenshots/requests.webp
    alt: "The Pezzo Requests list for a test project, with an Add Filter button and a table of four requests showing their timestamp, status (three Success and one 404 Error), duration of about two seconds, total tokens and cost such as $0.0002"
    caption: "Every AI request your app made, with its status, time, tokens and cost."
    credit: { text: "Pezzo · Apache-2.0", url: "https://github.com/pezzolabs/pezzo/blob/v0.9.2/docs/platform/observability/requests-view.png" }
  - src: screenshots/request-details.webp
    alt: "The Pezzo Request Details panel: provider OpenAI, model gpt-3.5-turbo, 116 tokens, cost $0.0002, status Success, duration 2 seconds, and in chat view the prompt asking for two tasks to 'Become a chef' with the model's JSON answer"
    caption: "One request opened: the model, cost and time, with the exact prompt and answer."
    credit: { text: "Pezzo · Apache-2.0", url: "https://github.com/pezzolabs/pezzo/blob/v0.9.2/docs/platform/observability/request-inspector.png" }
  - src: screenshots/prompt-metrics.webp
    alt: "A Pezzo prompt's dashboard with four line charts over the past seven days, by day: Total Cost, Total Tokens, Total Executions and Avg. Execution Duration"
    caption: "Cost, tokens, calls and speed for one prompt over time."
    credit: { text: "Pezzo · Apache-2.0", url: "https://github.com/pezzolabs/pezzo/blob/v0.9.2/docs/platform/observability/prompt-metrics.png" }
---

Self-hosted Pezzo is an open-source tool for managing the AI prompts in your app and seeing what each OpenAI request costs, and a free alternative to PromptLayer that runs on your own server. You write, test and version prompts in Pezzo's web console, publish a version when it's ready, and your app fetches it, so a prompt change doesn't need a new release.

Every request your app sends to OpenAI is also recorded with its status, time taken, tokens and cost, and you can open any one to read the exact prompt and answer. A shop with an AI product-description writer, for example, could see which prompt costs the most each week, fix a wording that gives poor answers, test the new version on a sample product, and publish it to Production in a minute.

Pezzo works with OpenAI and connects through its Node.js and Python clients or LangChain. It is Apache-2.0 licensed with no paid edition, but development is quiet: the latest release is from May 2024.

Cloudgate installs Pezzo on a server Cloudgate provides or one you connect, together with the databases it needs, and gives it secure web addresses. Your prompts and answers stay on your server.
