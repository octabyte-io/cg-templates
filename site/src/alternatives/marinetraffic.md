---
apps:
  shadowbroker:
    fit: "Shows ships live on a map you host from AIS data through a free aisstream.io key, with fishing activity through a Global Fishing Watch key, on the same map as flights, satellites, weather alerts and news events. It has less detail and history for each vessel than MarineTraffic, no port data or phone app, and it needs a server with about 4 GB of memory."
    import: no
moving: |
  There is nothing to export from MarineTraffic. Get a free API key from aisstream.io, open your ShadowBroker dashboard, sign in once in Settings with the admin key Cloudgate generated, and add the key under API keys; the ships layer stays empty until you do. Then switch on the maritime layers you want alongside any others.
faq:
  - q: "Does ShadowBroker need a key to show ships?"
    a: "Yes. Ships come from AIS data through aisstream.io, which needs a free API key that you add in ShadowBroker's Settings. Without it the ships layer is empty."
  - q: "Does ShadowBroker have port and vessel details like MarineTraffic?"
    a: "Not to the same depth. ShadowBroker shows ships live from AIS data on its map, with less detail and history for each vessel and no port data."
---

MarineTraffic is a commercial ship tracker that shows vessels live from AIS data, with port information and paid plans for more data.

People look for an alternative when they want live ship positions on a map of their own, without a subscription, or next to other live data such as flights, weather and news. ShadowBroker puts AIS ship tracking on one self-hosted map with more than 60 public data feeds, which suits researchers and journalists watching a region rather than managing a fleet.
