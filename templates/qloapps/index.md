---
tagline: Your own hotel booking website and engine, with no commission.
category: customers-sales
alternativeTo: [cloudbeds, little-hotelier]
ease: some-setup
easeNote: You find the back office address and password in Cloudgate, delete the demo hotel, add your own hotel and rooms, then add your email server so guests get their booking emails.
license: OSL-3.0
goodFor: Independent hotels, B&Bs and small hotel groups that want direct bookings on their own website
features:
  - title: Take bookings on your own website
    text: Guests search by dates and number of guests, compare room types with photos and prices, and book and pay online.
  - title: Manage hotels, room types and rooms
    text: Run one hotel or several, each with its own room types, individual rooms, amenities and features.
  - title: See availability on a calendar
    text: The back office booking calendar shows which rooms are free, part booked or booked, and lets staff book for a guest.
  - title: Handle check-in, check-out and refunds
    text: Follow each booking through check-in and check-out, mark no-shows and cancellations, and handle refund requests and invoices.
  - title: Set rates, discounts and extras
    text: Change room prices for date ranges, create voucher codes, and sell extra services such as restaurant meals and airport transfers.
  - title: Follow occupancy and revenue
    text: The dashboard and hotel reports show arrivals, departures, occupancy and revenue.
  - title: Reach guests on Google
    text: A built-in connector publishes your rates and availability to Google Hotel, and calendars export as iCalendar files.
switching:
  gain:
    - No commission or fee per booking; you pay only for your server
    - Your guests' details and booking history stay on your own server
    - A booking website and back office in one free app
    - The core is open source, so you can change it as you need
  different:
    - Syncing rooms and rates with Booking.com, Expedia and Airbnb is a paid QloApps service
    - Many extras, such as housekeeping and online check-in, are paid add-ons
    - The back office looks dated next to hosted hotel systems
    - No importer from Cloudbeds or other systems, only CSV files
faq:
  - q: Is QloApps free?
    a: Yes, QloApps is free to download and use, and its core is open source under the OSL-3.0 licence. Some of the Webkul modules bundled with it, including the booking module, ship their own Webkul licence file that limits redistribution, although their code says OSL-3.0. The channel manager, many add-ons, hosting and support plans are paid.
  - q: Is QloApps a good alternative to Cloudbeds?
    a: Yes, for an independent hotel or B&B that mainly wants commission-free direct bookings on its own website. QloApps covers the website, booking engine and back office with no fee per booking, but syncing with Booking.com or Expedia is a paid extra and it has fewer integrations than Cloudbeds.
  - q: Does QloApps sync with Booking.com, Expedia and Airbnb?
    a: No, not in the free QloApps app. Syncing rates and rooms with Booking.com, Expedia, Airbnb and Agoda needs the QloApps Channel Manager, a separate paid service. Free QloApps can publish rates and availability to Google Hotel.
  - q: How do I sign in to the QloApps back office?
    a: Open your hotel website's address followed by its back office folder, a random name chosen for security instead of /admin, and sign in with the email you typed during setup. Cloudgate shows the folder name and the generated password on the app's variables page.
  - q: What do I need to do before my QloApps booking site goes live?
    a: Three things. Delete the demo hotel, The Hotel Prime, and its sample rooms; add your own hotel, room types, rooms and prices; and add your email server details so guests receive their booking confirmations.
  - q: Can guests pay online with QloApps?
    a: Yes, QloApps comes with PayPal Checkout and Duitku payment modules, plus bank transfer and cheque.
  - q: What server size do I need for QloApps?
    a: A medium server, so Cloudgate asks for one. QloApps is one web app plus a MySQL database, which is enough for a hotel's booking website and back office.
  - q: How do I back up self-hosted QloApps?
    a: "Back up the MySQL volume (qloapps-db-data), which holds your hotels, rooms, rates, bookings and guests, and the files volume (qloapps-files), which holds your photos, theme and modules, and keep a copy of the DB_PASSWORD and ADMIN_FOLDER variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/hotel-website.webp
    alt: "The QloApps demo hotel website, showing Hotel Prime over a photo of a seaside hotel with pools, and a search bar for check-in and check-out dates, guests and a Search rooms button"
    caption: "The hotel's own website, where guests search dates and book."
  - src: screenshots/room-booking-page.webp
    alt: "A QloApps room type page, General Rooms at The Hotel Prime, with photos, the chosen dates, 2 adults in 1 room, the room price, extra services, 5 rooms left and a Book Now button"
    caption: "A room type page with prices, extras and live availability."
  - src: screenshots/booking-calendar.webp
    alt: "The QloApps back office Book Now page, with a booking form for check-in, check-out, property, occupancy and room type, room counts of 20 total, 20 available and 0 booked, and a December 2026 availability calendar"
    caption: "The back office booking calendar: see free rooms and book for a guest."
  - src: screenshots/dashboard.webp
    alt: "The QloApps back office dashboard in demo mode with made-up sample figures: arrivals, departures, new bookings, occupied rooms, an occupancy chart, today's operations and revenue tiles"
    caption: "The dashboard, shown here in demo mode with sample figures."
---

Self-hosted QloApps is free, open-source hotel booking software from Webkul, and an alternative to Cloudbeds and Little Hotelier. It gives your hotel its own website where guests pick dates, choose a room and book, and a back office where you manage rooms, rates, bookings, check-ins and guests.

It suits independent hotels, B&Bs, guest houses and small hotel groups that want more direct bookings without paying a commission on each one. A seaside guest house, for example, could put its sea-view and garden rooms on its own website, raise prices for the summer weeks, sell restaurant meals or an airport transfer as extras, and check guests in and out from the back office calendar.

QloApps takes payments through PayPal, Duitku, bank transfer or cheque, and publishes your rates to Google Hotel. Syncing rooms with Booking.com, Expedia and Airbnb needs the paid QloApps Channel Manager, and many extras are paid add-ons. The website and back office work in a phone's browser.

Cloudgate installs QloApps and its database on a server Cloudgate provides or one you connect, creates your admin account and gives the site a secure web address. Before you open, delete the demo hotel, add your own rooms and set up email sending so guests get their confirmations.
