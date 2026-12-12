---
app: cerbos
vs: permit-io
vsUrl: https://www.permit.io
title: "Cerbos vs Permit.io: price, hosting, policies"
description: "Cerbos vs Permit.io: Cerbos is free, open source and runs on your server; Permit.io is a hosted service, free up to 1,000 users. Compare price and features."
lede: "Cerbos or Permit.io comes down to where your permission rules live: Cerbos is a free, open-source service you run yourself, with rules kept as YAML files, while Permit.io is a hosted service with a visual policy editor, free up to 1,000 monthly active users. Cerbos suits developers who want rules in Git and no user limit. Permit.io suits teams that want non-developers to edit permissions in a dashboard and a managed control plane."
checked: 2026-12
glance:
  - label: Price
    app: "Free with no limit on users or decisions; you pay only for the server"
    vs: "Community plan free up to 1,000 monthly active users and 20 tenants; Enterprise by quote"
  - label: Hosting
    app: "Entirely on your own server; no account or cloud service needed"
    vs: "Hosted control plane; its decision point can run in your network; on-prem on Enterprise"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary control plane; the decision point, SDKs and OPAL are Apache-2.0"
  - label: Writing rules
    app: "YAML policy files a developer edits, tests and keeps in Git"
    vs: "Visual policy editor, plus API, SDKs, Terraform and Git sync"
  - label: Access models
    app: "Roles with attribute conditions (RBAC and ABAC)"
    vs: "RBAC, ABAC and relationship-based access (ReBAC)"
  - label: Screens for end users
    app: "None; Cerbos has only an API explorer page"
    vs: "Permit Elements: embeddable screens for access requests and team management"
  - label: Client libraries
    app: "Go, Java, JavaScript, .NET, PHP, Python, Ruby and Rust"
    vs: "Node.js, Python, Java, .NET, Go, Ruby and PHP, plus a CLI"
  - label: Import from the other
    app: "None; Permit.io policies are rewritten as Cerbos YAML"
    vs: "Not needed"
chooseApp:
  - "You want no user limit: Cerbos has no monthly active user cap, so growth costs nothing but server time."
  - "You want every rule and every decision on your own server, with no account at an outside service."
  - "Your developers prefer permissions as plain text files they review, test and version in Git like the rest of the code."
  - "You need an open-source licence (Apache-2.0) for the whole service, not only the decision point."
chooseVs:
  - "People who don't write code, such as product or support staff, need to change permissions in a visual editor."
  - "You want ready-made screens inside your app, through Permit Elements, for users to request access or manage their own team."
  - "Your app needs relationship-based rules (ReBAC), such as access passed down from folders to files, which Permit.io supports on every plan."
  - "You would rather have a managed control plane, with Enterprise options for a 99.99% uptime SLA, compliance reports and a dedicated success manager."
moving: "Nothing imports Permit.io policies into Cerbos, so a developer writes your roles, resources, actions and conditions again as Cerbos YAML policies; the template ships two sample policies to copy from. Next, swap the Permit.io SDK calls in your app for a Cerbos SDK pointed at your Cerbos address, passing the user's id, roles and attributes with each check, because Cerbos keeps no user list of its own. Run Cerbos's policy tests against the cases you rely on, and keep Permit.io running until every check goes to Cerbos. Permit Elements screens and relationship data do not carry over."
faq:
  - q: Is Cerbos better than Permit.io?
    a: "Cerbos is better than Permit.io for developers who want a free, open-source authorization service that runs entirely on their own server, with rules as YAML files and no user limit. Permit.io is better for teams that want a visual policy editor, ready-made access screens and a managed control plane."
  - q: Is Cerbos free?
    a: "Yes. Cerbos is free and open source under the Apache 2.0 licence, with no limit on users or decisions, while Permit.io's free Community plan stops at 1,000 monthly active users. To run Cerbos you need Cloudgate and a server, which hosted Cloudgate can provide. Cerbos Hub, the company's separate hosted service, has paid plans above its free Proof of Concept plan."
  - q: How much does Permit.io cost compared with Cerbos?
    a: "As of December 2026, Permit.io's Community plan is free up to 1,000 monthly active users, 20 tenants and 25 roles, and its Enterprise plan is priced by quote; the pricing page lists no other prices. Self-hosted Cerbos has no licence fee at any size; you pay only for the server it runs on."
  - q: Can I import my Permit.io policies into Cerbos?
    a: "No. Cerbos has no Permit.io importer, so roles, resources and conditions from Permit.io are rewritten as Cerbos YAML policies, and Cerbos's test command checks the new rules before you switch."
  - q: Does Cerbos have a policy editor like Permit.io?
    a: "Not in the free, self-hosted Cerbos. Cerbos rules are YAML files a developer edits, and Cerbos reloads them when they change. Permit.io has a visual policy editor on every plan, and Cerbos's own hosted playgrounds are part of the paid Cerbos Hub."
  - q: Do Cerbos and Permit.io sign users in?
    a: "No. Neither Cerbos nor Permit.io is a login service. Both decide what a signed-in user may do; your app keeps its own sign-in and passes the user's details along with each permission check."
sources:
  - title: Permit.io pricing
    url: https://www.permit.io/pricing
  - title: Permit.io documentation
    url: https://docs.permit.io/
  - title: Permit.io PDP on GitHub
    url: https://github.com/permitio/PDP
  - title: OPAL on GitHub
    url: https://github.com/permitio/opal
  - title: Cerbos pricing
    url: https://www.cerbos.dev/pricing
  - title: Cerbos documentation
    url: https://docs.cerbos.dev/cerbos/latest/
  - title: Cerbos README at v0.58.0
    url: https://github.com/cerbos/cerbos/blob/v0.58.0/README.md
---

### Cerbos and Permit.io pricing

As of December 2026, Permit.io's pricing page shows two plans:

- **Community**: free, for up to 1,000 monthly active users, 20 tenants, 25 roles, 50 resource types, 2,000 role assignments and 3 environments, with unlimited authorization queries and developers, 14 days of audit logs and best-effort support.
- **Enterprise**: priced by Permit.io's sales team. It removes the user, tenant and environment limits and adds on-premises and multi-cloud deployment, compliance help (SOC 2 Type II report, HIPAA BAA) and a 99.99% uptime SLA.

The page mentions a Pro tier but shows no price for it.

Cerbos itself has no licence fee and no user limit; your only cost is the server, and the smallest one is enough. The company also sells Cerbos Hub, a hosted service for shared playgrounds and rolling policies out to many servers, billed per monthly active principal from $25 a month on its Development plan. Hub is not part of this install.

### Hosting: your own server or a managed control plane

Self-hosted Cerbos needs no account anywhere. It reads policy files from disk and makes every decision on your server, and the decision API needs no outside service.

Permit.io splits the work. Its control plane, where you edit policies, users and roles, is a hosted service. Its decision point can run as a container next to your app, but it connects to your Permit.io account with an API key and syncs policies through OPAL. Running everything in your own environment is an Enterprise option.

### Writing rules: YAML files or a visual editor

Cerbos rules are YAML files: resource policies, derived roles, principal policies and role policies, with conditions on the user or the record. A developer writes them, runs Cerbos's tests, and keeps them in Git. There is no editor screen.

Permit.io lets you model rules in a visual editor, or through its API, SDKs and Terraform provider, and can sync policies to your own Git repository. It runs them on OPA or Cedar, and it supports relationship-based access (ReBAC) alongside roles and attributes.

### What Permit.io has that Cerbos lacks

- **A visual policy editor** that people who don't write code can use.
- **Permit Elements**, embeddable screens where users request access and admins manage their teams.
- **A user and role directory** in its dashboard; Cerbos keeps no users and relies on your app to send them.
- **Relationship-based access** as a built-in model.

### What Cerbos offers instead

- **One open-source service** under Apache-2.0, with no user cap and no outside dependency.
- **Two questions**: allow or deny for each action, and which records a user may see, turned into database filters by adapters for Prisma and SQLAlchemy.
- **Client libraries** for Go, Java, JavaScript, .NET, PHP, Python, Ruby and Rust, including Rust, which Permit.io's docs do not list.
