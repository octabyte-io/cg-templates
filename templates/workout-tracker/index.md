---
tagline: A self-hosted workout tracker with maps, records and a heatmap.
category: home
alternativeTo: [strava, garmin-connect]
ease: easy
easeNote: Sign in as admin with the password admin, change that password straight away, then upload your first GPX or FIT file.
license: MIT
goodFor: Runners, cyclists, walkers and families who want a private training log with maps, records and a heatmap
features:
  - title: Upload workouts from your watch or phone
    text: Add GPX, TCX or FIT files, one or several at once, and Workout Tracker works out the sport from your speed if you don't pick one.
  - title: See every route on a map
    text: Each workout shows its track on a zoomable map coloured by elevation, with distance, pace, climbing, a split per kilometre or mile, and speed and elevation charts.
  - title: Log strength and gym workouts too
    text: Type in workouts without a file, such as weight lifting, push-ups, planking or swimming, from more than 30 workout types.
  - title: Follow your progress
    text: A dashboard with your totals, personal records per sport and a calendar, plus monthly charts of distance, time and speed.
  - title: See where you have been
    text: A heatmap of all your workouts shows the places you train most.
  - title: Race yourself on route segments
    text: Save a stretch you run or ride often, and Workout Tracker finds your workouts that cover it so you can compare your times.
  - title: Track your gear and your weight
    text: Keep a list of shoes, bikes and other equipment, and log daily weight and steps, which also help estimate calories burned.
  - title: Share a workout or keep it private
    text: Give one workout a public link you can delete later, or mark it private so only you and the admin see it.
switching:
  gain:
    - Free and open source, with no subscription and no locked features
    - Your routes, home area and training history stay on your own server
    - One server for your whole family or a few friends
    - Route segments and a heatmap of your own workouts, with no paid plan
  different:
    - No automatic sync from Strava, Garmin or your watch; you upload files or let an app such as FitoTrack send them
    - No leaderboards, kudos, comments or followers
    - No phone app or route planner; you use it in a web browser, which works on a phone
faq:
  - q: Is Workout Tracker free?
    a: Yes, Workout Tracker is free and open source under the MIT licence, with no paid edition and no locked features. You pay only for the server you run it on.
  - q: Is Workout Tracker a good alternative to Strava?
    a: Yes, Workout Tracker suits you if you want a private log of your runs, rides and walks with maps, records, statistics, a heatmap and route segments, without a subscription. It has no leaderboards, kudos, comments or phone app, and it does not sync with Strava, so it suits people who care more about keeping their own training history than about the social side.
  - q: Can I import my workouts from Strava or Garmin Connect?
    a: Partly. Workout Tracker has no direct link to Strava or Garmin Connect, but you can upload the GPX, TCX or FIT files you export from them, several at once. The project tests its imports with GPX files exported from Garmin Connect.
  - q: How do I sign in to Workout Tracker the first time?
    a: "Workout Tracker starts with one admin account: username admin, password admin. Sign in and change that password in your profile straight away, before you share the address with anyone. Other people can register on the sign-in page, but their accounts stay inactive until you activate them, and you can turn registration off."
  - q: How do I get workouts from my phone or watch into Workout Tracker?
    a: Export a GPX, TCX or FIT file from your watch or tracking app and upload it in Workout Tracker. The free Android app FitoTrack can also send each new workout to Workout Tracker automatically, using an API key you turn on in your profile.
  - q: Does Workout Tracker have a phone app?
    a: No, there is no Workout Tracker phone app. The website adapts to small screens and works in your phone's browser, and you record workouts with any app or watch that saves GPX, TCX or FIT files.
  - q: How do I back up self-hosted Workout Tracker?
    a: "Back up Workout Tracker's one data volume (workout-tracker-data), which holds its database with every account, workout, route, measurement and piece of equipment. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The Workout Tracker dashboard in dark mode, with totals of 18 runs, 149.05 km, 1028.12 m of climbing and 14 hours, tables of personal records for running and walking with their dates, a January 2026 calendar, buttons for other users and the start of the recent activity list"
    caption: "The dashboard: your totals, records per sport, a calendar and recent workouts."
    credit: { text: "Workout Tracker · MIT", url: "https://github.com/jovandeginste/workout-tracker/tree/v2.12.1/docs" }
  - src: screenshots/workout.webp
    alt: "A 12.47 km walk in Workout Tracker, with the route drawn on an OpenStreetMap map in colours by elevation, a table with duration 4h 9m, average speed, minimum and maximum elevation, 445.51 m of climbing and an estimate of 726.78 kcal burned, and a chart of speed and elevation over time"
    caption: "One workout: the route on a map, its numbers and a speed and elevation chart."
    credit: { text: "Workout Tracker · MIT", url: "https://github.com/jovandeginste/workout-tracker/tree/v2.12.1/docs" }
  - src: screenshots/statistics.webp
    alt: "Workout Tracker statistics for the past year by month, six bar charts of workouts, duration, distance, average speed, average speed without pauses and maximum speed, split into running and walking"
    caption: "Monthly charts of your workouts, time, distance and speed, split by sport."
    credit: { text: "Workout Tracker · MIT", url: "https://github.com/jovandeginste/workout-tracker/tree/v2.12.1/docs" }
  - src: screenshots/heatmap.webp
    alt: "The Workout Tracker heatmap, a dark map of France, Belgium, Switzerland and Germany with clusters of workouts, the largest near Brussels, and sliders for radius and blur"
    caption: "The heatmap: every place you have trained on one map."
    credit: { text: "Workout Tracker · MIT", url: "https://github.com/jovandeginste/workout-tracker/tree/v2.12.1/docs" }
---

Workout Tracker is a free, open-source, self-hosted workout tracker: an alternative to Strava and Garmin Connect that keeps your routes and training history on your own server. You upload the GPX, TCX or FIT files your watch or phone records, and it shows each run, ride or walk on a map with distance, pace, climbing and charts, then adds it to your records, calendar and monthly statistics.

It goes beyond outdoor routes. You can type in gym sessions such as weight lifting or push-ups, log your daily weight and steps, keep a list of your shoes and bikes, and see a heatmap of everywhere you have trained. Route segments let you save a stretch you cover often and compare every workout that runs along it. A family of runners, for example, could each have an account, upload their weekend runs, and follow their own times on the loop around the park, without paying for a subscription or giving their home streets to an app company.

One Workout Tracker serves several people; the admin activates each new account. It works in any browser, including on a phone, in many languages, and the FitoTrack app can send workouts to it automatically. Cloudgate installs Workout Tracker on a server Cloudgate provides or one you connect and gives it a secure web address.
