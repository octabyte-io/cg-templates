---
tagline: Self-hosted continuous benchmarking that catches slow code in review.
category: developer-tools
alternativeTo: [codspeed]
ease: some-setup
easeNote: You sign up with a code from the app's logs, create a project and an API key, then add one step to your CI.
license: MIT OR Apache-2.0 AND Bencher-Plus
goodFor: Software teams that want to catch slow code in pull requests, with benchmark history on their own server
features:
  - title: Keep every benchmark result
    text: Each run from your CI or a laptop is stored, so you can graph any benchmark over time by branch, machine and measure.
  - title: Catch slowdowns before they merge
    text: Thresholds with statistical tests, such as a t-test, a z-score or a percentage limit, raise an alert when a result is out of line with its history.
  - title: Fail the build or comment on the pull request
    text: The bencher tool can fail a CI job on an alert and post a results table on the GitHub pull request.
  - title: Use the benchmarks you already have
    text: Bencher reads the output of tools such as Criterion, Google Benchmark, BenchmarkDotNet, JMH, pytest-benchmark, go test -bench, Vitest, Hyperfine and k6, or your own JSON.
  - title: Track build time and file size too
    text: Record how long a build takes or how big a binary is, and get alerts on those like any benchmark.
  - title: See each run at a glance
    text: A run page lists every benchmark with its value, its change against history and its limit, with alerts on top.
switching:
  gain:
    - Your benchmark history stays on your own server, with no per-contributor plan
    - Works with GitHub Actions, GitLab CI and any CI that can run a command
    - The core is open source under MIT or Apache-2.0
  different:
    - Free self-hosted use covers public projects only; private projects and single sign-on need a paid Bencher Plus licence
    - Bencher records the results your own CI machines produce; it has no CPU-simulation measurement, so noisy shared runners give noisy numbers
    - There is no import of past results from CodSpeed
faq:
  - q: Is Bencher free?
    a: "Yes, for public projects. Bencher is open core: its core is open source under MIT or Apache-2.0, and its Bencher Plus code is under a paid licence. Self-hosted Bencher without a Plus licence can be used in development, testing and production and matches the Bencher Cloud Free plan, which covers public projects. Private projects, single sign-on and disaster recovery need a paid Bencher Plus licence."
  - q: Is Bencher a good alternative to CodSpeed?
    a: "Yes, if you want your benchmark history on your own server. Both track benchmark results from your CI and flag performance regressions on pull requests. CodSpeed is a hosted service with per-contributor plans, offers on-premise only on its Enterprise plan, and can measure in a CPU simulation to cut noise; self-hosted Bencher stores the results your own CI machines produce, so steady machines matter. There is no import from CodSpeed."
  - q: How do I sign in to Bencher the first time?
    a: "Bencher has no passwords: you sign up with your email address and type the 6-digit code it sends. Cloudgate's template sets up no email server, so Bencher writes that email, with the code, to the bencher-api service's logs, which you open in Cloudgate ([read a container's logs](https://cloudgate.octabyte.io/docs/guide/compose-stacks#read-a-containers-logs-and-open-a-shell)). The first account becomes the server admin, so sign up right after setup."
  - q: Which benchmark tools and CI services does Bencher work with?
    a: "Bencher reads results from Rust, C++, C#, Go, Java, JavaScript, Python, Ruby, Dart and Swift benchmark tools, from Hyperfine and HTTP load testers such as k6, wrk and oha, and from your own JSON. Its command-line tool runs on Linux, macOS and Windows, has a GitHub Action and a GitLab CI guide, and works in any CI that can run a command."
  - q: What server size do I need for Bencher?
    a: "A small server is enough. Bencher is two light services, its API server and its web console, with its database built in; at rest they use about 15 MB and 100 MB of memory."
  - q: How do I back up self-hosted Bencher?
    a: "Back up the bencher-data volume, which holds Bencher's database with your projects, results, thresholds and accounts, and keep a copy of the SECRET_KEY and RELAY_SECRET variables, which keep sign-ins and API keys valid. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule ([back up a whole Compose stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack))."
screenshots:
  - src: screenshots/benchmark-chart.webp
    alt: "The Bencher Explore chart for a project called Lumen Ordering App, filtered to branch main, testbed ci-runner and the checkout_total and menu_search benchmarks, showing latency in nanoseconds from Nov 14 to Dec 11: menu_search stays near 180 ns, while checkout_total stays near 96 ns and then jumps to about 132 ns on Dec 11, marked with a red alert dot and a 1 alert badge"
    caption: "Benchmark history over four weeks, with the run that got slower flagged."
  - src: screenshots/run-report.webp
    alt: "A Bencher run page for main on ci-runner with 1 alert, listing four benchmarks with a history sparkline, value, change and limit: checkout_total at 132.48 ns, 37.8% worse and over its 100.77 ns limit, highlighted in red, and menu_search, order_history_page and receipt_pdf within their limits"
    caption: "One run's results, each compared with its history and threshold."
  - src: screenshots/alerts.webp
    alt: "The Bencher Alerts page showing 2 active alerts, checkout_total 37.8% worse on Dec 11 and receipt_pdf 3.5% worse on Nov 18, each with a Dismiss link, plus filters for branch, testbed and measure"
    caption: "Open alerts, ready to check or dismiss."
---

Bencher is a self-hosted continuous benchmarking tool: it stores the results of your benchmarks from every CI run, graphs them over time and raises an alert when a change makes your code slower, as an alternative to hosted services such as CodSpeed. It catches performance regressions in the pull request, before they merge.

You keep your existing benchmarks. A `bencher` step in your CI runs them, sends the results to your Bencher and compares them with the history for that branch and machine. If a result crosses its threshold, Bencher can fail the job and post a table on the pull request. A small team building a bakery's ordering app, for example, could see that a change made checkout 38% slower and fix it before customers noticed.

Bencher works with benchmark tools for Rust, C++, C#, Go, Java, JavaScript, Python and Ruby, and with GitHub Actions and GitLab CI. It is open core: the core is open source under MIT or Apache-2.0, and free self-hosted use covers public projects; private projects and single sign-on need a paid Bencher Plus licence.

Cloudgate installs Bencher on a server Cloudgate provides or one you connect, and gives its web console and its API secure web addresses. Sign up with the code Bencher writes to its logs; the first account becomes the admin.
