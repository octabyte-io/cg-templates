---
apps:
  mlflow:
    fit: "Does W&B's core work: log each training run's settings, scores and files, compare runs side by side in charts, keep finished models in a versioned registry, and trace and evaluate AI apps the way W&B Weave does. It is Apache-2.0 with no seat limit and nothing behind a paid edition. W&B's screens are more polished and it has Reports for sharing results as articles, which MLflow does not, and MLflow has no official import of W&B history."
    import: no
  clearml:
    fit: "Logs W&B-style training runs with two lines of Python, catching code changes, packages, console output, GPU use and TensorBoard or Matplotlib charts on its own, and adds dataset versions, pipelines, Markdown reports and job queues for ClearML Agents on your own GPU machines. It is source-available under the SSPL rather than open source, needs a large server with at least 8 GB of memory, has no user roles or single sign-on in its free server, and has no official import of W&B history."
    import: no
moving: |
  MLflow has no official import from Weights & Biases, so most teams keep old runs in W&B and log new ones to MLflow. Sign in as admin with the password Cloudgate generated, and create a user for each person or training job. In your training scripts, set MLFLOW_TRACKING_URI to MLflow's web address with that username and password, and replace wandb.init and wandb.log with mlflow.start_run and mlflow.log_params and log_metrics, or turn on mlflow.autolog for frameworks such as scikit-learn, XGBoost and PyTorch Lightning. Register the models you keep in MLflow's model registry. A third-party script from DagsHub can copy W&B runs into MLflow, but it is not part of MLflow.

  ClearML has no W&B importer either. Sign in as admin with the password Cloudgate generated, open Settings, Workspace and create access keys, then run clearml-init on each laptop or training machine with ClearML's web, API (/api) and file (/files) addresses. In each script, replace wandb.init with ClearML's Task.init; ClearML then picks up TensorBoard and Matplotlib output by itself, and you log anything else with its logger. To run queued jobs, install the ClearML Agent on your own GPU machines. More people are added in ClearML's configuration, not from a users screen.
faq:
  - q: "Can Weights & Biases be self-hosted?"
    a: "For teams, only on its Enterprise plan; W&B's Free and Pro plans run in its cloud. MLflow self-hosts for free on any server, with users and permissions included."
  - q: "Can I import my W&B runs into MLflow?"
    a: "Not with MLflow itself. MLflow has no official W&B importer, so teams usually keep their history in W&B and log new runs to MLflow; a third-party script from DagsHub can copy runs across."
  - q: "Does MLflow also trace AI apps and agents?"
    a: "Yes. Since MLflow 3 it records traces of LLM apps and agents through OpenTelemetry, with one-line tracing for OpenAI, Anthropic, LangChain and over 60 other frameworks, plus evaluations with LLM judges and a versioned prompt registry."
  - q: "Should I choose MLflow or ClearML instead of Weights & Biases?"
    a: "MLflow for most teams: it is open source under Apache-2.0, runs on a smaller server and has users and permissions. ClearML if you also want dataset versioning, pipelines, reports and job queues for your own GPU machines in the same tool, and can give it at least 8 GB of memory and accept the source-available SSPL licence."
  - q: "Is ClearML open source?"
    a: "Not the server. ClearML Server is source-available under the SSPL, which is free for running it for your own team but is not an open-source licence; ClearML's Python SDK and Agent are open source under Apache-2.0."
developer: "Yes, for the code side. Cloudgate installs MLflow or ClearML and gives it a secure web address, but whoever writes the training scripts or AI app adds the app's tracking calls and points them at that address; ClearML's job queues also need its Agent installed on your own GPU machines. After that, the team compares runs and models in the browser."
---

Weights & Biases (W&B), now part of CoreWeave, is a hosted platform for machine-learning teams: it tracks training runs and their metrics, compares them in dashboards, stores models and datasets, and traces AI apps with its Weave tools.

Teams look for an alternative because W&B's paid plans are priced by seats and storage, its free plan caps both, and for teams, running it on your own servers is an Enterprise option. A self-hosted MLflow tracks experiments, versions models and traces AI apps on your own server with no seat limit, under the Apache-2.0 licence, though its screens are plainer than W&B's. ClearML is a broader, heavier choice that adds dataset versions, pipelines and job queues, with its server code source-available rather than open source.
