---
title: "GoCron: self-hosted cron job scheduler with logs"
tagline: Run scheduled scripts and backups, and see every run's log.
category: automation
ease: some-setup
easeNote: You add your own jobs by editing GoCron's settings file, which starts with a few commented examples.
license: MIT
goodFor: People who run scheduled backups and scripts and want to see every run's log
features:
  - title: Schedule any task
    text: Run commands on a schedule, such as every night at 3:00 or every Sunday, written in the usual cron format.
  - title: See if it worked
    text: Each job shows its latest runs as green or red marks, with how long each one took.
  - title: Read the log live
    text: Open a job to follow its output as it runs, and look back at earlier runs.
  - title: Run it now
    text: Start any job by hand with one click, or keep a job manual-only with no schedule.
  - title: Retry and time out
    text: Retry a failed command a few times and stop one that runs too long.
  - title: Get alerted
    text: Ping a monitoring service when a job starts, finishes or fails, so you hear about problems.
  - title: Back up with the usual tools
    text: Have restic, Borg, rclone, rsync and other backup tools installed for your jobs when GoCron starts.
faq:
  - q: Is GoCron free?
    a: Yes, GoCron is free and open source under the MIT licence, with no paid edition. You pay only for the server it runs on.
  - q: What is GoCron used for?
    a: GoCron runs commands on a schedule and shows how each run went. People mostly use it for nightly backups with tools such as restic, Borg or rclone, and for small maintenance scripts, where it replaces plain cron with a page of results and logs.
  - q: How do I sign in to GoCron the first time?
    a: Your browser asks for a username and password when you open GoCron; use admin and the password Cloudgate shows on the app's Sign in card. GoCron has no login of its own, so Cloudgate adds this sign-in in front of it.
  - q: How do I add a job to GoCron?
    a: You add jobs to GoCron's settings file, config.yaml, with a name, a schedule and the commands to run. GoCron writes the file with commented examples on its first start and picks up every change you save without a restart; the web page runs and shows jobs but does not edit them.
  - q: Can GoCron alert me when a job fails?
    a: Yes. GoCron can call a web address when a job starts, finishes or fails, which works with uptime and heartbeat monitors such as Gatus. It can also send notifications from a job itself with the Apprise tool.
  - q: How do I back up self-hosted GoCron?
    a: "Back up GoCron's one data volume (gocron-config), which holds your jobs file and the run history, and keep a copy of the ADMIN_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies the volume to S3-compatible storage on a schedule ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack))."
  - q: What server size do I need for GoCron?
    a: The smallest one Cloudgate offers is enough for GoCron itself, which is one small program with a small database. Give it more room if your jobs do heavy work, such as large backups.
screenshots:
  - src: screenshots/jobs.webp
    alt: "GoCron's job list in light mode with two jobs: Short, scheduled for 0 5 * * 0, with three green successful runs of 5 seconds, and Long, with one green run of 1 minute 30 seconds and one still running"
    caption: "Every job with its schedule and its latest runs."
    credit: { text: "GoCron · MIT", url: "https://github.com/flohoss/gocron/blob/main/assets/jobs-light.webp" }
  - src: screenshots/job-run-log.webp
    alt: "A GoCron job page with a terminal-style window showing a run's log, with timestamped lines for each command and a final line saying the job finished in 5 seconds"
    caption: "Open a job to read its log, live or from an earlier run."
    credit: { text: "GoCron · MIT", url: "https://github.com/flohoss/gocron/blob/main/assets/job-light.webp" }
---

GoCron is a free, open-source, self-hosted task scheduler with a web page: it runs your scripts and backups on a schedule and shows whether each run worked, with its full log. It replaces plain cron, where a failed job is easy to miss, with a list of jobs and green or red marks for every run.

You describe each job in one settings file: its name, when it runs and the commands it runs. GoCron starts it on time, retries it if you ask, and keeps a week of history by default. A small office, for example, can copy its files to cloud storage with restic every night and check each morning that the last run is green, or start an extra backup by hand before a big change.

GoCron runs one job at a time and skips a run that would overlap the one in progress. It can ping an uptime monitor when a job fails, and it can install backup tools such as restic, Borg and rclone for you.

Cloudgate installs GoCron on a server Cloudgate provides or one you connect, gives it a secure web address and puts it behind a sign-in, because GoCron has no login of its own.
