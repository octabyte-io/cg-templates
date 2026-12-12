---
app: bencher
vs: codspeed
vsUrl: https://codspeed.io
title: "Bencher vs CodSpeed: price, hosting, noise"
description: "Bencher vs CodSpeed: self-hosted, open core Bencher keeps benchmark history on your server; CodSpeed is a hosted service. Compare price, licence and measuring."
lede: "Bencher or CodSpeed mostly comes down to where your benchmark results live and how they are measured: self-hosted Bencher stores every result on your own server and judges each one against its history, while CodSpeed is a hosted service that can measure in a CPU simulation to cut noise on shared CI runners. Bencher suits teams with public projects or a Bencher Plus licence who want their data at home. CodSpeed suits teams who want steady numbers without running anything."
checked: 2026-12
glance:
  - label: Price
    app: "Free self-hosted for public projects; private projects need a paid Bencher Plus licence"
    vs: "Hobby free for up to 5 active contributors; Team $500 a month; Enterprise custom"
  - label: Hosting
    app: "Your own server; Bencher also sells Bencher Cloud"
    vs: "CodSpeed's cloud; on-premise only on the custom-priced Enterprise plan"
  - label: Source code
    app: "Open core: core under MIT or Apache-2.0, Plus features under a paid licence"
    vs: "Hosted service; its language integrations and GitHub Action are open source"
  - label: How results are measured
    app: "Records what your benchmarks report on your own CI machines; no CPU simulation"
    vs: "CPU simulation, walltime on CodSpeed's bare-metal runners, and a memory instrument"
  - label: Benchmark tools
    app: "Reads Criterion, Google Benchmark, BenchmarkDotNet, JMH, pytest-benchmark, go test -bench, Vitest, k6 and more"
    vs: "Its own integrations for Python, Rust, C++, Node.js, Go, Java, Kotlin and Scala"
  - label: Pull requests
    app: "Fails the CI job on an alert and posts a results table on GitHub pull requests"
    vs: "Performance report comment and status checks on each pull request"
  - label: History
    app: "Unlimited, kept on your server"
    vs: "3 months on Hobby; unlimited on Team and Enterprise"
  - label: Private projects and SSO
    app: "Both need a paid Bencher Plus licence"
    vs: "Private repositories on every plan; SSO and SAML on Enterprise"
chooseApp:
  - "You want every benchmark result on a server you control, with no plan priced by contributors."
  - "Your projects are public, so the free self-hosted licence covers you."
  - "You already have benchmarks in Criterion, JMH, pytest-benchmark, Hyperfine or another common tool, and want to keep them as they are."
  - "You also want to track build time and binary size, with alerts like any benchmark."
chooseVs:
  - "You run benchmarks on noisy shared CI runners: CodSpeed's CPU simulation gives steadier numbers, and Bencher has no simulation mode."
  - "You want bare-metal walltime runners or a memory instrument without buying and running machines yourself."
  - "You want a managed service with nothing to install, update or back up."
  - "Your projects are private and you don't want to buy a Bencher Plus licence; CodSpeed's free Hobby plan allows private repositories for up to 5 active contributors."
moving: "There is no import from CodSpeed, so your Bencher history starts on the day you switch; keep CodSpeed running alongside for a few weeks if you want to compare. Sign up on your Bencher server with the code from the app's logs, since the first account becomes the admin, then create a project and an API key. In CI, replace the CodSpeed step with a bencher run step that runs the same benchmark command against your server, with the CLI pinned to your server's version. CodSpeed's own integrations, such as pytest-codspeed, give way to the standard tool Bencher reads, such as pytest-benchmark. Add a threshold, such as a t-test, for each measure, and turn on failing the build and the pull request comment once a few runs have built up a history."
faq:
  - q: Is Bencher better than CodSpeed?
    a: "Bencher is better if you want your benchmark history on your own server with no plan priced by contributors, and your projects are public or you buy a Bencher Plus licence. CodSpeed is better if you need steady numbers on shared CI runners, since its CPU simulation cuts noise and Bencher has no simulation mode."
  - q: Is Bencher free?
    a: "Yes, for public projects. Bencher is open core: its core is open source under MIT or Apache-2.0, and self-hosted Bencher without a licence can be used in production with public projects only. Private projects and single sign-on need a paid Bencher Plus licence, while CodSpeed's free Hobby plan allows private repositories for up to 5 active contributors. To run Bencher you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does CodSpeed cost?
    a: "As of December 2026, CodSpeed's Hobby plan is free for up to 5 active contributors with 3 months of history, Team is $500 a month or $450 a month billed yearly for up to 20 contributors, and Enterprise, the only plan with on-premise deployment, is priced by CodSpeed's team. Bencher's self-hosted core costs nothing for public projects."
  - q: Can I import my CodSpeed data into Bencher?
    a: "No. Bencher has no importer for CodSpeed, so your Bencher history starts when you switch. You can keep CodSpeed running alongside Bencher for a few weeks to compare the two before you turn CodSpeed off."
  - q: Does Bencher simulate the CPU like CodSpeed?
    a: "No. Bencher records what your benchmarks report on your own machines, so noisy shared CI runners give noisy numbers. CodSpeed's CPU simulation runs each benchmark once and counts instructions and memory access instead. With Bencher, use a dedicated machine where you can and statistical thresholds such as a t-test."
sources:
  - title: CodSpeed pricing
    url: https://codspeed.io/pricing
  - title: CodSpeed instruments
    url: https://codspeed.io/docs/instruments
  - title: CodSpeed documentation
    url: https://codspeed.io/docs
  - title: Bencher pricing
    url: https://bencher.dev/pricing/
  - title: Bencher Self-Hosted
    url: https://bencher.dev/docs/explanation/bencher-self-hosted/
  - title: Bencher thresholds
    url: https://bencher.dev/docs/explanation/thresholds/
  - title: CodSpeed on GitHub
    url: https://github.com/CodSpeedHQ
  - title: Bencher licence
    url: https://github.com/bencherdev/bencher/blob/main/LICENSE.md
---

### Bencher and CodSpeed pricing

As of December 2026, CodSpeed has three plans:

- **Hobby**: free, for up to 5 active contributors, with 3 months of history, private repositories and $50 of usage credits a month.
- **Team**: $500 a month, or $450 a month billed yearly, for up to 20 active contributors, with unlimited history and $250 of usage credits a month.
- **Enterprise**: custom pricing, with unlimited contributors, SSO and SAML, audit logs and on-premise deployment.

CodSpeed's bare-metal Macro Runners are billed by the minute from those credits, from $0.032 a minute. Non-commercial projects under an OSI-approved licence can apply to its open source program for free credits.

Self-hosted Bencher costs nothing for public projects; your cost is the server. Private projects, single sign-on and sign-in with GitHub or Google need Bencher Plus, which Bencher bills yearly for a licensed quantity and prices on request. Bencher Cloud, its hosted version, is free for public projects and $100 a month on its Pro plan.

### Open core and where your data lives

Bencher is open core. Its core is open source under MIT or Apache-2.0, and code in its plus folders is under the Bencher Plus licence, which needs a paid subscription in production. Self-hosted Bencher without a licence matches Bencher Cloud's free plan, so every project on it is public.

CodSpeed is a hosted service; its language integrations and GitHub Action are open source, but you use the service itself through CodSpeed's cloud. Your results live in CodSpeed's cloud unless you buy Enterprise, the only plan with on-premise deployment. With Bencher on your own server, your results and their full history stay with you, and you look after its updates and backups.

### Measuring: simulation or your own machines

This is the biggest technical difference. CodSpeed's CPU simulation instrument runs each benchmark once and models instructions, cache and memory access, so results don't depend on how busy a CI runner is. It also has a walltime instrument on CodSpeed's bare-metal runners and a memory instrument for heap allocations.

Bencher records the numbers your benchmarks produce on the machines you run them on. It handles noise with statistical thresholds (percentage, z-score, t-test, log normal, interquartile range and static limits) that raise an alert only when a result is out of line with its history. Steady, dedicated machines give the best results.

### Languages, tools and CI

Bencher reads the output of the benchmark tools you already use: Criterion and libtest for Rust, Google Benchmark and Catch2 for C++, BenchmarkDotNet, JMH, go test -bench, pytest-benchmark, Benchmark.js, Vitest, Hyperfine, HTTP load testers such as k6 and wrk, and your own JSON. It also tracks build time and file size. Its CLI runs on Linux, macOS and Windows, with a GitHub Action, a GitLab CI guide and any CI that can run a command.

CodSpeed works through its own integrations for Python, Rust, C++, Node.js, Go, Java, Kotlin and Scala, set up through GitHub Actions or GitLab CI.

### Pull request checks

Both tools act on pull requests. Bencher can fail a CI job when a benchmark crosses its threshold and, in GitHub Actions, post a results table on the pull request. CodSpeed posts a performance report on each pull request and can fail its checks when it finds a regression.
