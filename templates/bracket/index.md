---
tagline: Self-hosted tournament software for groups, knock-outs and Swiss.
category: nonprofits
alternativeTo: [challonge, tournify]
ease: easy
easeNote: You sign in with the admin email you chose and the password Cloudgate made, then add a club, a tournament and its teams.
license: AGPL-3.0-only
goodFor: Clubs, schools and organisers running group, knock-out or Swiss tournaments with live standings
features:
  - title: Build a tournament in stages
    text: Start with round-robin groups, then fill a knock-out bracket from "1st of Group A" and "2nd of Group B".
  - title: Play round robin, single elimination or Swiss
    text: Mix the three formats, and let Bracket draw each Swiss round from the results so far.
  - title: Schedule matches on courts
    text: One button puts every unscheduled match on a court and a start time, using your match length and breaks.
  - title: Move matches by drag and drop
    text: Drag a match to another court or time slot when a game runs late.
  - title: Share a live public page
    text: Each tournament gets a public page with the schedule and standings, your logo, and a full-screen mode for a screen at the venue.
  - title: Score and rank your way
    text: Set the points for a win, draw or loss, and keep more than one ranking per tournament.
  - title: Add teams in one go
    text: Paste a list of teams or players, one per line, and add optional players to each team.
  - title: Run several clubs
    text: Keep many tournaments under each club, with separate accounts for each organiser.
switching:
  gain:
    - No fee per event and no limit on teams
    - Courts, start times and a schedule built for you
    - Group stages that feed a knock-out bracket in one tournament
    - Your teams, players and results stay on your own server
  different:
    - No double elimination bracket
    - Players cannot sign themselves up; the organiser adds the teams
    - No entry fees, payments or phone app
    - Nothing imports from Challonge or Tournify, so you add teams again
faq:
  - q: Is Bracket free?
    a: Yes, Bracket is free and open source under the AGPL-3.0 licence. There is no paid plan and no limit on tournaments, teams or matches; you pay only for your server.
  - q: Is Bracket a good alternative to Challonge?
    a: Yes, if you run round-robin groups, knock-outs or Swiss rounds and want courts, start times and a public scoreboard without a fee per event. Challonge has double elimination and lets players sign up online, which Bracket does not.
  - q: Does Bracket support double elimination?
    a: No, Bracket supports single elimination, round robin and Swiss stages, and you can chain them, such as groups followed by a knock-out. Double elimination is not one of the formats in version 2.2.5.
  - q: Can players register for a tournament themselves?
    a: No, the organiser adds teams and players, either one by one or by pasting a list with one per line. Players and fans follow the tournament on its public page without an account.
  - q: How do I sign in to Bracket the first time?
    a: "You sign in at /login on the web app's address, with the admin email you entered during setup and the password Cloudgate generated, which is on the stack's Variables tab ([user guide](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)). Public sign-up is off; set ALLOW_USER_REGISTRATION to true there if other organisers should make their own accounts."
  - q: Can I import my tournaments from Challonge or Tournify?
    a: No, Bracket has no import from other bracket sites. You can paste your team list into Bracket, one team per line, and set up the stages again.
  - q: How do I back up self-hosted Bracket?
    a: "Back up Bracket's PostgreSQL volume (bracket-db-data), which holds your clubs, tournaments, teams and results, and its uploads volume (bracket-static), which holds tournament and team logos. Keep a copy of the JWT_SECRET and POSTGRES_PASSWORD variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/tournament-matches.webp
    alt: "Bracket's tournament page in dark mode for Some Cool Tournament, with Group Stage and Knockout Stage tabs and Group A rounds 1 to 3 played on Court 1 and Court 2 at 13:00, 13:15 and 13:30, each match showing team scores with the winner in green"
    caption: "A group stage, round by round, with courts, start times and scores."
    credit: { text: "Bracket · AGPL-3.0", url: "https://github.com/evroon/bracket/blob/v2.2.5/docs/content/img/bracket-screenshot-design.png" }
  - src: screenshots/schedule-courts.webp
    alt: "The Bracket schedule page with matches in Court 1 and Court 2 columns at start times from 13:00 to 14:00, labelled Group A and Group B, and a Schedule all unscheduled matches button"
    caption: "The schedule: every match on a court and a start time, which you can move by dragging."
    credit: { text: "Bracket · AGPL-3.0", url: "https://github.com/evroon/bracket/blob/v2.2.5/docs/content/img/planning_preview.png" }
  - src: screenshots/stages-builder.webp
    alt: "The Bracket stage builder with a Group Stage of Group A and Group B, four teams each, and a single-elimination Knockout Stage filled from the first and second of each group"
    caption: "The stage builder: round-robin groups that feed a knock-out bracket."
    credit: { text: "Bracket · AGPL-3.0", url: "https://github.com/evroon/bracket/blob/v2.2.5/docs/content/img/builder_preview.png" }
  - src: screenshots/public-standings.webp
    alt: "Bracket's public standings screen with the tournament logo and a QR code beside a table of eight teams, their members, ELO scores and win, draw and loss bars"
    caption: "Public standings, ready for a screen at the venue."
    credit: { text: "Bracket · AGPL-3.0", url: "https://github.com/evroon/bracket/blob/v2.2.5/docs/content/img/standings_preview.png" }
---

Bracket is free, open-source tournament software you host yourself, and a self-hosted alternative to bracket makers such as Challonge and Tournify. You build a tournament from round-robin groups, single-elimination knock-outs and Swiss rounds, Bracket puts the matches on courts and start times, and players and fans follow the schedule and standings on a live public page.

It suits sports clubs, schools, companies and game nights that run regular tournaments and would rather not pay per event or per team. A volleyball club, for example, could run a Saturday tournament with two pools of four teams on two courts, send the top two of each pool into a knock-out, enter scores from the side of the court, and show the standings on a TV in the hall.

Bracket runs in any web browser, including on a phone; there is no separate phone app. It offers single elimination, round robin and Swiss, but not double elimination, and the organiser adds the teams rather than players signing up online. The screens come in 11 languages, picked from the browser.

Cloudgate installs Bracket on a server Cloudgate provides or one you connect, with the database it needs, and gives it two secure web addresses: the app you open and the one its pages load your data from. You sign in as the admin right after setup.
