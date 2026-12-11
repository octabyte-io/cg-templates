---
apps:
  trip:
    fit: "Keeps a map of the places you care about, with photo markers, coloured categories, visited and favourite marks, GPX traces and filters, then turns them into day-by-day trip plans with bookings, checklists and a route on the map. You can invite other users on your server to edit a trip, or share it by a read-only link. It imports My Maps files (KMZ) and Google Maps saved lists, but only with your own Google API key, and some categories need setting by hand. It has no phone app of its own; it installs from the browser as a web app."
    import: partly
moving: |
  In Google My Maps, export each map as a KMZ file. If you also keep places in Google Maps lists, download them from Google Takeout as CSV files. TRIP needs a Google API key for both imports, from a Google Cloud project with billing turned on; add the key in TRIP's settings, then import the files from the places import. Check the categories afterwards, as some places need one set by hand. Then plan trips from your places, and invite the people who plan with you, or share a trip with a read-only link that you can revoke.
faq:
  - q: "Can I import my Google My Maps into TRIP?"
    a: "Yes, with your own Google API key. TRIP imports My Maps KMZ files and Google Maps saved lists from Google Takeout, but both imports need a key from a Google Cloud project with billing turned on, and some categories need setting by hand."
  - q: "Can I share a map or trip in TRIP with other people?"
    a: "Yes. Invite other users on your TRIP to plan a trip with you, or share a trip through a public, read-only link that stays in sync and can be revoked."
  - q: "Does TRIP have a phone app?"
    a: "No native app. TRIP works in a phone's browser and installs to the home screen as a web app."
  - q: "Which maps does TRIP use?"
    a: "OpenStreetMap maps, with place search from Komoot Photon, by default, so it needs no Google account. Google place search is optional and needs your own Google API key."
---

Google My Maps is Google's tool for saving the places you care about on a map of your own and sorting them into groups.

People look for an alternative because their saved places and travel plans sit in a Google account. A self-hosted TRIP keeps a map of your places on your own server, with no telemetry, tracking or ads, and builds trips from them: day-by-day trip plans, bookings with PDF attachments, packing lists and exports to a calendar or a printable PDF.
