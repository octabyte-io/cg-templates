---
apps:
  semaphore-ui:
    fit: "Covers the everyday job of the automation controller, formerly Ansible Tower: each playbook becomes a task template with its servers, keys and variables, which anyone on the team can run from the browser or on a cron schedule, with a live log of every run, workflows that branch on success or failure, and roles for each project. It also runs Terraform, OpenTofu and scripts. It has no automation hub, event-driven automation or automation mesh, and single sign-on, LDAP and remote runners are in its paid Pro edition."
    import: partly
moving: |
  Your playbooks move across unchanged, because Semaphore UI runs them from the same Git repository; inventories, credentials, schedules and workflows are set up again. Sign in as the admin you chose with the password Cloudgate shows and create a project, then add your SSH keys and passwords to the Key Store, the Git repository with your playbooks, and an inventory for each group of servers. Recreate each job template as a task template, add its schedule, and chain multi-step jobs into workflows. Semaphore UI's makers offer an AWX migration tool on request. Run a few jobs against test servers before you switch production over.
faq:
  - q: "Is Semaphore UI an Ansible Tower alternative?"
    a: "Yes. Ansible Tower is now the automation controller in Red Hat Ansible Automation Platform, and Semaphore UI does its main job: running, scheduling and sharing Ansible playbooks from a web page, with logs and access control, on a small server."
  - q: "Is Semaphore UI the same as AWX?"
    a: "No. AWX is the free upstream project behind Red Hat's controller and runs on Kubernetes. Semaphore UI is a separate, lighter open-source project that runs as one small app with a database, and it also runs Terraform and scripts."
  - q: "Does Semaphore UI have event-driven automation?"
    a: "No. Jobs start from the browser, on a schedule or through its API and webhooks, but there is nothing like Event-Driven Ansible's rulebooks reacting to events from monitoring tools."
---

Red Hat Ansible Automation Platform is Red Hat's commercial product for running Ansible at scale. Its automation controller, formerly Ansible Tower, runs and schedules playbooks with access control and logs, alongside an automation hub for certified content, Event-Driven Ansible and an automation mesh, all sold as a Red Hat subscription with support.

Teams look for an alternative when they only need the controller part and the subscription, or running AWX on Kubernetes, is more than a small team wants to take on. Semaphore UI runs, schedules and shares playbooks from the browser on a small server, with no fee per server, and runs Terraform and scripts from the same screens.
