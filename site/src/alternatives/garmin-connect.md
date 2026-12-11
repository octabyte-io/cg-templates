---
apps:
  endurain:
    fit: "The only one of these that keeps working with Garmin Connect: once you link your Garmin account it brings in new activities, gear and body measurements on its own, and it reads .fit, .gpx and .tcx files from any watch. Each activity gets a map with distance, pace, power, elevation and calories, alongside gear wear, weight, steps, sleep and goals. It has none of Garmin's training-readiness or coaching features, and its phone apps are in beta."
    import: partly
  fittrackee:
    fit: "A private log for runs, rides, hikes and more, across 27 sports: upload the GPX or FIT files from your Garmin and see each workout on a map with pace, elevation and heart-rate charts, plus calendars, statistics and records, and friends or a club can follow, like and comment. It does not sync from Garmin Connect on its own; the community tool garmin-to-fittrackee can copy workouts across for you."
    import: partly
  workout-tracker:
    fit: "A light, single-app training log, tested with GPX files exported from Garmin Connect and able to read FIT and TCX files: each workout on a map coloured by elevation, records per sport, a calendar, monthly charts, a heatmap of everywhere you have trained, route segments to compare your times, gear, and daily weight and steps. It has no automatic Garmin sync and no phone app, and its own notes say FIT import can get elevation wrong, so GPX works best."
    import: partly
moving: |
  First get your history out of Garmin. Single activities download from Garmin Connect's website as their original file, and the Export Your Data option in your Garmin account's data management settings sends a link to an archive of all your activities as FIT, GPX or TCX files, which usually arrives within two days but can take longer.

  In Endurain, sign in with the default account and change its password, then link Garmin Connect in its settings so new activities, gear and body measurements keep arriving from your watch. Upload your older .fit files from the archive to fill in your history, and set who can see each activity, since Endurain keeps them private unless you share them.

  FitTrackee takes the same files: upload them several at a time in a zip file, or let the community tool garmin-to-fittrackee copy your workouts across. After that, upload each new workout from your watch or a phone app, and invite friends or club members, whose accounts you activate in Admin.

  In Workout Tracker, sign in as admin with the password admin and change it straight away, then upload your GPX, TCX or FIT files, several at once. It has no Garmin sync, so add new workouts by uploading their files, or send them automatically from a phone app such as FitoTrack through its API.
faq:
  - q: "Can I keep using my Garmin watch?"
    a: "Yes. Your watch keeps recording as before. Endurain pulls new activities from your Garmin Connect account on its own, while FitTrackee and Workout Tracker take the FIT or GPX files you download from Garmin Connect or copy off the watch."
  - q: "Should I choose Endurain, FitTrackee or Workout Tracker?"
    a: "Choose Endurain if you want new Garmin activities, gear and body measurements to arrive on their own. Choose FitTrackee if friends or a club should follow, like and comment on each other's workouts. Choose Workout Tracker for the lightest app, with a heatmap of where you train, route segments and gym workouts typed in by hand, if you don't mind uploading files."
  - q: "Do I need a Garmin Connect+ subscription?"
    a: "No. Endurain's Garmin sync uses your ordinary Garmin Connect account, and the files FitTrackee and Workout Tracker read come from any Garmin account or straight from the watch. Connect+ features such as Garmin's AI insights have no equivalent in these apps."
  - q: "Do these apps show Garmin's training readiness, sleep score or Body Battery?"
    a: "No. They keep your activities, maps, records and statistics. Endurain also stores sleep, weight and steps, but none of them work out Garmin's own scores such as training readiness or Body Battery, which stay in the Garmin Connect app."
---

Garmin Connect is the free app and website that goes with Garmin watches and bike computers: it stores every activity your device records, with maps, training statistics, sleep, heart rate and Garmin's own scores, and shares them with apps such as Strava. Since March 2025 a paid Connect+ subscription adds newer features, including AI-generated insights, on top of the free app.

People look for an alternative because their whole training history, with the routes they run from home, sits on Garmin's servers, and they want a copy they control that works with any brand of watch. A self-hosted Endurain keeps your activities, gear and health data on your own server, private by default, and keeps syncing from Garmin Connect. FitTrackee and Workout Tracker keep a log, maps, records and statistics from the files your watch records, FitTrackee with followers and comments for a club, Workout Tracker with a heatmap and route segments. None of them replaces Garmin's device settings or health scores, which stay in the Garmin app.
