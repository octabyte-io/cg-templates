---
tagline: "Self-hosted Label Studio: label data to train and test AI models."
category: ai
alternativeTo: [labelbox, sagemaker-ground-truth]
ease: some-setup
easeNote: You sign in with the admin email you gave at setup and the generated password, create a project, pick a labeling template and import your data.
license: Apache-2.0
goodFor: Small AI and data teams labeling text, images or audio to train and test their own models
features:
  - title: Label almost any kind of data
    text: Text, images, audio, video, time series, web pages and multi-page documents, each in a labeling screen made for it.
  - title: Start from a ready-made template
    text: Pick a template for sentiment, named entities, bounding boxes, polygons, keypoints, transcription and more, or write your own layout.
  - title: Bring in your data
    text: Upload CSV, TSV, TXT or JSON files, or sync files from Amazon S3, Google Cloud Storage, Azure Blob Storage or a folder on the server.
  - title: Export in the format your model needs
    text: Download labels as JSON, CSV, COCO, Pascal VOC, YOLO, CoNLL 2003, spaCy and other formats.
  - title: Find and sort your tasks
    text: The Data Manager lists every task in a table you can filter and sort, with who labeled it and how many labels it has.
  - title: Pre-label with your own model
    text: Connect your own machine learning model, or import its predictions, so people correct suggestions instead of starting from scratch.
  - title: Automate it
    text: A REST API, a Python SDK and webhooks let you create projects, load data and pull labels from your own scripts.
switching:
  gain:
    - Free and open source, with no fee per user, label or data row
    - Your data and labels stay on your own server
    - Exports to the common training formats, so you're not tied to one tool
    - You can still read data from Amazon S3, Google Cloud Storage or Azure
  different:
    - You bring the people who label; there's no labeling workforce to hire, as with Scale AI or Ground Truth
    - User roles, task assignment, review steps, agreement scores and dashboards are only in the paid Enterprise edition
    - Labels made in Labelbox or Ground Truth don't import directly; they need converting to Label Studio's JSON first
    - You look after the server, its updates and its backups
faq:
  - q: Is Label Studio free?
    a: "Yes, Label Studio Community Edition is free and open source under the Apache 2.0 licence, with no limit on users, projects or labels. HumanSignal, the company behind it, also sells paid Starter Cloud and Enterprise editions that add user roles, task assignment, review workflows, agreement scores, dashboards and single sign-on. This template installs the free Community Edition; you pay only for your server."
  - q: Is Label Studio a good alternative to Labelbox?
    a: "Yes, for teams that want to label data on their own server: Label Studio handles text, images, audio, video and time series, and exports to COCO, YOLO, Pascal VOC, CSV and JSON. Labelbox is a hosted platform billed by usage, with more built-in team management and curation tools; in Label Studio those team features need the paid Enterprise edition, and past Labelbox labels don't import directly."
  - q: What is the difference between Label Studio Community and Enterprise?
    a: "Label Studio Community Edition is the free, open-source version: projects, every data type, templates, import, export, the Data Manager, your own model connections, the API and webhooks. Enterprise adds user roles and permissions, workspaces, task assignment, reviewers, agreement metrics, comments, annotator dashboards, activity logs, single sign-on and support. In Community Edition every invited user can see and edit every project."
  - q: How do I sign in to Label Studio the first time and add my team?
    a: "Sign in with the admin email you gave at setup and the generated password, which Cloudgate shows on the app's Variables page. Open sign-up is turned off, so to add people, open Organization from the menu, copy your organization's invite link and send it to them; resetting the link stops the old one working."
  - q: Which export formats does Label Studio support?
    a: "Label Studio exports labels as JSON, JSON-MIN, CSV, TSV, CoNLL 2003, COCO, Pascal VOC XML, YOLO, spaCy, an ASR manifest for speech, and brush masks as NumPy or PNG. The Export button in each project shows only the formats that fit that project's labels."
  - q: Can Label Studio pre-label data with my own model?
    a: "Yes, you can connect your own machine learning model as an ML backend in a project's Model settings, or import its predictions with your data, and labelers then correct the suggestions. Automatic pre-labeling with large language models and active learning loops are Enterprise features."
  - q: How do I back up self-hosted Label Studio?
    a: "Back up its PostgreSQL volume (label-studio-db-data), which holds your projects, tasks, labels and users, and its data volume (label-studio-data), which holds uploaded files, exports and the secret key created on first start. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies both volumes from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
  - q: "Can I move my data from Labelbox to Label Studio?"
    a: "There is no direct importer for Labelbox. Export your data and labels from Labelbox, convert them to Label Studio's JSON or CSV task format, and import them; existing labels come in as pre-annotations that your team can check and correct."
screenshots:
  - src: screenshots/labeling-editor.webp
    alt: "The Label Studio labeling screen for a support-email project: a customer email about a late order has NP-20431 marked as Order number, Gala apples as Product, Greenfield as Location and 14 March as Date, with the label buttons above, the task list on the left and the four labels listed in the Regions panel on the right"
    caption: "The labeling screen: highlight words in a customer email and tag them as products, dates, order numbers or places."
  - src: screenshots/data-manager.webp
    alt: "The Label Studio Data Manager for a customer-reviews sentiment project, a table of review tasks with ID, completed date, label counts, the person who labeled each one and the review text, and buttons for filters, sorting, Label All Tasks, Import and Export"
    caption: "The Data Manager: every task in a project, with filters and who labeled what."
  - src: screenshots/labeling-templates.webp
    alt: "The Label Studio template gallery in the Computer Vision category, with templates for segmentation with polygons and masks, object detection with bounding boxes, keypoint labeling, medical image classification and multi-page document annotation, and a list of other categories such as natural language processing, audio, video and time series"
    caption: "Ready-made labeling templates for images, text, audio, video and more."
  - src: screenshots/export-formats.webp
    alt: "The Label Studio Export data dialog listing JSON, JSON-MIN, CSV, TSV, CoNLL2003, COCO, COCO with images, Pascal VOC XML and YOLO, with the formats that don't fit the project greyed out"
    caption: "Export labels in the format your model training needs."
---

Self-hosted Label Studio is a free, open-source data labeling tool, an alternative to Labelbox and Amazon SageMaker Ground Truth that runs on your own server. Your team loads text, images, audio, video or time series into a project, labels them in the browser, and exports the labels to train or test a machine learning model.

Each project starts from a template, such as sorting reviews into positive and negative, tagging names and dates in emails, or drawing boxes around objects in photos. An online grocery shop, for example, could tag a few thousand customer emails by product, order number and delivery town, then export them to teach a model to route support requests. If you already have a model, connect it so it suggests labels and people only correct them.

Label Studio works in any web browser; there are no phone apps. It reads files you upload or syncs them from Amazon S3, Google Cloud Storage or Azure, and exports to JSON, CSV, COCO, YOLO and other common formats. This is the free Community Edition: user roles, task assignment and review workflows are in HumanSignal's paid Enterprise edition.

Cloudgate installs Label Studio on a server Cloudgate provides or one you connect, with the database it needs and a secure web address, and creates your admin account.
