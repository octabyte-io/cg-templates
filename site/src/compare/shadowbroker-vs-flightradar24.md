---
app: shadowbroker
vs: flightradar24
vsUrl: https://www.flightradar24.com
title: "ShadowBroker vs Flightradar24: flights and more"
description: "ShadowBroker vs Flightradar24: a free self-hosted map of flights, ships and world events, or a flight tracker with apps and paid history. Compare both."
lede: "ShadowBroker or Flightradar24 comes down to breadth against depth: ShadowBroker is a free, open-source map you host that shows flights next to ships, satellites, hazards and news, while Flightradar24 is a dedicated flight tracker with its own receiver network, phone apps and paid plans for longer flight history. ShadowBroker suits researchers and hobbyists who watch more than planes. Flightradar24 suits anyone who mainly follows flights, on the move."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid plan; you pay only for the server"
    vs: "Free plan; paid Silver, Gold and Business plans, priced by country"
  - label: Hosting
    app: "On your own server, with about 4 GB of memory"
    vs: "Flightradar24's own service, on the web and in phone apps"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary"
  - label: Flight data
    app: "Public feeds: OpenSky (best with a free login) and adsb.lol"
    vs: "Its own network of ground stations, with multilateration in some regions"
  - label: Flight history
    app: "No archive; its Time Machine replays what you recorded"
    vs: "7 days free, 90 days Silver, 365 days Gold, 3 years Business"
  - label: Beyond flights
    app: "Ships, satellites, earthquakes, wildfires, weather alerts, news and conflict events in 40+ layers"
    vs: "Flight tracking only, with weather and charts on paid plans"
  - label: Phone apps
    app: "None; a dashboard for a computer's browser"
    vs: "iPhone and Android apps, including pointing your phone at the sky to identify a plane"
  - label: Accounts
    app: "No user accounts and no analytics; one admin key unlocks Settings"
    vs: "Free and paid accounts; the app contains advertising"
chooseApp:
  - "You want flights on the same map as ships, satellites, hazards and news, not in separate apps."
  - "You want no subscription and no user accounts, with your settings and recordings on your own server."
  - "You want open-source code (AGPL-3.0) you can read and audit."
  - "You want to record a region and play it back later with the Time Machine."
chooseVs:
  - "You mainly follow flights and want phone apps for iPhone and Android."
  - "You need past flights: Flightradar24 keeps 7 days of history free and up to 3 years on Business."
  - "You want flight data from a large dedicated receiver network, with 3D views and aircraft details in a polished app."
  - "You don't want to run a server or collect API keys from data providers."
  - "You run your own ADS-B receiver: sharing its data with Flightradar24 earns a free Contributor plan."
moving: "There is nothing to bring over from Flightradar24, because neither tool imports the other's data and ShadowBroker has no flight-history archive to fill. Open your ShadowBroker dashboard, sign in once in Settings with the admin key Cloudgate created, and add a free OpenSky login under API keys for the best worldwide flight coverage. Then switch on the aircraft layers you want. Your Flightradar24 history, alerts and saved aircraft stay in Flightradar24; keep the free plan if you still want its phone app or past flights."
faq:
  - q: Is ShadowBroker better than Flightradar24?
    a: "ShadowBroker is better than Flightradar24 if you want live flights on one self-hosted map with ships, satellites, hazards and news, without a subscription. Flightradar24 is better if you mainly follow flights and want phone apps, its own receiver network and flight history of up to 3 years."
  - q: Is ShadowBroker free?
    a: "Yes. ShadowBroker is free and open source under the AGPL-3.0 licence, with no paid plan, while Flightradar24 keeps longer history and extra data for paid plans. To run ShadowBroker you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Where does ShadowBroker get flight data compared with Flightradar24?
    a: "ShadowBroker shows flights from public feeds: OpenSky Network, which works best with a free OpenSky login, and adsb.lol, which needs no key and adds military and regional aircraft. Flightradar24 uses its own network of ground stations that receive aircraft ADS-B signals, plus multilateration in some regions."
  - q: Can I see past flights in ShadowBroker like in Flightradar24?
    a: "Only what you record yourself. ShadowBroker has no flight-history archive, but its Time Machine records the map and plays it back. Flightradar24 keeps 7 days of history on its free plan, 90 days on Silver, 365 days on Gold and 3 years on Business."
  - q: Does ShadowBroker have a phone app like Flightradar24?
    a: "No. ShadowBroker is a web dashboard built for a computer's browser, while Flightradar24 has apps for iPhone and Android."
  - q: Can I import my Flightradar24 data into ShadowBroker?
    a: "No. ShadowBroker has no importer for Flightradar24 or other trackers. It shows live data from public feeds, so there is no history or account to move; you add your own API keys and choose your layers."
sources:
  - title: Flightradar24 on the App Store
    url: https://apps.apple.com/app/382233851
  - title: Flightradar24 support, playback of past flights
    url: https://support.fr24.com/support/solutions/articles/3000115499-is-it-possible-to-see-playback-of-past-flights-
  - title: Flightradar24 support, Contributor plan when sharing data
    url: https://support.fr24.com/support/solutions/articles/3000115332-complimentary-business-subscription-when-sharing-data
  - title: Flightradar24 plans
    url: https://www.flightradar24.com/premium
  - title: ShadowBroker website
    url: https://shadowbroker.dev
  - title: ShadowBroker README (v0.9.86)
    url: https://github.com/BigBodyCobain/Shadowbroker/blob/v0.9.86/README.md
  - title: ShadowBroker data attribution
    url: https://github.com/BigBodyCobain/Shadowbroker/blob/v0.9.86/DATA-ATTRIBUTION.md
---

### ShadowBroker and Flightradar24 pricing

As of December 2026, Flightradar24 has a free plan and three paid plans: Silver, Gold and Business. Flightradar24 says prices vary by country and currency. In Apple's US App Store, Silver starts at $2.99 a month or $12.99 a year, and Gold at $3.99 a month or $34.99 a year. The plans differ mainly in flight history and extra data:

- **Free**: live flights and up to 7 days of history; the app contains advertising.
- **Silver**: up to 90 days of history and current weather at more than 3,000 airports.
- **Gold**: up to 365 days of history, aeronautical charts, oceanic tracks and extra Mode S data such as wind and temperature.
- **Business**: up to 3 years of history.

People who share data from their own receiver with Flightradar24 get a free Contributor plan for as long as their feed stays active.

ShadowBroker has no paid plan and no subscription. Your cost is the server, which needs about 4 GB of memory. Some data providers ask for a free account or key: an OpenSky login for worldwide flights and an aisstream.io key for ships.

### Where the flight data comes from

Flightradar24 runs its own network of ground stations that pick up the ADS-B signals most aircraft broadcast, and uses multilateration in some regions to place aircraft without ADS-B.

ShadowBroker has no receivers of its own. It reads public feeds: OpenSky Network for commercial and private flights, and adsb.lol, which needs no key and adds military and regional aircraft. It also marks areas where GPS signals seem to be jammed, worked out from how accurate aircraft report their own position. Each provider keeps its own terms of use.

### One map for more than flights

Flightradar24 is built for flights: live positions, aircraft details, 3D views and, on paid plans, weather and aeronautical charts.

ShadowBroker puts flights on one map with more than 60 public feeds in over 40 layers you switch on and off:

- Ships from AIS, with a free aisstream.io key
- Satellites overhead, colour-coded by mission
- Earthquakes, wildfires, volcanoes, severe weather alerts and space weather
- News, conflict events and public Telegram channels, pinned where they happen
- Public traffic cameras, shortwave receivers and police and fire scanner feeds

Right-click any place for a country summary, its Wikipedia overview and the latest Sentinel-2 satellite photo.

### History, apps and hosting

Flightradar24 keeps a flight-history archive, lets you play back a single flight or a whole area on its website, and has iPhone and Android apps. It runs as Flightradar24's own service.

ShadowBroker has no history archive and no phone apps. Its Time Machine records map snapshots so you can replay what happened while it was running. It runs on your own server, with no user accounts and no analytics; one private admin key unlocks its settings. It is a pre-1.0 project that changes quickly, and public feeds can change or go offline.
