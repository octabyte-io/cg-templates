---
apps:
  label-studio:
    fit: "Does the core labeling work: load text, images, audio, video, time series or PDFs, label them in the browser with ready-made or custom labeling templates, pre-label with your own model, and export to JSON, CSV, COCO, YOLO, Pascal VOC and other formats. The free Community Edition has no user roles, reviews, task assignment, agreement scores or dashboards, and no managed labeling workforce or data catalogue like Labelbox's."
    import: no
moving: |
  Label Studio has no direct import from Labelbox. Export your data rows and labels from Labelbox, convert them to Label Studio's JSON task format, and import them; existing labels come in as pre-annotations you can check and accept. If your files sit in Amazon S3, Google Cloud Storage or Azure Blob Storage, connect that storage to the project instead of uploading them. Sign in with the admin email you gave at setup and the generated password, create a project, pick the labeling template closest to your Labelbox ontology and adjust its labels, then invite your labelers with the organization's invite link. In the free edition everyone invited can see and change every project, so invite only people you trust.
faq:
  - q: "Can I move my labels from Labelbox to Label Studio?"
    a: "Not directly. There is no importer, but labels exported from Labelbox can be converted to Label Studio's JSON format and imported as pre-annotations, which your team then checks."
  - q: "Does Label Studio's free edition have reviewer workflows and user roles?"
    a: "No. Roles, reviews, task assignment, agreement scores and performance dashboards are in Label Studio's paid Starter Cloud and Enterprise editions. In the free Community Edition every invited user can see and do everything."
  - q: "Which export formats does Label Studio support?"
    a: "JSON, JSON-MIN, CSV, TSV, CoNLL 2003, COCO, Pascal VOC XML, YOLO, spaCy, ASR manifests and brush masks as NumPy or PNG, depending on the kind of labels in the project."
---

Labelbox is a hosted platform for building training data for AI: teams label images, video, text and documents, curate their data, and can buy labeling done by Labelbox's own workforce. It has a limited free plan, and its paid plans are priced by usage in Labelbox Units or by quote.

Teams look for an alternative when the bill grows with the amount of data they label, or when the data must stay on their own servers. Label Studio's free Community Edition does the labeling and export work on your own server with no usage fee; in return, you bring your own labelers, and team features such as roles and reviews need its paid editions.
