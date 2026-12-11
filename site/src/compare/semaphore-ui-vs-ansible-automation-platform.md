---
app: semaphore-ui
vs: ansible-automation-platform
vsUrl: https://www.redhat.com/en/technologies/management/ansible
title: "Semaphore UI vs Ansible Automation Platform"
description: "Semaphore UI vs Ansible Automation Platform: a free, MIT-licensed playbook runner on your server against a quoted Red Hat subscription. Price, features."
lede: "Semaphore UI or Red Hat Ansible Automation Platform comes down to scope and cost: Semaphore UI is a free, MIT-licensed web app that runs, schedules and shares Ansible playbooks, Terraform and scripts on one small server, while Ansible Automation Platform is a Red Hat subscription, priced by quote, with an automation hub, Event-Driven Ansible and vendor support. Semaphore UI suits small IT and ops teams; Red Hat's platform suits large organisations."
checked: 2026-12
glance:
  - label: Price
    app: "Community edition free; Pro from $20 a month or $199 a year; Enterprise by quote"
    vs: "No public prices; Standard and Premium subscriptions by quote from Red Hat or a partner"
  - label: Hosting
    app: "On your own server, as one small app with a database; every plan is self-hosted"
    vs: "Self-managed on RHEL or OpenShift, or a Red Hat managed service in your AWS or Azure account"
  - label: Source code
    app: "Open source, MIT"
    vs: "Red Hat subscription product; its free upstream projects include AWX"
  - label: What it runs
    app: "Ansible, Terraform, OpenTofu, Terragrunt, Bash, PowerShell and Python"
    vs: "Ansible playbooks and rulebooks, in execution environments"
  - label: Schedules and workflows
    app: "Cron schedules and workflows that branch on success or failure, in the free edition"
    vs: "Schedules and workflows with multiple starting nodes, nested workflows and approval steps"
  - label: Sign-in
    app: "Username and password in Community; LDAP, OIDC single sign-on and two-factor in Pro"
    vs: "Local accounts plus LDAP, SAML, OIDC, GitHub, Azure AD, RADIUS and TACACS+ through its platform gateway"
  - label: Extra components
    app: "None beyond the runner; REST API, webhooks and notifications"
    vs: "Automation hub, Event-Driven Ansible, automation mesh, analytics and a self-service portal"
  - label: Support
    app: "Community support for free; business-hours SLA in Pro; custom SLA in Enterprise"
    vs: "Standard: 9am to 5pm support; Premium: 24x7 support"
chooseApp:
  - "You want to run, schedule and share Ansible playbooks from a browser without a subscription: Semaphore UI's Community edition is free under the MIT licence."
  - "You also run Terraform, OpenTofu or plain scripts and want them on the same screens as your playbooks."
  - "You want something small to run: Semaphore UI is one app and a database, without OpenShift or a cluster of nodes."
  - "Your playbooks, keys and run logs should stay on a server you control."
chooseVs:
  - "You need Event-Driven Ansible, a private automation hub or automation mesh to reach many networks, which Semaphore UI does not have."
  - "You want Red Hat's support, with 24x7 cover on Premium, certified content and a published product lifecycle."
  - "Your workflows need approval steps, nested workflows or more than one starting node, which Semaphore UI's own comparison lists as Ansible Automation Platform features."
  - "You need SAML sign-in, which Semaphore UI does not provide in any edition."
  - "You want the controller run for you as a managed service in your AWS or Azure account."
moving: "Your playbooks move across unchanged, because Semaphore UI runs them from the same Git repository, and Git-based inventories can be reused. Job templates, credentials, surveys, schedules, workflows and permissions are set up again by hand: add your SSH keys and passwords to the Key Store, connect the repository, create an inventory for each group of servers, then recreate each job template as a task template and add its schedule. Semaphore UI's makers offer an AWX migration tool on request, but say some AWX-specific settings, credential plugins and integrations need rebuilding. Event-Driven Ansible rulebooks and automation hub content have no equivalent. Run a few jobs against test servers, and turn off the old schedules, before you switch production over."
faq:
  - q: Is Semaphore UI better than Ansible Automation Platform?
    a: "Semaphore UI is better for small teams that want a free, light web interface to run, schedule and share Ansible playbooks, Terraform and scripts on their own server. Red Hat Ansible Automation Platform is better for large organisations that need Event-Driven Ansible, an automation hub, automation mesh and Red Hat support."
  - q: Is Semaphore UI free?
    a: "Yes. Semaphore UI's Community edition is free and open source under the MIT licence, with schedules, workflows and project roles included, while Ansible Automation Platform is a paid Red Hat subscription. To run Semaphore UI you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Ansible Automation Platform cost?
    a: "Red Hat does not publish prices for Ansible Automation Platform. As of December 2026 its pricing page lists Standard (9am to 5pm support) and Premium (24x7 support) subscriptions, priced by quote according to your size. Semaphore UI's Community edition is free, and its Pro edition starts at $20 a month."
  - q: Is Ansible Automation Platform the same as Ansible Tower?
    a: "Ansible Tower is now the automation controller, one part of Red Hat Ansible Automation Platform. Semaphore UI does the controller's main job, running and scheduling playbooks with logs and access control, but has none of the platform's other parts."
  - q: Can I move my Ansible Automation Platform jobs to Semaphore UI?
    a: "Partly. Semaphore UI runs your playbooks unchanged from Git, but Ansible Automation Platform job templates, credentials, surveys, schedules, workflows and permissions are rebuilt in Semaphore UI. Its makers offer an AWX migration tool on request."
  - q: Does Semaphore UI support single sign-on like Ansible Automation Platform?
    a: "Only in its paid Pro edition, which adds LDAP, Active Directory, OpenID Connect single sign-on and two-factor sign-in. Semaphore UI's free Community edition uses usernames and passwords, and no Semaphore UI edition has built-in SAML, which Ansible Automation Platform supports."
sources:
  - title: Red Hat Ansible Automation Platform pricing
    url: https://www.redhat.com/en/technologies/management/ansible/pricing
  - title: Red Hat Ansible Automation Platform
    url: https://www.redhat.com/en/technologies/management/ansible
  - title: Ansible Automation Platform 2.6 installation and upgrade guide
    url: https://www.redhat.com/en/blog/installation-and-upgrade-guide-ansible-automation-platform-26
  - title: Ansible Automation Platform on AWS
    url: https://www.redhat.com/en/technologies/management/ansible/aws
  - title: Ansible Automation Platform on Microsoft Azure
    url: https://www.redhat.com/en/technologies/management/ansible/azure
  - title: Ansible Automation Platform 2.6 subscription management
    url: https://docs.redhat.com/en/documentation/red_hat_ansible_automation_platform/2.6/html/configuring_automation_execution/assembly-controller-subscription-management
  - title: Ansible Automation Platform 2.6 access management and authentication
    url: https://docs.redhat.com/en/documentation/red_hat_ansible_automation_platform/2.6/html-single/access_management_and_authentication/index
  - title: Semaphore UI pricing
    url: https://semaphoreui.com/pricing
  - title: Semaphore UI vs Ansible Tower
    url: https://semaphoreui.com/vs/tower
  - title: Semaphore UI AWX migration
    url: https://semaphoreui.com/awx-migration
  - title: Semaphore UI source code and licence
    url: https://github.com/semaphoreui/semaphore
---

### Semaphore UI and Ansible Automation Platform pricing

As of December 2026, Red Hat shows no prices for Ansible Automation Platform. Its pricing page lists two subscriptions and says pricing varies with your size and choices, so you ask Red Hat or a partner for a quote:

- **Standard**: support from 9am to 5pm, maintenance and upgrades, and the platform's built-in resources.
- **Premium**: the same with 24x7 support.

A subscription sets how many managed nodes, the servers and devices you automate, you can manage. The managed services on AWS and Azure are billed through the cloud provider.

Semaphore UI has three editions, all self-hosted:

- **Community**: free and open source under the MIT licence, with community support.
- **Pro**: from $20 a month, or $199 a year, for the starting size of 50 managed nodes and one user. It adds single sign-on, LDAP, two-factor sign-in, project runners, Terraform state storage, HashiCorp Vault and a business-hours support SLA.
- **Enterprise**: priced by quote, adding high availability, custom roles and Kubernetes execution.

Cloudgate installs the Community edition, so your cost is the server.

### Hosting: one small app or a full platform

Semaphore UI runs as one app with a database, so it fits on a small server next to other tools. Your playbooks, keys and logs stay on that server.

Ansible Automation Platform 2.6 installs on Red Hat Enterprise Linux 9 or 10 with its containerized installer, or on OpenShift with its operator, and you look after the platform yourself. Red Hat also runs it as a managed service inside your AWS or Azure account, where Red Hat handles the control plane and you deploy the execution nodes.

### The everyday job: running and scheduling playbooks

Both tools do the job Ansible Tower was known for. In Semaphore UI you save a playbook with its servers, keys and variables as a task template, then run it with one click, put it on a cron schedule or chain it into a workflow. Every run keeps its full log, and a failed run can send a message to Email, Slack, Microsoft Teams, Telegram and other chat apps. Projects have their own team with built-in roles.

The automation controller in Ansible Automation Platform does the same with job templates, inventories, credentials, schedules and workflows, and adds approval steps, nested workflows and finer permissions on inventories and credentials.

### What Ansible Automation Platform has that Semaphore UI lacks

- **Event-Driven Ansible.** Rulebooks start automation when a monitoring tool or other source reports an event. Semaphore UI starts jobs from the browser, a schedule, its API or a webhook.
- **Automation hub.** Red Hat's certified and validated content collections, and a private hub for your own.
- **Automation mesh.** Execution nodes spread across networks and sites.
- **More.** A self-service portal, automation analytics and AI coding and chat assistants.
- **Vendor support.** Red Hat support on every subscription, 24x7 on Premium.

### What Semaphore UI does that Ansible Automation Platform does not

Semaphore UI runs Terraform, OpenTofu and Terragrunt code, and Bash, PowerShell and Python scripts, as templates of their own, with no playbook wrapped around them. It is free under the MIT licence, with no subscription or node count in the Community edition. The trade-offs: single sign-on, LDAP and two-factor sign-in need its Pro edition, there is no SAML in any edition, and isolated project runners are also a Pro feature. Your servers must be reachable over SSH from wherever Semaphore UI runs.
