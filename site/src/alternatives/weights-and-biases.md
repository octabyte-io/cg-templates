---
apps:
  mlflow:
    fit: "Does W&B's core work: log each training run's settings, scores and files, compare runs side by side in charts, keep finished models in a versioned registry, and trace and evaluate AI apps the way W&B Weave does. It is Apache-2.0 with no seat limit and nothing behind a paid edition. W&B's screens are more polished and it has Reports for sharing results as articles, which MLflow does not, and MLflow has no official import of W&B history."
    import: no
moving: |
  MLflow has no official import from Weights & Biases, so most teams keep old runs in W&B and log new ones to MLflow. Sign in as admin with the password Cloudgate generated, and create a user for each person or training job. In your training scripts, set MLFLOW_TRACKING_URI to MLflow's web address with that username and password, and replace wandb.init and wandb.log with mlflow.start_run and mlflow.log_params and log_metrics, or turn on mlflow.autolog for frameworks such as scikit-learn, XGBoost and PyTorch Lightning. Register the models you keep in MLflow's model registry. A third-party script from DagsHub can copy W&B runs into MLflow, but it is not part of MLflow.
faq:
  - q: "Can Weights & Biases be self-hosted?"
    a: "For teams, only on its Enterprise plan; W&B's Free and Pro plans run in its cloud. MLflow self-hosts for free on any server, with users and permissions included."
  - q: "Can I import my W&B runs into MLflow?"
    a: "Not with MLflow itself. MLflow has no official W&B importer, so teams usually keep their history in W&B and log new runs to MLflow; a third-party script from DagsHub can copy runs across."
  - q: "Does MLflow also trace AI apps and agents?"
    a: "Yes. Since MLflow 3 it records traces of LLM apps and agents through OpenTelemetry, with one-line tracing for OpenAI, Anthropic, LangChain and over 60 other frameworks, plus evaluations with LLM judges and a versioned prompt registry."
developer: "Yes, for the code side. Cloudgate installs MLflow and gives it a secure web address, but whoever writes the training scripts or AI app adds MLflow's tracking calls and points them at that address. After that, the team compares runs and models in the browser."
---

Weights & Biases (W&B), now part of CoreWeave, is a hosted platform for machine-learning teams: it tracks training runs and their metrics, compares them in dashboards, stores models and datasets, and traces AI apps with its Weave tools.

Teams look for an alternative because W&B's paid plans are priced by seats and storage, its free plan caps both, and for teams, running it on your own servers is an Enterprise option. A self-hosted MLflow tracks experiments, versions models and traces AI apps on your own server with no seat limit, under the Apache-2.0 licence, though its screens are plainer than W&B's.
