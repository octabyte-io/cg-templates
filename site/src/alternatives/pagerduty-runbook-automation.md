---
apps:
  xyops:
    fit: "Does the same main job as Runbook Automation: schedules and runs scripts and plugins across your servers, chains them into visual workflows with approvals, and lets people start jobs on demand from a web console. Single sign-on, visual workflows, job queues and server health checks, which Rundeck keeps for its paid edition, are all free in xyOps. It runs jobs through a small agent on each server rather than over SSH from a node list, and it has no PagerDuty incident integration."
    import: no
moving: |
  There is no import from Rundeck or Runbook Automation, so recreate your jobs in xyOps. Sign in as admin with the password Cloudgate shows, then add your servers under Servers, Add Server, which installs the xySat agent on each one; where Rundeck reached a server over SSH, xyOps needs that agent instead. Add each job as an event with its script, the servers it runs on and its schedule, then rebuild multi-step jobs as workflows. Recreate notifications as email or web hook actions, set up single sign-on if your team uses it, and run both tools side by side until the jobs match.
faq:
  - q: "Is Rundeck free?"
    a: "Rundeck's community edition is free and open source, but single sign-on, high availability, workflow visualisation, advanced scheduling, job queuing and node health checks are in its commercial edition, PagerDuty Runbook Automation. xyOps includes all of those in its free, open-source version."
  - q: "Can xyOps run jobs over SSH without an agent, like Rundeck?"
    a: "No. xyOps runs jobs through its small xySat agent, which you install on each server and which runs on Linux, macOS, Windows and Docker. The agent must be able to reach the xyOps server."
  - q: "Can xyOps send alerts to PagerDuty?"
    a: "Through a web hook, yes: actions on job and alert outcomes can call any web hook, send email or open a ticket in xyOps. It has no built-in PagerDuty integration like Runbook Automation's."
  - q: "Does xyOps have single sign-on?"
    a: "Yes, free. xyOps supports OpenID Connect and has guides for Authentik, SAML, Active Directory and a trusted header from a sign-in proxy."
---

PagerDuty Runbook Automation is the commercial edition of Rundeck, the runbook automation tool PagerDuty maintains: teams use it to schedule jobs, run scripts across many servers and let others start approved tasks themselves. PagerDuty prices the hosted version per user each month plus a platform fee, and the self-hosted version on request.

Teams look for a Runbook Automation alternative when the features they want, such as single sign-on or visual workflows, are only in the paid edition, or when a per-user price is too much for a small team. Self-hosted xyOps schedules and runs scripts across your servers, chains them into visual workflows and alerts you when a job fails, with every feature, single sign-on included, in the free, open-source version.
