---
app: olivetin
vs: pagerduty-runbook-automation
vsUrl: https://www.pagerduty.com/platform/automation/runbook/
title: "OliveTin vs Runbook Automation: scope and price"
description: "OliveTin vs PagerDuty Runbook Automation: free buttons for set commands against a paid runbook platform. Compare price, workflows, access and hosting."
lede: "OliveTin or PagerDuty Runbook Automation comes down to scope: OliveTin is a free, open-source page of buttons that each run one set command, while Runbook Automation is a paid platform for multi-step jobs across many servers, tied into PagerDuty incidents. OliveTin suits small teams and homelabs handing out safe self-service tasks. Runbook Automation suits operations teams that need workflows, high availability and vendor support."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Paid add-on with no price on PagerDuty's pricing page; self-hosted edition on request"
  - label: Hosting
    app: "On your own server"
    vs: "PagerDuty's cloud, or Runbook Automation Self-Hosted as a container on yours"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary; built on Rundeck, whose community edition is open source"
  - label: What a job is
    app: "One command per button, which can ask for checked input first"
    vs: "Multi-step workflows built in a low-code editor, from scripts, commands and API calls"
  - label: Scheduling and triggers
    app: "Cron, calendar, on start-up, file changes, incoming web hooks, after another action"
    vs: "On demand, on a schedule or from events, with blackout calendars and job queuing"
  - label: Sign-in and access
    app: "Local accounts, OAuth2 single sign-on and access rules per action, all free"
    vs: "Single sign-on or LDAP, role-based access control and an audit log"
  - label: Reaching other servers
    app: "SSH from the app with keys you keep in its volume"
    vs: "Runbook Runners, agents behind firewalls, plus over 40 plugin integrations"
  - label: Support
    app: "Community help only"
    vs: "PagerDuty technical support"
chooseApp:
  - "You want people to run a handful of set tasks from a browser or phone without a terminal or a password to the server."
  - "You want no licence fee: every OliveTin feature, single sign-on included, is free and open source."
  - "You want something you can set up in an afternoon: one config file of buttons instead of a job platform to learn."
  - "You want your commands, logs and passwords on your own server, with no telemetry."
chooseVs:
  - "You need multi-step workflows across many servers, with job queuing, failed-job resume and node health checks."
  - "You want automation tied into PagerDuty incidents, to run diagnostics and fixes when an incident opens."
  - "You need high availability: Runbook Automation runs as a cluster with load balancing and automatic takeover."
  - "You want a managed service with vendor support instead of maintaining the tool yourself."
  - "You build jobs in a point-and-click editor; OliveTin's buttons are defined in a text file."
moving: "There is no import from Runbook Automation or Rundeck into OliveTin, and OliveTin can only take over the simpler jobs. Pick the jobs people start by hand that run one command, and add each as an action in OliveTin's config.yaml file with its command, any input it should ask for and who may run it, then restart the app. Jobs that reached servers through Rundeck nodes or Runbook Runners connect over SSH from OliveTin instead, with a key kept in the app's data volume. Give scheduled jobs a cron schedule on the same action. Multi-step workflows, approvals, job queues and PagerDuty incident actions do not carry over; keep them in Runbook Automation or move them to a fuller tool such as xyOps."
faq:
  - q: Is OliveTin better than PagerDuty Runbook Automation?
    a: "OliveTin is better when you only need safe buttons that run set commands, for free and on your own server. PagerDuty Runbook Automation is better for operations teams that need multi-step workflows across many servers, automation linked to PagerDuty incidents, high availability and vendor support."
  - q: Is OliveTin free?
    a: "Yes. OliveTin is free and open source under the AGPL-3.0 licence, and it has no pro or enterprise edition, while PagerDuty Runbook Automation is a paid product. To run OliveTin you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does PagerDuty Runbook Automation cost?
    a: "As of December 2026, PagerDuty's pricing page lists Runbook Automation as an add-on purchased separately and shows no price for it; the self-hosted edition is sold through a demo or sales contact. OliveTin has no licence fee; you pay only for the server it runs on."
  - q: Can I import my Runbook Automation or Rundeck jobs into OliveTin?
    a: "No. OliveTin has no importer for PagerDuty Runbook Automation or Rundeck jobs, so you add each job you want to keep as an action in OliveTin's config file. Single-command jobs move over easily; multi-step workflows do not have an equivalent in OliveTin."
  - q: Is OliveTin a lightweight Rundeck alternative?
    a: "For self-service tasks, yes. OliveTin covers the part of Rundeck and PagerDuty Runbook Automation where people press a button to run an approved command, with input checks, access rules and a log, but it has no workflows, node inventory or job queues."
  - q: Does OliveTin have single sign-on like Runbook Automation?
    a: "Yes, for free. OliveTin supports OAuth2 single sign-on, local accounts, trusted headers and access rules per action. In the Rundeck family, single sign-on is kept for the commercial PagerDuty Runbook Automation editions, not the free Rundeck community edition."
sources:
  - title: PagerDuty pricing
    url: https://www.pagerduty.com/pricing/
  - title: PagerDuty Runbook Automation
    url: https://www.pagerduty.com/platform/automation/runbook/
  - title: Runbook Automation Self-Hosted
    url: https://www.pagerduty.com/platform/automation/process-software/
  - title: Rundeck vs commercial products
    url: https://www.rundeck.com/rundeck-vs-commercial
  - title: Dagu documentation
    url: https://docs.dagu.sh
  - title: OliveTin README
    url: https://github.com/OliveTin/OliveTin/blob/3000.24.1/README.md
  - title: OliveTin documentation
    url: https://docs.olivetin.app/
  - title: OliveTin OAuth2 sign-in
    url: https://docs.olivetin.app/security/oauth2.html
  - title: OliveTin SSH actions
    url: https://docs.olivetin.app/action_examples/ssh-easy.html
  - title: Semaphore UI
    url: https://semaphoreui.com/
---

### What OliveTin and Runbook Automation are for

OliveTin turns commands you set up in advance into buttons on a web page. Each button can ask for input first, such as a host name, checks it, runs the command and shows the output. It is built for handing a few safe tasks to people who shouldn't have a terminal: restart a service, run a backup, check a website.

PagerDuty Runbook Automation is the commercial edition of Rundeck. Teams use it to build multi-step jobs from scripts, commands and API calls, run them across many servers and environments, and let others start approved jobs themselves. It also plugs into PagerDuty's incident response, so a job can diagnose or fix a known problem when an incident opens.

The overlap is self-service. Everything beyond one command per button is Runbook Automation's ground. For scheduled, multi-step jobs across your servers on a free, self-hosted tool, [xyOps](../../templates/xyops/) is the closer match, [Dagu](../../templates/dagu/) runs them as YAML workflows of shell, SSH and web-call steps, and [Semaphore UI](../../templates/semaphore-ui/) fits if your runbooks are Ansible playbooks, Terraform code or scripts, run from Git on demand or on a schedule.

### OliveTin and Runbook Automation pricing

As of December 2026, PagerDuty's pricing page lists Runbook Automation as an add-on "purchased separately" for its Incident Management and Reliability Platform plans, and shows no price for it. The hosted version offers a free trial. Runbook Automation Self-Hosted is sold through a demo request or a sales contact.

OliveTin is free under the AGPL-3.0 licence. There is no core, pro or enterprise edition, so single sign-on, access rules, scheduling and the API cost nothing. You pay for the server it runs on, and it needs very little: its README says it uses only a few MB of RAM.

### Workflows and scheduling

Runbook Automation builds jobs in a low-code editor and runs them on demand, on a schedule or from events. Rundeck's comparison page lists features kept for the commercial editions, including workflow visualisation, job queuing, failed-job resume, node health checks, blackout calendars and missed-job tracking.

OliveTin runs one command per action. Actions can start from a click, a cron schedule, set calendar times, app start-up, a file change, an incoming web hook such as GitHub's, or after another action finishes. There are no approvals, no visual workflows and no job queues.

### Access, sign-in and audit

Both tools control who can run what and keep a record of every run. Runbook Automation connects to your single sign-on or LDAP, uses role-based access control and logs every job run and outcome.

OliveTin has local accounts, OAuth2 single sign-on with providers such as Authelia and Authentik, trusted-header sign-in and access rules per action. Its log shows each run with the time, the person who started it and whether it worked.

### Reaching servers and other tools

Runbook Automation reaches remote environments through Runbook Runners, agents you deploy behind firewalls and in private networks, and has more than 40 plugin integrations, along with links to Jira, ServiceNow and Slack. It can run as a high-availability cluster.

OliveTin runs each command where it is installed. As Cloudgate installs it, commands run inside the app, so buttons reach other machines over SSH or call web hooks and APIs. It has an API of its own for scripts, and Prometheus metrics, but no vendor plugin catalogue and no clustering.
