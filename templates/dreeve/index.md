---
tagline: A self-hosted Strava alternative with deep stats on every workout.
category: home
alternativeTo: [strava]
ease: some-setup
easeNote: Sign in to the admin panel with the password Cloudgate made, fill in your athlete profile, then upload your FIT, GPX or TCX files.
license: AGPL-3.0-only
goodFor: Cyclists and runners who want deep stats on their own workouts without a Strava subscription
features:
  - title: Bring in files from any watch
    text: Upload FIT, TCX and GPX files from Garmin, Wahoo, COROS, Polar or any other device, and duplicates are skipped.
  - title: See your training at a glance
    text: A dashboard of recent activities, weekly stats, training load and an activity heatmap, laid out the way you like.
  - title: Look closely at each workout
    text: Every activity has its route on a map and charts of speed, heart rate and elevation, and a monthly calendar shows them all.
  - title: Track your Eddington number
    text: See your current Eddington number, the next one to aim for and how close you are, along with your best efforts and segments.
  - title: Know where you've been
    text: A heatmap draws every route you've done, and a milestones timeline and a yearly Rewind sum up your seasons.
  - title: Look after your gear
    text: Follow the distance on each bike and pair of shoes and keep track of maintenance.
  - title: Let rules tidy up for you
    text: Automation rules fill in gear, mark commutes and set sport types as new activities arrive.
switching:
  gain:
    - Deep personal stats such as Eddington, heatmaps and best efforts, with no subscription
    - Your whole training history on your own server
    - Files from any watch in one place, not only what reached Strava
    - Every feature is free, with no premium tier
  different:
    - No feed, kudos, followers or global segment leaderboards; it is a personal dashboard
    - One athlete per install, so each person needs their own Dreeve
    - Live Strava sync is not set up by this template and needs a Strava subscription; you import files instead
    - Dashboard pages can be opened by anyone with the address; only the admin panel needs a sign-in
faq:
  - q: Is Dreeve free?
    a: Yes, Dreeve is free and open source under the AGPL-3.0 licence, with no premium tier and no locked features. You pay only for your server.
  - q: Is Dreeve the same as Statistics for Strava?
    a: Yes, Dreeve is the new name of Statistics for Strava. It is the same project, now importing from files and other services as well as Strava.
  - q: Is Dreeve a good alternative to Strava?
    a: Yes, if you want deep statistics on your own training rather than a social network. Dreeve gives you Eddington numbers, heatmaps, best efforts, gear tracking and a yearly review on your own server, but it has no feed, kudos or global segment leaderboards.
  - q: Can I import my Strava history into Dreeve?
    a: Yes, request your bulk export from Strava, unzip it, decompress the activity files and upload them to Dreeve; this needs no Strava subscription. Live sync with Strava's API needs a paid Strava subscription since June 2026 and is not set up by this template.
  - q: How do I sign in to Dreeve the first time?
    a: "Go to /admin/login on your Dreeve address and sign in as admin with the password Cloudgate generated, which is the ADMIN_PASSWORD value on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file). Dreeve then asks for your athlete settings (first name, last name and birthday) before the dashboard works."
  - q: Who can see my Dreeve dashboard?
    a: Anyone who has its web address. Dreeve's dashboard and activity pages open without a login once it is set up; only the admin panel, where you upload files and change settings, needs a sign-in.
  - q: How do I back up self-hosted Dreeve?
    a: "Back up Dreeve's database volume (dreeve-database), which holds your activities and settings, its files volume (dreeve-files), its import folder (dreeve-watch) and its own backups folder (dreeve-backups), and keep a copy of the APP_SECRET and ADMIN_PASSWORD variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The Dreeve dashboard for sample athlete Alex Sample, with a table of the most recent rides and runs showing date, distance, elevation, moving time, speed and heart rate, a summary of total distance, active days and elevation, and a weekly chart for cycling and running; the sidebar lists Activities, Segments, Monthly stats, Eddington, Heatmap, Best efforts, Milestones and Rewind"
    caption: "The dashboard: recent activities, totals and weekly stats."
  - src: screenshots/activity.webp
    alt: "A Dreeve ride page with tiles for distance, moving time, average speed and elevation, the route drawn on a map, and a chart of speed over time"
    caption: "One ride: its key numbers, route and speed chart."
  - src: screenshots/activities.webp
    alt: "The Dreeve activities list with a search box, filters for sport type, date, country, device, distance, elevation and workout type, and a sortable table of rides and runs with totals"
    caption: "Every activity in one list you can search, filter and sort."
  - src: screenshots/eddington.webp
    alt: "The Dreeve Eddington page showing the current Eddington number, the next milestone and the longest day, a distance distribution chart, Eddington over time, and progress bars towards the next numbers"
    caption: "Your Eddington number and how far you are from the next one."
---

Dreeve, formerly Statistics for Strava, is a free, self-hosted Strava alternative: a personal dashboard that turns your rides, runs and other workouts into detailed statistics on your own server, without a Strava subscription. You bring in FIT, TCX or GPX files from your watch or bike computer, and Dreeve shows them as activity lists, maps, monthly stats and charts.

It goes deeper than most training apps. You get your Eddington number, a heatmap of every route, best efforts, segments, gear wear and maintenance, a milestones timeline and a yearly Rewind. A cyclist could, for example, upload a season of rides and see in one place how many kilometres are on each bike, which day was the longest and how close the next Eddington number is.

Dreeve is a personal dashboard, not a social network: there is no feed or kudos, and one install is for one athlete. The dashboard works in a phone's browser and can be added to the home screen.

Cloudgate installs Dreeve on a server Cloudgate provides or one you connect and gives it a secure web address. Sign in to the admin panel with the password Cloudgate generated, fill in your athlete settings, then upload your activity files.
