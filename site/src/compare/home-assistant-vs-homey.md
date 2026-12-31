---
app: home-assistant
vs: homey
vsUrl: https://homey.app
title: "Home Assistant vs Homey: price, devices, hosting"
description: "Home Assistant vs Homey: one is free, open source and has no device limit; the other is easier and sells hubs with radios. Compare price, devices and hosting."
lede: "Home Assistant or Homey comes down to control against ease: Home Assistant is free, open source and has no device limit, while Homey is simpler to set up and sells hubs with radios built in. On a cloud server, Home Assistant suits people whose devices have online accounts. Homey Pro suits homes full of Zigbee, Z-Wave, Matter or Bluetooth devices, which this install cannot reach directly."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no device limit; you pay for the server"
    vs: "Homey Cloud free for five devices, then $2.99 a month; Self-Hosted Server $4.99 a month or $149 once; hubs $249 and $449"
  - label: Hosting
    app: "On your own server, in the cloud or at home"
    vs: "Homey's cloud, your own hardware, or a Homey Pro hub at home"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Commercial product, sold as subscriptions, licences and hubs"
  - label: Zigbee and Z-Wave
    app: "No radio or USB stick support in this install; needs separate equipment at home that the server can reach"
    vs: "Both built into Homey Pro; Pro mini has Zigbee; Cloud and Self-Hosted Server need a Homey Bridge"
  - label: Matter
    app: "Not supported in this install; the project supports it on Home Assistant OS"
    vs: "Homey Pro, Pro mini and Self-Hosted Server; not Homey Cloud"
  - label: Automations
    app: "Triggers, conditions and actions, plus ready-made blueprints"
    vs: "Flows; Advanced Flow needs Premium on Homey Cloud"
  - label: Finding devices
    app: "No automatic discovery in this install; add each device or account yourself"
    vs: "Add devices through Homey's apps; Homey Cloud cannot use devices that need your local network"
  - label: Backups
    app: "Built-in encrypted backups, plus Cloudgate volume backups"
    vs: "Homey's comparison lists none for Homey Cloud"
chooseApp:
  - "Your devices have online accounts, such as Tuya, Google Nest, Ring, Netatmo or Tado, and you have more than five of them."
  - "You want no subscription and no device limit from the software itself."
  - "You want open-source software, with your settings, automations and history on a server you control."
  - "You enjoy shaping your own dashboards and automations and accept a longer setup."
chooseVs:
  - "Your home relies on Zigbee, Z-Wave, Matter, Thread, Bluetooth, infrared or 433 MHz: Homey Pro has all of these radios built in."
  - "You want compatible local devices to keep working when your internet is down, which a Homey Pro or Pro mini at home does and a cloud server cannot."
  - "You want something simpler, with Flows you can build without programming."
  - "You have five devices or fewer that work with Homey Cloud, which is then free and needs no server."
  - "You want to run a server at home but keep Homey's app and Flows: Homey Self-Hosted Server does that."
moving: "There is no import from Homey into Home Assistant, so you connect devices again and rebuild your Flows. List your devices first. Those you added to Homey by signing in to the maker's service can often be added to Home Assistant the same way. Those paired with a Homey Pro or Homey Bridge by radio cannot move to a cloud server without separate equipment at home. After installing, open Home Assistant's address straight away and create the owner account, because the first visitor claims it. Then rebuild each Flow as an automation: When, And and Then become a trigger, conditions and actions. Keep Homey running until everything you use works."
faq:
  - q: Is Home Assistant better than Homey?
    a: "Home Assistant is better than Homey if you want free, open-source software with no device limit and are willing to set it up yourself. Homey is better if you want an easier start, or a Homey Pro hub with Zigbee, Z-Wave and Matter built in."
  - q: Is Home Assistant free?
    a: "Yes. Home Assistant is free and open source under the Apache 2.0 licence, with no device limit, while Homey Cloud is free for up to five devices. To run Home Assistant you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can Home Assistant replace a Homey Pro?
    a: "Not on a cloud server. A Homey Pro is a hub in your home with its own radios, and Home Assistant installed through Cloudgate cannot use USB sticks or Bluetooth adapters. To replace a Homey Pro, run Home Assistant OS on a device at home with the right adapters."
  - q: Can I import my Homey Flows into Home Assistant?
    a: "No. Home Assistant has no importer for Homey, so you add your devices again and rebuild each Homey Flow by hand as a Home Assistant automation."
  - q: Can Homey be self-hosted like Home Assistant?
    a: "Yes. Homey Self-Hosted Server runs on your own hardware and costs $4.99 a month or $149 once, as of December 2026, after a 30-day trial. Home Assistant is free to self-host and open source."
  - q: Do Home Assistant and Homey work without internet?
    a: "It depends on where they run. Homey Pro and Pro mini keep running compatible local devices without internet, and Homey Cloud needs a connection. Home Assistant on a cloud server cannot reach your home while your internet is down."
sources:
  - title: Homey product comparison and prices
    url: https://homey.app/en-ca/wiki/compare-homey-products/
  - title: Homey Self-Hosted Server
    url: https://homey.app/en-de/homey-self-hosted-server/
  - title: Homey Premium
    url: https://support.homey.app/hc/en-us/articles/4411915109138-Upgrading-to-Homey-Premium
  - title: Homey app
    url: https://homey.app/en-ae/wiki/smart-home-app/
  - title: Is Home Assistant free?
    url: https://www.home-assistant.io/faq/is-it-free/
  - title: How Home Assistant runs
    url: https://www.home-assistant.io/installation/how-home-assistant-runs/
  - title: Home Assistant on Linux with a container
    url: https://www.home-assistant.io/installation/linux/
  - title: Home Assistant Matter integration
    url: https://www.home-assistant.io/integrations/matter/
  - title: Home Assistant Link
    url: https://www.home-assistant.io/link/
---

### Home Assistant and Homey pricing

As of December 2026, Homey lists these US prices:

- **Homey Cloud**: free for up to five devices. Homey Premium, at $2.99 a month, removes the limit and adds Advanced Flow, Insights and logic variables.
- **Homey Self-Hosted Server**: $4.99 a month or $149 for a lifetime licence, after a 30-day trial.
- **Homey Pro mini**: $249 for the hub.
- **Homey Pro**: $449 for the hub. Neither hub needs a subscription for its standard features.

Home Assistant has no licence fee, and no features are behind a paywall. You pay for the server. Home Assistant Link, an optional service at $6.50 a month or $65 a year, adds easier Alexa and Google Home linking, voice processing and an offsite backup. You don't need it to open Home Assistant away from home, because Cloudgate gives it a secure web address. For a handful of devices, Homey Cloud may well cost less than a server.

### What the server install of Home Assistant lacks

Home Assistant can run in several ways, and they are not equal. The [Home Assistant template](../../templates/home-assistant/) runs it as a container on a server. Compared with Home Assistant OS on a device at home, you give up:

- **Automatic discovery.** It does not find devices on your home network. You add them yourself, some by network address.
- **USB sticks and Bluetooth.** Zigbee, Z-Wave and Bluetooth adapters plugged into the server cannot be used.
- **Matter and Thread.** The project supports Matter only on Home Assistant OS.
- **Add-ons.** These are now called apps, and they need Home Assistant OS.
- **Some local integrations.** Google Cast and Apple Home pairing, for example, expect Home Assistant to be on the same network as your devices.

Integrations, automations, dashboards, blueprints and backups are all included. If the list above rules out most of your home, choose a Homey Pro, or Home Assistant OS on a device at home, which is what the project recommends.

### Which devices each one can reach

Home Assistant has more than 1,000 built-in integrations, but many need your home network. From a rented cloud server, the ones that work without extra setup use the maker's online service, such as Tuya, Google Nest, Ring, Netatmo and Tado. A Philips Hue bridge, Shelly or Sonos needs a server at home, or a VPN to it, and some limits remain. Zigbee and Z-Wave need a network adapter or a separate bridge program at home.

Homey Cloud has a similar gap: it does not support Matter, Thread or devices on your local network, and it needs a Homey Bridge for Zigbee, Z-Wave, Bluetooth, infrared and 433 MHz. Homey Pro has all of those radios built in, plus Matter and Thread.

### Automations, dashboards and ease of use

Both let you build automations without code, make your own dashboards and follow your energy use. Homey's Flows read as "when this happens, do that", and Advanced Flow lays out longer ones as a diagram. Home Assistant uses triggers, conditions and actions, and blueprints give you ready-made automations to fill in.

Homey is easier to learn. Home Assistant gives you more to adjust and asks for more care: it has a release every month, and some include changes you need to act on.
