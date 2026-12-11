---
tagline: "Self-hosted ClearML: log every training run, dataset and model."
category: ai
alternativeTo: [weights-and-biases, comet]
ease: some-setup
easeNote: You sign in as admin with the generated password, create access keys in Settings, then connect your training scripts with the clearml-init command.
license: SSPL-1.0
goodFor: Machine-learning teams that want runs, datasets and models logged automatically on their own server
features:
  - title: Log runs with two lines of code
    text: Add two lines to a Python training script and ClearML records its code version, uncommitted changes, packages, settings, console output, charts and GPU use.
  - title: Compare runs side by side
    text: Tick several runs to overlay their charts, line up their settings and spot what changed between the best and the rest.
  - title: Version your datasets
    text: Save each version of a dataset with its file list, sizes and the version it grew from, so every model can be traced to the data it learned from.
  - title: Keep your models in one place
    text: Models saved by your runs are listed with the run that trained them, ready to download or reuse.
  - title: Build pipelines
    text: Chain data preparation, training and evaluation steps into a pipeline and see each run as a graph.
  - title: Write reports
    text: Share Markdown reports with live charts from your runs, so results are explained in one place.
  - title: Run jobs on your own GPUs
    text: Clone a run, change its settings and queue it; a ClearML Agent on your GPU machine picks it up and runs it.
switching:
  gain:
    - Free to self-host, with no seat count and no storage quota beyond your own disk
    - Training code, data and models stay on your server
    - Dataset versioning, pipelines and job queues come with experiment tracking
    - Most logging happens on its own, including TensorBoard and Matplotlib output
  different:
    - The code is source-available under the SSPL, not open source
    - It needs a large server, with at least 8 GB of memory
    - The free server has no user roles, single sign-on or LDAP, and new users are added in its configuration
    - Your Weights & Biases history doesn't move across with an official tool
faq:
  - q: Is ClearML free?
    a: "Yes, the ClearML Server is free to self-host, with no seat or storage limit: experiment tracking, run comparison, the model repository, dataset versioning, pipelines, reports and job queues are included. Role-based access, single sign-on, LDAP, Hyper-Datasets and some dashboards are only in ClearML's paid plans. You pay only for your server."
  - q: Is ClearML open source?
    a: "No, not the server: the ClearML Server that Cloudgate installs is source-available under the Server Side Public License (SSPL) v1, which is not an approved open-source licence: the code is public and you can run it for your own team, but offering it to others as a service has extra conditions. The ClearML Python SDK and ClearML Agent are open source under Apache-2.0."
  - q: Is ClearML a good alternative to Weights & Biases?
    a: "Yes, if you want experiment tracking on your own server and also need dataset versioning, pipelines and job queues for your own GPUs. Weights & Biases has a more polished interface and is easier to start with as a hosted service. ClearML needs a large server, and its free server has no user roles. There is no official tool to move your Weights & Biases history across."
  - q: How do I sign in to ClearML the first time?
    a: "Sign in with the username admin and the password Cloudgate generated, which it shows with the app's sign-in details. ClearML opens with example projects already loaded. The free server has no screen for adding people; extra users are added to the server's configuration, and everyone who signs in sees the same workspace."
  - q: How do my training scripts send runs to ClearML?
    a: "Through the ClearML Python package: install it with pip install clearml, create access keys in the web app under Settings > Workspace, and run clearml-init with your ClearML web address. Then add two lines to your script (from clearml import Task, then Task.init with a project and run name) and each run is logged."
  - q: What server size do I need for ClearML?
    a: "An extra-large one: ClearML's documentation asks for at least 8 GB of memory and recommends 16 GB, because it runs MongoDB, Elasticsearch and Redis next to the web app, so Cloudgate gives it an extra-large (8 GB) server. Plan disk space for the models, datasets and files your runs upload."
  - q: How do I back up self-hosted ClearML?
    a: "Back up its MongoDB volumes (clearml-mongo-data and clearml-mongo-config), which hold projects, runs and models; its Elasticsearch volume (clearml-elastic-data), which holds metrics, charts and logs; its file server volume (clearml-fileserver), which holds uploaded models, artifacts and datasets; and clearml-redis-data and clearml-config. Keep a copy of the stack's ADMIN_PASSWORD and its generated secret and key variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/compare-runs.webp
    alt: "ClearML's Example Project in chart view, with twelve PyTorch base runs ticked in the tasks list and four charts overlaying them: epoch_accuracy, validation epoch_accuracy, epoch_loss and validation epoch_loss over iterations, and a bar at the bottom reading 12 tasks selected with a Compare button"
    caption: "Comparing runs: tick several and their training charts are drawn together."
    credit: { text: "ClearML · Apache-2.0", url: "https://github.com/clearml/clearml/blob/v2.4.1/docs/experiment_manager.gif" }
  - src: screenshots/dataset-versions.webp
    alt: "The ClearML dataset UrbanSounds with versions v1.0.0 to v1.0.5, v1.0.5 marked current, a graph showing which version each one grew from with sizes around 162 MB, a panel showing 246 files with 3 added, and the file list with sizes and SHA2 hashes"
    caption: "Dataset versions: each version's files and the versions it was built from."
    credit: { text: "ClearML · Apache-2.0", url: "https://github.com/clearml/clearml/blob/v2.4.1/docs/datasets.gif" }
  - src: screenshots/pipeline.webp
    alt: "A ClearML pipeline called Ingest and Evaluate, with its runs #4 to #11 listed as Running or Completed, and a graph of run #11 from data_ingestion through validation, deduplication and a train-test split to training and evaluation steps for five language models, with run info showing accuracy 0.91 and loss 0.06"
    caption: "A pipeline run: every step from data preparation to evaluation as a graph."
    credit: { text: "ClearML · Apache-2.0", url: "https://github.com/clearml/clearml/blob/v2.4.1/docs/pipelines.gif" }
---

Self-hosted ClearML is a machine-learning platform that logs every training run, dataset and model on your own server, and a free-to-host alternative to Weights & Biases and Comet. A data scientist adds two lines to a Python training script, and ClearML records the code, settings, console output, charts and files of each run so the team can compare them in the browser.

Beyond tracking, datasets get numbered versions, models are kept with the run that trained them, steps can be chained into pipelines, and reports explain results with live charts. A small company training a model to sort support emails, for example, could log each training run, compare accuracy across them in one chart, and keep the dataset version behind the model it puts into use.

ClearML works with PyTorch, TensorFlow, Keras, scikit-learn, XGBoost, LightGBM and Jupyter notebooks, and picks up TensorBoard and Matplotlib charts on its own. To run queued jobs on your own GPUs, install the free ClearML Agent on them. It has no phone app. The server's code is source-available under the SSPL.

Cloudgate installs the ClearML Server on a server Cloudgate provides or one you connect, turns on sign-in with an admin account, and gives it a secure web address. Your runs, datasets and models stay on your server.
