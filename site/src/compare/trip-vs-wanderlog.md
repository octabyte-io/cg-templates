---
app: trip
vs: wanderlog
vsUrl: https://wanderlog.com
title: "TRIP vs Wanderlog: price, features, hosting"
description: "TRIP vs Wanderlog: TRIP is a free, open-source trip planner and map of your places on your own server; Wanderlog is a cloud planner with a paid Pro tier."
lede: "TRIP or Wanderlog comes down to where your plans live: TRIP is a free, open-source trip planner on your own server, built around a lasting map of the places you want to visit, while Wanderlog is a cloud planner with phone apps, travel guides and booking emails read in for you. TRIP suits people who collect places and plan privately with a few companions; Wanderlog suits travellers who want guides and a phone app built in."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid tier, tracking or ads; you pay only for the server"
    vs: "Free to use; Wanderlog Pro is $39.99 a year in the US App Store"
  - label: Hosting
    app: "Your own server"
    vs: "Wanderlog's cloud"
  - label: Source code
    app: "Open source, MIT"
    vs: "Closed source"
  - label: Your places
    app: "One map of all your places, with photos, categories and visited marks, that lasts beyond any trip"
    vs: "Places saved to each trip, with travel guides and recommendations to add them from"
  - label: Trip planning
    app: "Day-by-day plans with times, prices and a booked, pending or optional status, routed on the map"
    vs: "Day-by-day itinerary on a map, with times and distances between places"
  - label: Bookings
    app: "Added to their days by hand, with reference numbers, notes and PDF tickets"
    vs: "Forward confirmation emails; scanning Gmail is a Pro feature"
  - label: Planning together
    app: "Invite people with an account on your TRIP, or share a read-only link"
    vs: "Invite tripmates by email or link and edit together in real time"
  - label: Phones and offline
    app: "No native app; works in the browser and installs to a phone's home screen"
    vs: "iPhone and Android apps; plans offline, offline maps and directions with Pro"
chooseApp:
  - "You want your places, itineraries and tickets on your own server, with no tracking or ads"
  - "You keep a long list of places to visit and want them on one map that outlasts each trip"
  - "You want every feature free, with no subscription"
  - "You keep saved places in Google Maps or My Maps and want to bring them in"
  - "You want to export a trip to your calendar, a spreadsheet or a printable PDF"
chooseVs:
  - "Wanderlog has iPhone and Android apps; TRIP has none"
  - "Wanderlog has travel guides, place recommendations and hotel search built in"
  - "Wanderlog reads your booking confirmations when you forward them, where TRIP needs them added by hand"
  - "Wanderlog has budgets that split costs between tripmates, where TRIP only shows who paid"
  - "Wanderlog is managed for you: no server, updates or backups to look after"
moving: "TRIP cannot import Wanderlog trips, so start your next trip in TRIP rather than moving old ones. If you keep saved places in Google Maps, export them with Google Takeout (Saved lists as CSV, My Maps as KMZ) and import them, or paste a list of place names or Google Maps links; these Google imports need your own Google API key, and some places may need a category set by hand. Then create the trip, add each day's plans from your map, attach bookings and PDF tickets to their days, and invite the people coming along or share a read-only link. Wanderlog's guides, reviews and old trips stay in Wanderlog."
faq:
  - q: Is TRIP better than Wanderlog?
    a: "TRIP is better than Wanderlog for people who want a free, private trip planner on their own server, built on a map of every place they want to visit. Wanderlog is better for planning on a phone, with its apps, travel guides, live group editing and booking emails read in for you."
  - q: Is TRIP free?
    a: "Yes. TRIP is free and open source under the MIT licence, with no paid edition, telemetry, tracking or ads. To run it you need Cloudgate and a server, which hosted Cloudgate can provide. Wanderlog is free to use, with a paid Wanderlog Pro subscription for extras such as offline maps."
  - q: How much does Wanderlog Pro cost?
    a: "As of December 2026, the US App Store lists Wanderlog Pro's annual plan at $39.99 a year, the price Wanderlog's own blog gives, and the store shows other annual and monthly prices too. TRIP has no subscription; you pay only for the server it runs on."
  - q: Can I import my Wanderlog trips into TRIP?
    a: "No. TRIP has no importer for Wanderlog, so you start fresh. TRIP does import saved places from Google Takeout and My Maps KMZ files, using your own Google API key."
  - q: Does TRIP have a phone app like Wanderlog?
    a: "No. Wanderlog has iPhone and Android apps, while TRIP has no native phone app. TRIP works in a phone's browser and can be added to the home screen as a web app."
  - q: Can I plan a trip with friends in TRIP?
    a: "Yes. In TRIP you invite companions who have an account on your TRIP by username, and they edit the plans, places, bookings and lists with you. Anyone else can follow the trip through a read-only link. In Wanderlog, tripmates are invited by email or link."
sources:
  - title: Wanderlog on the App Store (Pro prices)
    url: https://apps.apple.com/us/app/wanderlog-travel-planner/id1476732439
  - title: Wanderlog website
    url: https://wanderlog.com
  - title: Wanderlog blog on Wanderlog Pro
    url: https://wanderlog.com/blog/?p=1120
  - title: TRIP documentation
    url: https://itskovacs.github.io/trip/docs/intro
  - title: TRIP places import
    url: https://itskovacs.github.io/trip/docs/map-tracker/places-import
  - title: TRIP trip collaboration
    url: https://itskovacs.github.io/trip/docs/trips-planner/trip-collaboration
  - title: TRIP repository README
    url: https://github.com/itskovacs/trip
---

### TRIP and Wanderlog pricing

As of December 2026, Wanderlog is free to use and sells one upgrade, Wanderlog Pro. Wanderlog does not show its prices on a public pricing page. The US App Store lists Pro's annual plan at $39.99 a year, the price Wanderlog's own blog gives, and also shows other annual prices and monthly plans. According to Wanderlog's blog, Pro adds:

- offline maps and directions (the free version keeps your itinerary offline);
- route optimization for each day's plan;
- exporting a trip to Google Maps;
- scanning your Gmail for reservation emails.

TRIP has no paid tier. It is free under the MIT licence, with no telemetry, tracking or ads, and your cost is the server. It runs as a single small container.

### A map of your places

This is where TRIP differs most. Every place you care about, from museums to hiking spots, goes on one map with a photo, category, price, description and links, and you mark it visited or favourite. Filter the map by category, visited, favourite or dog-friendly, and see directions or the route between two places. The map stays after each trip, so it grows into your own guide. Wanderlog saves places to a trip instead, and helps you find them with travel guides, recommendations and hotel search.

### Planning a trip

Both tools plan a trip day by day on a map. In TRIP each day is a list of plans with times, prices and a booked, pending or optional status, with the day's route or the whole itinerary on the map. Bookings for flights, hotels, trains and activities sit on their days with reference numbers, notes and PDF tickets, and checklists with reminders and packing lists sit alongside. A trip exports to a calendar feed, a spreadsheet or a printable PDF. Wanderlog reads reservations from emails you forward to it; in TRIP you add bookings yourself.

### Planning together and sharing

Wanderlog invites tripmates by email or link to edit live, and has budgets that split costs. TRIP invites people who have an account on your TRIP, and they edit plans, places, bookings and lists with you. Its cost tracking only links a price to who paid; it does not split expenses. Anyone else can follow a TRIP trip through a read-only link that stays up to date and can be revoked.

### Phones, hosting and your data

Wanderlog has iPhone and Android apps. TRIP has none; it runs in the browser and installs to a phone's home screen as a web app. Wanderlog keeps your trips, bookings and travel dates on its servers. TRIP keeps them on a server you choose, which you look after, though Cloudgate installs TRIP and gives it a secure web address.
