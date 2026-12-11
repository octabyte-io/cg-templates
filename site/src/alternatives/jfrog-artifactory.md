---
apps:
  harness:
    fit: "Hosts private registries for Docker images, Helm charts and npm, Maven, Python, NuGet, RPM, Gradle and SBT packages, and upstream proxies that keep copies of packages pulled from Docker Hub, npm or PyPI, next to Git repositories and code review in one app. It has far fewer formats than Artifactory, no replication between sites and no vulnerability scanning like JFrog Xray, and some formats, such as Go and Cargo, are still in beta."
    import: no
moving: |
  There is no import from Artifactory, so you set up each registry afresh. Sign up first to become the admin, create a project, and add a registry for each package type you use, such as Docker, npm or Maven, plus an upstream proxy for each public source your builds pull from. Each registry's Set Up Client button shows the login and settings for docker, npm, mvn or pip. Publish your current releases into the new registries from your build pipeline or by hand, point your build tools and servers at the new addresses, and keep Artifactory read-only until nothing pulls from it. Older package versions you still need are pulled from Artifactory and pushed again.
faq:
  - q: "Which package types can Harness Open Source host?"
    a: "Docker images, Helm charts, generic files and Maven, Python, npm, NuGet, RPM, Gradle and SBT packages, with Go, Cargo and Hugging Face in beta. Artifactory supports many more formats."
  - q: "Can Harness Open Source cache Docker Hub, npm and PyPI like an Artifactory remote repository?"
    a: "Yes. An upstream proxy keeps copies of the packages your builds pull from Docker Hub, npm or PyPI, so builds keep working when those sites are slow or down."
  - q: "Does Harness Open Source scan packages for vulnerabilities like JFrog Xray?"
    a: "No. It has no package vulnerability scanning, so use a separate scanner in your build pipeline if you need one. It does block Git pushes that contain passwords or keys."
  - q: "Is Harness Open Source free compared with Artifactory?"
    a: "Yes. Harness Open Source is free under the Apache-2.0 licence, with no paid tier inside the app and no per-user price; you pay only for your server. Harness Inc. sells a separate commercial platform that this page does not cover."
---

JFrog Artifactory is a commercial repository manager: one place to store and serve the packages and container images your teams build and download, across dozens of package formats, with remote repositories that cache public sources, replication between sites and, through JFrog Xray, security scanning. It is sold as a cloud service or for your own servers.

Small teams look for an Artifactory alternative when they need a private Docker registry and a few package types and don't want to pay for a full platform. Harness Open Source hosts Docker, Helm, npm, Maven, Python, NuGet and RPM registries with upstream proxies on your own server, next to Git hosting and code review, with no licence fee and open-source code under the Apache-2.0 licence. It covers far fewer formats than Artifactory and has no replication or vulnerability scanning, so large organisations with many formats and sites will miss those.
