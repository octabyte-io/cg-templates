---
apps:
  trek:
    fit: "Covers Wanderlog's main job: a shared day-by-day plan on a map, with places, bookings, split costs, packing lists and to-dos that everyone on the trip edits live, plus offline use and phone apps that connect to your server. Place search uses OpenStreetMap and TREK's own index with no API key. It has no travel guides or hotel booking, and no import from Wanderlog."
    import: no
  adventurelog:
    fit: "Plans trips as collections with a day-by-day itinerary, lodging, transport such as flight numbers and times, notes and checklists, shows them on a map and calendar, and exports a printable PDF. You can invite others to edit a trip or share it by link. It also keeps a journal of places you have visited and a map of the countries and regions you have been to. It has no phone app, and you add bookings by hand rather than from your email."
    import: no
  trip:
    fit: "A lighter planner built around a map of your own places, sorted into categories and marked visited or favourite, that you turn into day-by-day trip plans with times, prices, bookings with PDF attachments, checklists and packing lists. Other users on your server can plan with you, and a read-only link shares a trip with anyone. It has no phone app of its own, no group chat or polls, only basic tracking of who paid, and no import from Wanderlog."
    import: no
moving: |
  TREK cannot import Wanderlog trips, so start your next trip in TREK rather than moving old ones. If you keep saved places in Google Maps lists, import those into TREK, along with any GPX or KML route files. Then add each day's stops, upload your booking confirmations as emails, PDFs or wallet passes for TREK to read, and invite the people coming along, or share a read-only link with anyone who only needs to look.

  AdventureLog cannot import Wanderlog trips either. Create a collection for each trip with its dates, add the places to visit, then fill in the itinerary day by day with lodging, transport and notes; checklists suit packing lists. Invite the people you travel with to edit the trip, or share it with a public link, and subscribe to its calendar feed to see your plans in Google Calendar or Apple Calendar.

  TRIP cannot import Wanderlog trips either. Add the places you want to visit to its map first; if you keep them in Google Maps lists or My Maps, TRIP can import those with your own Google API key. Then create a trip, add plans to each day with their bookings and PDF confirmations, and invite the people coming along, or share a read-only link.
faq:
  - q: "Can several people plan the same trip in TREK?"
    a: "Yes. Everyone you invite edits the same trip and sees each other's changes live, and guests can join by invite link without an account. There is also a group chat, notes and polls for deciding together."
  - q: "Does TREK work on a phone and offline?"
    a: "Yes. TREK has apps for iPhone, iPad and Android that connect to your own server, it installs as a web app from the browser, and it keeps working offline, including maps, then syncs when you are back online."
  - q: "Can TREK split costs like Wanderlog's budget?"
    a: "Yes. Add expenses with one or several payers, split them equally or by custom shares, and TREK suggests who should pay whom to settle up, in several currencies."
  - q: "Can AdventureLog import my Wanderlog trips?"
    a: "No. AdventureLog has no Wanderlog importer, so you rebuild the trips you need. It can import and export its own trips as ZIP files."
  - q: "Does AdventureLog have a phone app?"
    a: "No native app. AdventureLog works in a phone's browser and can be added to the home screen."
  - q: "Can I plan a trip with friends in AdventureLog?"
    a: "Yes. You can invite other users on your server to edit a trip with you, or share a trip with anyone through a public link."
  - q: "Should I choose TREK, AdventureLog or TRIP?"
    a: "Choose TREK to plan trips together live, with bookings read from your confirmation emails, split costs, offline use and phone apps. Choose AdventureLog if you also want a travel journal and a map of the countries and regions you have visited. Choose TRIP if you keep a map of places you want to visit and want a light planner that builds trips from it."
  - q: "Can TRIP split costs like Wanderlog's budget?"
    a: "Only in a basic way. TRIP records each plan's price and who paid it, but it does not work out who owes whom; TREK does."
---

Wanderlog is a trip planner in the cloud: you build an itinerary for each day on a map, collect places and bookings, and plan with friends who can edit the same trip. It is free to start, with a Pro subscription for extras.

People look for an alternative because every trip, booking and travel date is kept on Wanderlog's servers, and the extras sit behind a subscription. A self-hosted TREK keeps the shared map, day plans, bookings, costs and packing lists on your own server, with every feature free, so a family or group of friends can plan every trip in one place. AdventureLog suits travellers who want a planner and a travel journal in one: it plans trips day by day and keeps a map of everywhere you have been. TRIP suits people who keep a map of places they want to visit and plan each trip from it.
