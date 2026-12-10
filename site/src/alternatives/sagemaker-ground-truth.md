---
apps:
  label-studio:
    fit: "Does the labeling-tool side of Ground Truth on any server: label text, images, audio, video and documents in the browser with ready-made templates, pre-label with your own model, read your files straight from Amazon S3, and export to formats such as COCO, YOLO, Pascal VOC, CSV and JSON. It has no labeling workforce to hire and no automated labeling of its own, and reviews and task assignment are only in its paid editions."
    import: no
moving: |
  Label Studio cannot read Ground Truth labeling jobs, so set your projects up again. Sign in with the admin email you gave at setup and the generated password, create a project, and pick the labeling template closest to your Ground Truth task type, such as bounding boxes, image classification or named entities. Connect the S3 bucket that holds your data as the project's source storage, so files stay where they are, and add a second S3 bucket as target storage if you want labels written back to AWS. Existing labels from your output manifests can be converted to Label Studio's JSON format and imported as pre-annotations. Invite your own labelers with the organization's invite link.
faq:
  - q: "Can Label Studio use my data in Amazon S3?"
    a: "Yes. Label Studio connects to Amazon S3 as source storage, so it reads your files where they are, and it can write finished labels back to an S3 bucket."
  - q: "Does Label Studio include a labeling workforce like Ground Truth?"
    a: "No. Ground Truth can send work to Amazon Mechanical Turk or to labeling vendors; Label Studio is only the tool, so your own team or contractors do the labeling."
  - q: "Can I run Label Studio outside AWS?"
    a: "Yes. Label Studio runs on any server, in any cloud or on your own hardware, and it can also read data from Google Cloud Storage, Azure Blob Storage or local storage."
---

Amazon SageMaker Ground Truth is AWS's data labeling service: you create labeling jobs for images, video, text or point clouds inside your AWS account, and send them to your own private team, to Amazon Mechanical Turk or to labeling vendors. It is paid per labeled item, on top of what any workforce costs.

Teams look for an alternative when they want a labeling tool that runs outside AWS, has no per-item fee, or is easier to set up than labeling jobs in the AWS console. Label Studio's free Community Edition runs on any server and still reads your data from S3; you supply the labelers, and team features such as reviews and task assignment need its paid editions.
