---
tagline: Live flights, ships, satellites and world events on one map.
category: monitoring
alternativeTo: [flightradar24, marinetraffic, liveuamap]
ease: some-setup
easeNote: You sign in with the admin key Cloudgate creates, then add free API keys from data providers in Settings to turn on ships and worldwide flights.
license: AGPL-3.0-only
goodFor: Researchers, journalists and hobbyists who want flights, ships and world events on one map
features:
  - title: See the world on one map
    text: Over 60 public data feeds in 40+ layers you switch on and off, from aircraft and ships to earthquakes and news.
  - title: Track flights and ships
    text: Follow commercial, private and military aircraft and AIS ship traffic, and see where GPS signals are being jammed.
  - title: Watch hazards as they happen
    text: Earthquakes, wildfires, volcanoes, severe weather alerts, air quality and space weather, updated live.
  - title: Follow news and conflicts by place
    text: News, conflict events and public Telegram channels appear as pins where they happen, with an alert level for each.
  - title: Right-click anywhere on Earth
    text: Get a country summary, the Wikipedia overview and the latest Sentinel-2 satellite photo of that spot.
  - title: Listen to public radio receivers
    text: Tune public shortwave receivers and listen to police and fire scanner feeds without leaving the map.
  - title: Replay what happened
    text: Record snapshots of the map with the Time Machine and play them back later.
  - title: Change how the map looks
    text: Switch between default, satellite, thermal (FLIR), night-vision and retro terminal styles.
switching:
  gain:
    - Flights, ships, satellites and world events together on one screen, not in separate apps
    - No subscription, no user accounts and no analytics on how you use it
    - Your API keys, settings and recorded snapshots stay on your server
    - Open source code anyone can check
  different:
    - No phone apps; it is a dashboard for a computer's browser
    - Ships and worldwide flights need free API keys from aisstream.io and OpenSky
    - No long flight or voyage history archive like the paid trackers
    - Data comes from public feeds, which can change or go offline
faq:
  - q: Is ShadowBroker free?
    a: Yes, ShadowBroker is free and open source under the AGPL-3.0 licence, with no paid plan and no subscription. You pay only for your server; some data providers want a free account or their own API key.
  - q: Is ShadowBroker a good alternative to Flightradar24?
    a: Yes, if you want live flights on the same map as ships, satellites, hazards and news, on your own server. It has no phone apps and no long flight history, and worldwide flights work best with a free OpenSky login.
  - q: How do I sign in to ShadowBroker the first time?
    a: There are no user accounts. Cloudgate creates a private admin key and shows it as the password on your app's sign-in details; open Settings in the dashboard and enter it once in each browser you use. The key unlocks Settings, API keys and the operator tools, so keep it private.
  - q: Do I need API keys for ShadowBroker?
    a: No, most layers work without keys. Ships need a free aisstream.io key and worldwide flights an OpenSky login, and optional keys such as Shodan, Sentinel Hub or Global Fishing Watch add more layers; you save them in the dashboard's Settings.
  - q: Is ShadowBroker a surveillance tool?
    a: No, according to its makers ShadowBroker adds no new surveillance capability. It shows data that is already public, such as aircraft and ship broadcasts, satellite orbits, earthquake sensors and news. Each data source keeps its own terms and licence.
  - q: What server size does ShadowBroker need?
    a: A large server with at least 4 GB of memory, because the data service keeps many live feeds in memory. Cloudgate picks a large size for this template, and the first start takes about a minute.
  - q: How do I back up self-hosted ShadowBroker?
    a: "Back up ShadowBroker's one data volume (shadowbroker-data), which holds its settings, saved API keys and Time Machine snapshots, and keep a copy of the ADMIN_KEY variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The ShadowBroker dashboard: a dark world map covered in clustered markers for aircraft, ships and events, a Data layers panel on the left with switches and counts for aircraft, maritime, space, hazards and infrastructure, a Time machine panel and a news feed with alert levels on the right, two news alerts on the map and a markets ticker along the bottom"
    caption: "The main map, with data layers on the left and the live news feed on the right."
    credit: { text: "ShadowBroker · AGPL-3.0", url: https://github.com/BigBodyCobain/Shadowbroker/blob/v0.9.86/docs/images/dashboard.jpg }
  - src: screenshots/flir-mode.webp
    alt: "The same ShadowBroker dashboard in the purple and orange FLIR thermal style, with the world map, data layers and news feed"
    caption: "One of the map styles: the thermal (FLIR) look."
    credit: { text: "ShadowBroker · AGPL-3.0", url: https://github.com/BigBodyCobain/Shadowbroker/blob/v0.9.86/docs/images/dashboard-flir.jpg }
---

ShadowBroker is a free, open-source, self-hosted live map of the world, and an alternative to Flightradar24, MarineTraffic and Liveuamap in one dashboard. It gathers more than 60 public data feeds onto one screen: aircraft and ships, satellites overhead, earthquakes and wildfires, weather alerts, news and conflict events, public traffic cameras and radio receivers.

You choose which of its 40+ layers to show, right-click any place for a country summary and the latest satellite photo, and record the map to replay it later. A small newsroom, for example, could keep it open on a wall screen to see flights diverted around a storm, ships waiting off a port and the first local news reports, all in one view. There are no user accounts and no analytics; one private admin key unlocks the settings.

Most layers work straight away. Ships need a free aisstream.io key and worldwide flights a free OpenSky login, which you add in the dashboard's Settings. The data itself comes from public providers, each with its own terms.

Cloudgate installs ShadowBroker on a server Cloudgate provides or one you connect, gives it a secure web address and creates the admin key for you.
