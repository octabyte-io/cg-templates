---
tagline: "Self-hosted MLflow: track experiments, models and AI app traces."
category: ai
alternativeTo: [weights-and-biases, comet, langsmith]
ease: some-setup
easeNote: You sign in as admin with the generated password, then point your training scripts or AI app at MLflow's web address with a username and password.
license: Apache-2.0
goodFor: Data-science and ML teams tracking experiments, versioning models and tracing AI apps in one place
features:
  - title: Track every training run
    text: Each run records its settings, scores, charts and output files, so you can see exactly what produced a result.
  - title: Compare runs side by side
    text: Sort and filter runs by any score or setting, and chart them together to pick the best one.
  - title: Keep models in one registry
    text: Registered models get numbered versions, aliases such as champion, tags and a link back to the run that trained them.
  - title: Trace your AI app
    text: Record every model call, document search and tool step of an LLM app or agent, with one line of code for OpenAI, Anthropic, LangChain, LlamaIndex and more than 60 other frameworks.
  - title: Score the quality of answers
    text: Check answers with built-in metrics and AI judges or your own rules, and compare each new version against a baseline.
  - title: Version your prompts
    text: Save prompts with commit messages and aliases, see what changed between two versions, and roll back when a change makes things worse.
  - title: Decide who sees what
    text: Add users and give each one read, use, edit or manage rights on each experiment, model and prompt.
switching:
  gain:
    - Free to self-host under Apache-2.0, with no seat cap and no storage quota beyond your own disk
    - Your training data, models and AI prompts stay on your server
    - Classic model training and LLM tracing in one tool
    - The same MLflow that Databricks, SageMaker and Azure ML host, so your code stays portable
  different:
    - Weights & Biases has a more polished interface and shared reports; MLflow's screens are plainer
    - Your Weights & Biases run history doesn't move across with an official tool
    - Models and files are stored on the server's disk, so large models need a bigger disk
    - You look after the server and its updates
faq:
  - q: Is MLflow free?
    a: "Yes, MLflow is free and open source under the Apache-2.0 licence, and the self-hosted server has no paid tier: experiment tracking, the model registry, tracing, evaluations, the prompt registry and user permissions are all included. You pay only for your server, plus any AI provider your app already uses."
  - q: Is MLflow a good alternative to Weights & Biases?
    a: "Yes, if you want experiment tracking and a model registry on your own server with no seat or storage limits. Weights & Biases has a more polished interface and built-in shared reports, and its free plan caps seats and storage, with private hosting on its Enterprise plan. Self-hosted MLflow tracks runs, compares them, stores models and also traces LLM apps."
  - q: Can I move my Weights & Biases runs to MLflow?
    a: "Not with an official tool: MLflow has no built-in importer for Weights & Biases history. Most teams keep their old runs in Weights & Biases for reference and log new runs to MLflow, which usually means swapping the wandb logging calls in your training scripts for mlflow ones."
  - q: How do I sign in to MLflow the first time?
    a: "Sign in with the username admin and the password Cloudgate generated, which it shows with the app's sign-in details. MLflow asks for them in a browser sign-in box and opens on the Experiments page. Strangers can't see anything without an account; as admin you can add users and choose what each one can read or change."
  - q: How do my training scripts and AI apps send data to MLflow?
    a: "Through MLflow's SDKs for Python, JavaScript and Java, its REST API or OpenTelemetry: set the tracking address to your MLflow web address and add a username and password, then log runs or turn on automatic tracing. A script needs only a few lines of code to start logging."
  - q: What server size do I need for MLflow?
    a: "A large one: MLflow and its PostgreSQL database use about 2.2 GB of memory while idle, so Cloudgate gives it a large (4 GB) server. Plan disk space for the models and files your runs save, because they are stored on the server."
  - q: How do I back up self-hosted MLflow?
    a: "Back up its PostgreSQL volume (mlflow-db-data), which holds your experiments, runs, models, traces and prompts, and its data volume (mlflow-data), which holds saved model files and artifacts plus the user accounts. Keep a copy of the stack's FLASK_SECRET_KEY, DB_PASSWORD and ADMIN_PASSWORD variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies both volumes from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
  - q: "Do I need to be a developer to use MLflow?"
    a: "Someone needs to add a few lines to your training scripts or AI app, because data reaches MLflow through its Python, TypeScript or Java SDK or its REST API. Cloudgate installs the server and gives it a secure web address; after that, anyone on the team can compare runs, models and traces in the browser."
screenshots:
  - src: screenshots/experiments.webp
    alt: "The MLflow experiment 'MLflow 3.0 Tracking Example' on its Models tab, listing eleven logged models from torch-iris-0 to torch-iris-100, each Ready, trained by run popular-snake-452 on the train dataset, with accuracy from 0.325 to 0.983 and ReLU activation"
    caption: "An experiment's models: every version with the run, dataset and scores that produced it."
    credit: { text: "MLflow · Apache-2.0", url: "https://github.com/mlflow/mlflow/blob/v3.18.1/docs/static/images/tracking/tracking-models-ui.png" }
  - src: screenshots/trace.webp
    alt: "An MLflow trace of generate_sales_email with the steps retrieve_customer_info and Completions, and the Chat tab showing the system prompt 'You are a helpful sales assistant.', the request for a follow-up email to a customer and the assistant's reply"
    caption: "One trace of an AI app: each step and the exact messages sent to the model."
    credit: { text: "MLflow · Apache-2.0", url: "https://github.com/mlflow/mlflow/blob/v3.18.1/assets/readme-tracing.png" }
  - src: screenshots/evaluation.webp
    alt: "MLflow GenAI Evaluation comparing a run to a baseline, with rows of customer email requests for Acme Corp, Global Retail and TechStart, their tokens and response times, and pass or fail results for following instructions (71%), including next steps (29%) and relevance (100%)"
    caption: "Evaluation results: each answer scored by AI judges, with pass rates per check."
    credit: { text: "MLflow · Apache-2.0", url: "https://github.com/mlflow/mlflow/blob/v3.18.1/assets/readme-llm-eval.png" }
  - src: screenshots/prompt-versions.webp
    alt: "MLflow comparing version 1 and version 2 of a summarization prompt, with their registration times, commit messages 'Initial commit' and 'Improvement', and the changed wording highlighted in red and green"
    caption: "The prompt registry: numbered versions with commit messages and a word-by-word diff."
    credit: { text: "MLflow · Apache-2.0", url: "https://github.com/mlflow/mlflow/blob/v3.18.1/assets/readme-prompt.png" }
---

Self-hosted MLflow is an open-source platform for tracking machine-learning experiments, storing models and tracing AI apps, and a free alternative to Weights & Biases and LangSmith that runs on your own server. Every training run or AI request your code sends to MLflow is saved with its settings, results and files, so your team can compare them and see what worked.

Data scientists use it to keep a record of each model they train and to choose which version goes live. Teams building chatbots and agents use its tracing, evaluations and prompt registry to see why an answer went wrong and whether a change made it better. A small online shop training a demand forecast, for example, could log each week's training run, compare accuracy across runs in one chart, and register the best model as the one its ordering script uses.

MLflow works with scikit-learn, PyTorch, the OpenAI and Anthropic SDKs, LangChain, LlamaIndex and dozens of other tools, from Python, JavaScript or Java. It has no phone app.

Cloudgate installs MLflow on a server Cloudgate provides or one you connect, together with its database, turns on sign-in with an admin account, and gives it a secure web address. Your runs, models and prompts stay on your server.
