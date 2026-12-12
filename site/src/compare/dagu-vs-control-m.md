---
app: dagu
vs: control-m
vsUrl: https://www.bmc.com/it-solutions/control-m.html
title: "Dagu vs Control-M: price, features and hosting"
description: "Dagu vs Control-M: Dagu is a free, open-source workflow scheduler for your own server; Control-M is BMC's enterprise platform from $2,400 a month."
lede: "Dagu or Control-M comes down to scale and cost: Dagu is a free, open-source scheduler that runs your scripts, SQL and SSH commands as YAML workflows on your own server, while BMC's Control-M is enterprise workload automation that starts at $2,400 a month. Dagu suits ops, data and IT teams that have outgrown cron. Control-M suits large organisations that orchestrate SAP, mainframe and file-transfer jobs with vendor support."
checked: 2026-12
glance:
  - label: Price
    app: "Community edition is free; Team $50 and Pro $150 a month add users, roles and single sign-on"
    vs: "SaaS Starter Pack from $2,400 a month, billed yearly; Enterprise priced by BMC's sales team"
  - label: Hosting
    app: "On your own server, as one program with no separate database; workers on other machines if needed"
    vs: "BMC's SaaS; self-hosted and hybrid only on the Enterprise plan"
  - label: Source code
    app: "Open source, GPL-3.0-or-later"
    vs: "Proprietary"
  - label: How you build workflows
    app: "YAML files, written in Dagu's web editor or kept in Git, with a graph of each workflow"
    vs: "Visual Workflow Designer, with GitOps and CI/CD integration"
  - label: What steps can run
    app: "Shell commands, SSH, web calls, SQL, S3 and SFTP file moves, email and approval steps"
    vs: "Servers, cloud services, data platforms, SAP, mainframes and managed file transfer"
  - label: Users and access
    app: "One admin login in the free edition; more users, roles, SSO and audit logs on Team or Pro"
    vs: "Role-based access, single sign-on and audit trails on every plan"
  - label: Support
    app: "GitHub issues and Discord; support with response targets on the custom Enterprise plan"
    vs: "24x7 support on every plan; Enterprise adds a dedicated Customer Success Manager"
  - label: Mobile apps
    app: "None; the web page works in a phone's browser"
    vs: "iPhone and iPad app for monitoring workflows"
chooseApp:
  - "You want no licence fee: Dagu's Community edition has no limit on workflows, runs or servers, so you pay only for the server."
  - "Your jobs are scripts, SQL, SSH commands and web calls that you want scheduled, retried and logged in one web page."
  - "You want workflows as short YAML files you can read, review and keep in Git, next to the scripts they run."
  - "You want one small program with no separate database to look after."
  - "You need an open-source licence (GPL-3.0-or-later) you can read and audit."
chooseVs:
  - "You orchestrate SAP or mainframe jobs: Control-M has SAP-certified interfaces and mainframe orchestration that Dagu lacks."
  - "You move files between systems under control: Control-M includes secure managed file transfer."
  - "You track business deadlines: Control-M has SLA management with predictive monitoring across your workflows."
  - "Many people need their own logins and roles: Control-M includes them, while Dagu's free edition has one admin login."
  - "You want a vendor contract with 24x7 support, or a managed service with built-in high availability and disaster recovery."
moving: "Dagu has no Control-M importer, so you rebuild your jobs. Sign in to Dagu as admin, then write each Control-M job as a Dagu workflow in YAML in the web editor: a schedule line with the same cron timing and time zone, one step per command, and which step waits for which. Steps can run shell commands, reach other servers over SSH, query databases, call web addresses and move files with S3 or SFTP. Add parameters so colleagues can start runs from a form, and approval steps where a person must sign off. Run both tools side by side until the results match. Jobs that rely on Control-M's SAP, mainframe or managed file transfer integrations have no equivalent in Dagu, so keep Control-M or another tool for those."
faq:
  - q: Is Dagu better than Control-M?
    a: "Dagu is better than Control-M for ops, data and IT teams that want their scripts, SQL and SSH commands scheduled, retried and logged for free on their own server. Control-M is better for large organisations that orchestrate SAP, mainframe and file-transfer jobs and want SLA management, many user accounts and vendor support."
  - q: Is Dagu free?
    a: "Yes. Dagu is free and open source under the GPL-3.0-or-later licence, and its Community edition has no limit on workflows, runs or servers, while Control-M starts at $2,400 a month. Dagu's paid Team and Pro licences add more users, roles, single sign-on and audit logs. To run Dagu you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Control-M cost compared with Dagu?
    a: "As of December 2026, BMC lists the Control-M SaaS Starter Pack from $2,400 a month, billed yearly, with execution volume capped, and prices the Enterprise plan through its sales team. Dagu's Community edition has no licence fee; its Team licence is $50 a month and Pro $150 a month."
  - q: Can I import my Control-M jobs into Dagu?
    a: "No. Dagu has no Control-M importer, so you rewrite each Control-M job as a Dagu workflow in YAML, with a cron schedule for its timing and step dependencies for the jobs that must wait on others."
  - q: Can Dagu run SAP or mainframe jobs like Control-M?
    a: "No. Dagu runs shell commands, SSH commands, SQL, web calls and file transfers, and has no SAP or mainframe connectors. Control-M works with SAP ECC, S/4HANA and BW through SAP-certified interfaces and also covers mainframe workloads."
  - q: Does the free Dagu edition support several users and single sign-on?
    a: "No. Dagu's free Community edition has one admin login and up to two API keys. More users, role-based access, single sign-on and audit logs need Dagu's paid Team or Pro licence. Control-M includes role-based access, single sign-on and audit trails on its plans, from $2,400 a month."
sources:
  - title: Control-M pricing
    url: https://www.bmc.com/it-solutions/control-m-pricing.html
  - title: Control-M overview
    url: https://www.bmc.com/it-solutions/control-m.html
  - title: Control-M for SAP
    url: https://www.bmc.com/it-solutions/control-m-sap.html
  - title: Control-M on the App Store
    url: https://apps.apple.com/us/app/control-m/id441450712
  - title: Dagu pricing
    url: https://dagu.sh/pricing
  - title: Dagu README and licence
    url: https://github.com/dagucloud/dagu
  - title: Dagu documentation
    url: https://docs.dagu.sh
  - title: Dagu authentication
    url: https://docs.dagu.sh/server-admin/authentication/
---

### Dagu and Control-M pricing

As of December 2026, BMC's pricing page shows two Control-M plans:

- **Starter Pack**: from $2,400 a month, billed yearly. It is SaaS only, has the full feature set with execution volume capped, and includes 24x7 support and automatic upgrades.
- **Enterprise**: priced by BMC's sales team, based on execution volume, how complex your setup is, support and compliance needs. It adds self-hosted and hybrid deployment, multi-tenant support and a dedicated Customer Success Manager.

Dagu's Community edition is free under the GPL-3.0-or-later licence, with no limit on workflows, runs or self-hosted servers. Its paid licences unlock features in the same program: **Team** at $50 a month or $500 a year for 3 servers, and **Pro** at $150 a month or $1,500 a year for 15 servers. Both add more user accounts, role-based access, single sign-on, audit logs, alert routing to Slack, Teams or PagerDuty, and unlimited API keys. A custom Enterprise plan adds support with response targets. Your cost for the free edition is the server, and a small one is enough.

### Hosting: your server or BMC's cloud

Dagu runs on a server you choose as one program that keeps its state in files, with no separate database or message broker. It can send work to workers on other machines when one server is not enough. Your workflows, run history and logs stay with you. The trade-off is that you look after the server, its updates and its backups.

Control-M's Starter Pack runs only as BMC's SaaS, with high availability and disaster recovery built in. Control-M Enterprise can also run on your own servers or as a mix of both.

### Building and running workflows

Dagu describes each workflow in one YAML file: its steps, which step waits for which, and its schedule. You write it in Dagu's web editor or keep it in Git next to your scripts. Schedules use cron with time zones, and Dagu can retry failed steps, catch up on missed runs and stop runs from overlapping. Every run shows a graph, a log for each step and the run history. Parameters appear as a form, so a colleague can start a run without editing a file, and a step can pause for someone to approve it. A built-in wiki holds runbooks next to the jobs.

Control-M has a Visual Workflow Designer, event triggers, API jobs, file transfers and GitOps and CI/CD integration. Its SLA management uses predictive monitoring to warn you before a business deadline is missed.

### What Control-M has that Dagu lacks

- **SAP and mainframe orchestration.** Control-M works with SAP ECC, S/4HANA and BW through SAP-certified interfaces and covers mainframe workloads. Dagu has no SAP or mainframe connectors.
- **Cloud and data integrations.** Control-M orchestrates jobs on AWS, Azure, Google Cloud, Snowflake and Databricks. In Dagu you call those services from your own scripts, web calls or SQL steps.
- **Managed file transfer and SLA management.** Control-M includes secure managed file transfer and service-level tracking. Dagu moves files with S3 and SFTP steps and emails you when a run fails.
- **Users, support and a phone app.** Control-M plans include role-based access, single sign-on, audit trails, 24x7 support and an iPhone and iPad app. Dagu's free edition has one admin login and community support, and it has no native app.

### Docker steps in the Cloudgate template

Dagu can run steps in Docker containers, but that needs full control of the server's Docker. The Cloudgate template leaves that access out for safety, so container steps are turned off. Shell commands, SSH, web calls, SQL, file transfers, email and approval steps all work as they are.
