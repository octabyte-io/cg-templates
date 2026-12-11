---
tagline: Your ham radio logbook online, from any browser.
category: home
alternativeTo: [ham-radio-deluxe]
ease: some-setup
easeNote: Finish Wavelog's installer straight away to create your account with your callsign and locator; the database step is already filled in.
license: MIT
goodFor: Radio amateurs and club stations who want one logbook online
features:
  - title: Log from anywhere
    text: Enter contacts in any browser on a computer or phone, with callbook lookups and your previous contacts beside the form.
  - title: Log straight from the radio
    text: The free WLGate helper for Windows, Mac and Linux logs from WSJT-X and sends the radio's frequency and mode to Wavelog.
  - title: Sync your QSLs
    text: Upload and confirm contacts with LoTW, eQSL, QRZ.com, Club Log and HRDlog, and keep scanned paper QSL cards with each contact.
  - title: Chase awards
    text: See how close you are to DXCC and more than 20 other awards, based on the contacts in your log.
  - title: Maps and statistics
    text: Show your contacts on maps you can share, and see bands, modes, distances and days on air.
  - title: Spot and work DX
    text: Watch a filtered DX cluster by band, country and continent, with a waterfall view when your radio is connected.
  - title: Run a club station
    text: Give several operators their own sign-in on shared stations, with each contact kept under the right operator.
  - title: Log a contest
    text: Use the contest logger with your whole team on the same contest, in windows you arrange your way.
switching:
  gain:
    - Free, with no licence or yearly renewal to pay
    - Your log opens in any browser, on any computer or phone
    - Several operators and stations in one shared logbook
    - Your contacts stay on your own server
  different:
    - Rig control and WSJT-X logging need the WLGate helper on your shack computer
    - There is no built-in digital-mode software like Ham Radio Deluxe's
    - Your old log moves across as an ADIF file you export and import
faq:
  - q: Is Wavelog free?
    a: Yes, Wavelog is free and open source under the MIT licence, built by radio amateurs as a non-commercial project. You pay only for the server it runs on.
  - q: Is Wavelog a good alternative to Ham Radio Deluxe's logbook?
    a: Yes, if you want your log online and open in any browser. Wavelog logs contacts, syncs with LoTW, eQSL, QRZ.com and Club Log, tracks awards and handles club stations. It has no digital-mode or rotor software of its own, and rig control goes through the free WLGate helper.
  - q: How is Wavelog related to Cloudlog?
    a: Wavelog is a fork of Cloudlog, started at the end of 2023 by four developers who had worked on Cloudlog for years. Wavelog's documentation has a guide for moving a Cloudlog installation to Wavelog.
  - q: How do I sign in to Wavelog the first time?
    a: Open your Wavelog address straight after setup and finish the installer, which creates your account with your callsign, locator, username and password. Cloudgate fills in the database step for you. Until you finish, anyone who opens the address could run the installer.
  - q: Can I import my existing log into Wavelog?
    a: Yes. Export your log as an ADIF file from your current logging program and import it in Wavelog. Wavelog does not download contacts from LoTW, eQSL or QRZ.com that are not already in your own log.
  - q: Does Wavelog work on a phone?
    a: Yes, Wavelog works in a phone's web browser, so you can log contacts in the field. There is no separate phone app.
  - q: How do I back up self-hosted Wavelog?
    a: "Back up Wavelog's volumes: wavelog-db-data, which holds every contact, user and setting, plus wavelog-uploads, wavelog-userdata and wavelog-config, and keep a copy of the DB_PASSWORD and DB_ROOT_PASSWORD variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)). An ADIF export from Wavelog is a useful extra copy of your log."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The Wavelog dashboard in the dark theme with tiles for total contacts, contacts this year, this month and today, a 3-day streak and unique callsigns, a world map with green and red contact markers across Europe and North America, and a list of recent contacts"
    caption: "The dashboard: your totals, a map of your contacts and the latest QSOs."
  - src: screenshots/log-a-qso.webp
    alt: "Wavelog's QSO entry form with date, time, callsign, mode, band, frequency, signal reports, name, location, gridsquare and comment fields and a Save QSO button, next to a map and the five previous contacts"
    caption: "Log a contact, with your previous contacts beside the form."
  - src: screenshots/logbook.webp
    alt: "A Wavelog logbook table listing contacts with date, time, callsign, mode such as CW, SSB or FT8, signal reports, band, country such as Germany, France, Japan or Australia, QSL status and the station callsign"
    caption: "The logbook, with each contact's country and QSL status."
---

Wavelog is a free, open-source, self-hosted logbook for amateur radio: you log your contacts (QSOs) in a browser and keep one log online, instead of a desktop program such as Ham Radio Deluxe on a single computer. It syncs with LoTW, eQSL, QRZ.com and Club Log, shows your contacts on maps and tracks your progress towards DXCC and more than 20 other awards.

It works for a single operator and for a club. A radio club, for example, can run one Wavelog for its club callsign, give each member their own sign-in, log a field day from phones and laptops, and upload everything to LoTW at the end of the day.

Wavelog is a fork of Cloudlog, built by radio amateurs as a non-commercial project. The free WLGate helper for Windows, Mac and Linux logs from WSJT-X and sends your radio's frequency to Wavelog, and logs move in and out as ADIF files.

Cloudgate installs Wavelog and its database on a server Cloudgate provides or one you connect and gives it a secure web address. Open the address straight away and finish Wavelog's installer to create your account; the database step is already filled in.
