---
tagline: A self-hosted trip planner built on a map of your own places.
category: home
alternativeTo: [wanderlog, google-my-maps]
ease: easy
easeNote: You register the first account, which becomes the admin, then turn off open registration if only your own group should sign up.
license: MIT
goodFor: People who keep a map of places to visit and plan trips around it, alone or with a few companions
features:
  - title: Pin every place you care about
    text: Museums, restaurants, parks or hiking spots go on one map with photos, categories, prices and notes, and you mark them visited or favourite.
  - title: Find places fast on the map
    text: Filter the map by category, visited, favourite or dog-friendly, and see directions or the route between two places.
  - title: Plan each day of a trip
    text: Build a day-by-day list of plans with times, prices and a booked, pending or optional status, and see each day's route on the map.
  - title: Keep bookings and papers with the plan
    text: Attach flights, hotels, trains and activities to their days with reference numbers, notes and PDF tickets.
  - title: Never forget the packing
    text: Checklists with reminder dates and packing lists you can copy to your next trip.
  - title: Plan together or share a link
    text: Invite travel companions to edit the trip with you, or share a read-only link that stays up to date.
  - title: Take the plan anywhere
    text: Export a trip to your calendar, a spreadsheet or a printable PDF.
switching:
  gain:
    - Your places, itineraries and travel documents stay on your own server
    - No telemetry, tracking or ads, and no paid tier
    - One map of all your places that lasts beyond any single trip
    - Saved places from Google Maps and My Maps can come across
  different:
    - No native phone app; it runs in the browser and installs to a phone's home screen
    - No travel guides, hotel booking or live flight alerts
    - Wanderlog trips do not move across; you start fresh
    - Cost tracking only shows who paid; it does not split expenses
faq:
  - q: Is the TRIP trip planner free?
    a: Yes, TRIP is free and open source under the MIT licence, with no paid edition, telemetry, tracking or ads. You pay only for your server.
  - q: Is TRIP a good alternative to Wanderlog?
    a: Yes, if you want your trip plans on your own server. TRIP covers the day-by-day plan on a map, bookings, checklists, packing lists and planning with companions, but it has no travel guides, no native phone app and no import from Wanderlog.
  - q: Can TRIP import my Google Maps saved places and My Maps?
    a: Yes, TRIP imports saved lists from Google Takeout and My Maps exported as KMZ files, and you can paste a list of places or Google Maps links. These Google imports need your own Google API key, and some places may need their category set by hand.
  - q: How do I sign in to TRIP the first time?
    a: TRIP has no default password. Open your TRIP address and register; the first account becomes the admin. Registration stays open until the admin turns it off in the admin settings, where you can also create one-time sign-up links.
  - q: Can I plan a trip with friends in TRIP?
    a: Yes, in TRIP you can invite travel companions who have an account on your TRIP, and they can edit the plans, places, bookings and lists with you. Anyone else can follow the trip through a read-only share link.
  - q: Does TRIP have a phone app?
    a: No, TRIP has no native phone app. It works in a phone's browser and can be added to the home screen as a web app.
  - q: How do I back up self-hosted TRIP?
    a: "Back up TRIP's one volume (trip-storage), which holds its database, photos, attachments and settings, and keep a copy of the SECRET_KEY variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back. TRIP's admin settings can also download a full backup."
screenshots:
  - src: screenshots/trip-planner.webp
    alt: "The TRIP trip planner for an Amsterdam weekend: on the left the plans for Day 1, Amsterdam City, with times, prices and booked or pending labels, such as a boat tour on the Amstel and Hortus Botanicus, and Day 2, Parks and Markets; in the middle a map of Amsterdam with photo markers; on the right the trip's days and places such as Museum Van Loon and Molen van Sloten"
    caption: "A trip: the day-by-day plan, its places on the map and the details of a booked visit."
    credit: { text: "TRIP · MIT", url: "https://github.com/itskovacs/trip/blob/1.50.1/.github/sc_trip.jpg" }
  - src: screenshots/places-map.webp
    alt: "TRIP's map of Japan with clustered markers and photo markers for saved places, a filters panel with quick filters for visited, dog-friendly, favourites and toilets and categories such as accommodation, bike and culture, and a list of 57 places including Himeji Castle, Itsukushima Shrine and Kinkaku-ji"
    caption: "Your map of places, filtered by category, with the list of saved places beside it."
    credit: { text: "TRIP · MIT", url: "https://github.com/itskovacs/trip/blob/1.50.1/.github/sc_map_filters_list.jpg" }
---

TRIP is a free, self-hosted trip planner and map of points of interest, an open-source alternative to Wanderlog and Google My Maps. You pin the places you want to visit on one map, then plan trips from them day by day and invite the people you travel with, all on your own server.

Each place keeps its photo, category, price, description and links, and stays on your map after the trip is over, so the map grows into your own guide. A trip is a list of plans for each day with times, prices and bookings, shown as a route on the map, with checklists, packing lists and PDF tickets alongside. A couple planning a long weekend in Amsterdam, for example, could collect museums and cafés on the map for weeks, then turn them into a two-day plan, attach the hotel booking and share a read-only link with the friends they are meeting.

TRIP imports saved places from Google Maps and My Maps, exports trips to your calendar, a spreadsheet or a printable PDF, and has no tracking or ads. It runs in the browser and installs to a phone's home screen.

Cloudgate installs TRIP on a server Cloudgate provides or one you connect and gives it a secure web address. Register the first account to become the admin.
