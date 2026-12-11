---
apps:
  bencher:
    fit: "Does CodSpeed's main job on your own server: the bencher tool runs your existing benchmarks in CI, stores every result, graphs each one over time by branch and machine, and raises an alert when a result crosses a statistical threshold, failing the build or posting a results table on the GitHub pull request. It reads the output of Criterion, Google Benchmark, pytest-benchmark, go test -bench, JMH, Vitest and many other tools. It has no CPU simulation mode, so results depend on how steady your CI machine is, and on the free licence every project is public; private projects, single sign-on and sign-in with GitHub or Google need a paid Bencher Plus licence."
    import: no
moving: |
  There is no import from CodSpeed, so your history starts again on the day you switch; keep CodSpeed running alongside for a few weeks if you want to compare. Sign up on your Bencher server with the code from the app's logs, since the first account becomes the admin, then create a project and an API key. In CI, replace the CodSpeed step with a bencher run step that runs the same benchmark command and points at your server's address, with the CLI version pinned to your server's version, and add a threshold, such as a t-test, for each measure you care about. Turn on failing the build on an alert, and the pull request comment for GitHub Actions, once a few runs have built up a history.
faq:
  - q: "Is Bencher open source?"
    a: "Partly. Its core is open source under MIT or Apache-2.0, but code under its plus folders uses the Bencher Plus licence, which needs a paid subscription in production. Self-hosted Bencher without a licence matches Bencher Cloud's free plan, with public projects only."
  - q: "Does Bencher simulate the CPU like CodSpeed?"
    a: "No. Bencher records what your benchmarks report, so shared CI runners can make results noisy. Run benchmarks on a dedicated machine where you can, and use statistical thresholds such as a t-test or z-score so normal variation does not raise alerts."
  - q: "Can Bencher comment on pull requests?"
    a: "Yes, on GitHub. In GitHub Actions the bencher tool posts a table of results on the pull request and can fail the job when a benchmark crosses its threshold. It also has a guide for GitLab CI/CD and works in any CI that can run a command."
cost: "Partly. Self-hosted Bencher costs nothing for public projects and can be used in production without a licence, matching Bencher Cloud's free plan. Private projects, single sign-on and sign-in with GitHub or Google need a paid Bencher Plus licence, which Bencher prices on request. CodSpeed's free Hobby plan covers up to 5 active contributors, including private repositories. To run Bencher you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
developer: "Yes, once. Cloudgate installs Bencher and gives it a secure web address, but a developer adds a bencher run step to your CI, creates an API key and sets thresholds before results arrive. After that, alerts and pull request comments come in on their own."
---

CodSpeed is a hosted service for performance testing in CI. You run your benchmarks for Rust, C++, Go, Python, Node.js or Java through its GitHub Action or command-line tool, and each pull request gets a performance report with a comment, status checks and trend charts, using a simulation mode that makes results steadier on shared runners.

Teams look for an alternative because of price and where their data lives. When we checked CodSpeed's pricing page in December 2026, the free Hobby plan covered up to 5 active contributors with 3 months of history, Team cost $500 a month for up to 20 contributors, and running it on your own servers needed the custom-priced Enterprise plan. A self-hosted Bencher keeps every benchmark result on your own server with no plan priced by contributors, as long as your benchmarks can be public or you buy a Bencher Plus licence for private projects.
