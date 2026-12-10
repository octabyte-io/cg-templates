---
apps:
  xyops:
    fit: "Covers the core of Control-M for a handful of servers: jobs on schedules, cron expressions or webhooks, visual workflows with branches, parallel runs, joins and human approval, a web console, and alerts by email or web hook when a job fails. A small agent on each server runs the jobs, and xyOps also watches the servers' CPU, memory and disk. It has none of Control-M's ready-made connectors for mainframes, SAP or managed file transfer, and no vendor support contract unless you buy one from its makers."
    import: no
moving: |
  There is no import from Control-M, so rebuild your jobs in xyOps. Start with the jobs that run on ordinary Linux, Windows or macOS servers: sign in as admin with the password Cloudgate shows, then add more servers under Servers, Add Server, which installs the xySat agent on each. Add each job as an event with its script and schedule, then join jobs that depend on each other into a workflow, with what happens on success and on failure. Add an email server in the settings if you want email alerts, or use a web hook to Slack or Discord. Run both side by side until the results match, and keep Control-M for anything that needs its mainframe, SAP or file-transfer connectors.
faq:
  - q: "Can xyOps replace Control-M for mainframe or SAP jobs?"
    a: "No. xyOps runs scripts and plugins on Linux, Windows and macOS servers through its own agent. It has no ready-made connectors for mainframes, SAP or managed file transfer, so keep Control-M or another tool for those."
  - q: "Can xyOps run jobs that depend on other jobs?"
    a: "Yes. Its visual workflow editor chains jobs with branches, parallel runs, joins and human approval steps, and can run another job, send an email, call a web hook or open a ticket when one succeeds or fails."
  - q: "How many servers can xyOps run jobs on?"
    a: "As many as you add; there is no per-server or per-job fee. Each server runs the small xySat agent, which must be able to reach the xyOps server, and the xyOps server itself runs jobs from the start."
  - q: "Does xyOps come with support like Control-M?"
    a: "Not by default. Community support is free, and its maker PixlCore sells optional support plans; every feature is in the free software."
---

Control-M, made by BMC, is enterprise workload automation: it schedules and runs batch jobs and the dependencies between them across servers, mainframes, cloud services and business applications such as SAP, with managed file transfer and service-level tracking. BMC sells it as self-hosted software and as a SaaS service, with most plans priced on request.

Smaller teams look for a Control-M alternative when they need dependable job scheduling across a few servers without an enterprise contract. Self-hosted xyOps schedules scripts across your servers, chains them into visual workflows, watches the servers and alerts you when a job fails, with every feature in the free, open-source version. It suits a handful of servers and ordinary scripts rather than mainframe or SAP workloads.
