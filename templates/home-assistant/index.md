---
tagline: Self-hosted home automation for smart devices from many brands.
category: home
alternativeTo: [homey, smartthings, ifttt]
ease: some-setup
easeNote: Create the owner account straight away, then connect each device or online account yourself. Devices at home are not found automatically, and USB sticks do not work with this template.
license: Apache-2.0
goodFor: People with smart devices from several brands that have online accounts, who want one dashboard and their own automations
features:
  - title: Bring many brands together
    text: Connect devices and services through more than 1,000 built-in integrations. The ones that use the maker's online service work from any server; the others need a server that can reach your home network.
  - title: Automate your routines
    text: Build automations in the browser from a trigger, optional conditions and the actions to take, such as turning on lights at sunset.
  - title: Start from a blueprint
    text: Fill in a ready-made automation instead of building one from nothing.
  - title: Design your own dashboards
    text: Arrange lights, heating, cameras and sensors by drag and drop.
  - title: Follow your energy use
    text: See electricity, solar, battery, gas and water use in one view, once you connect meters or devices that report it.
  - title: Look back at what happened
    text: Keep ten days of detailed history by default and hourly statistics for the long term.
  - title: Know who is home
    text: Let phones share their location, then use it on a map and in automations.
  - title: Give each person a login
    text: Create separate accounts for the household and turn on multi-factor sign-in.
switching:
  gain:
    - One dashboard and one set of automations for devices from many brands
    - No subscription and no device limit from Home Assistant itself
    - Your settings, automations and history are kept on a server you control
    - Open-source software you can move to another server or to a device at home
  different:
    - There is no import from Homey, SmartThings or IFTTT, so you connect devices again and rebuild your routines
    - There is no built-in Zigbee, Z-Wave or Bluetooth radio, so this template does not replace a smart home hub
    - A server outside your home cannot reach local devices without extra setup such as a VPN, or at all while your home internet is down
    - It takes more setup and learning than Homey or SmartThings, and monthly releases can include changes you need to act on
faq:
  - q: Can Home Assistant run on a cloud server?
    a: "Yes, but a cloud server is not on your home network, so it works best with devices that have an online account. Integrations that use the maker's online service, such as Tuya, Google Nest, Ring, Netatmo and Tado, work from any server. Devices that only talk locally, such as a Philips Hue bridge, Shelly or Sonos, need a server at home or a VPN between your home and the server, and some still have limits. The VPN is extra setup that this template does not include."
  - q: Does this Home Assistant template work with Zigbee, Z-Wave, Matter or Bluetooth?
    a: "Not directly. USB sticks and Bluetooth adapters plugged into the server cannot be used, and Matter is only supported by the project on Home Assistant OS. Zigbee and Z-Wave devices can be connected through separate equipment at home that the server can reach, such as a network Zigbee adapter, a Z-Wave JS server or Zigbee2MQTT with an MQTT broker. If your home relies on these, Home Assistant OS on a device at home is the better choice."
  - q: Are Home Assistant add-ons included?
    a: "No. Add-ons, now called apps, need Home Assistant OS, so this template has no app store for things like Mosquitto or Z-Wave JS. Integrations, automations, dashboards, blueprints and backups are all included. You can run extra software separately and connect it to Home Assistant."
  - q: Is Home Assistant free?
    a: "Yes. Home Assistant is free, open-source software under the Apache 2.0 licence, with no features behind a paywall. You pay for your server. Home Assistant Link is an optional paid service, and you do not need it to open Home Assistant away from home, because Cloudgate gives it a secure web address. A few device makers charge for access to their own online service."
  - q: Is Home Assistant a good alternative to Homey or SmartThings?
    a: "Yes, if your devices have online accounts and you want more control over dashboards and automations. Home Assistant supports many brands and has no device limit. On Cloudgate it has no built-in radios, so it cannot take over the Zigbee or Z-Wave job of a Homey Pro or SmartThings hub. There is no import from either one."
  - q: How do I sign in to Home Assistant the first time?
    a: "There is no default login: the first person to open the web address creates the owner account. Do this right after setup, because until then anyone with the address can claim it. Choose a strong password and turn on multi-factor sign-in, since Home Assistant can control locks and cameras. The official iPhone and Android apps then ask for the same web address."
  - q: "Can I move my devices and routines from Homey or SmartThings to Home Assistant?"
    a: "Not automatically. There is no import, so you connect each device or online account again and rebuild your routines as automations. Devices paired by radio with a Homey or SmartThings hub can't move to a cloud server without separate equipment at home."
  - q: How do I back up self-hosted Home Assistant?
    a: "Back up Home Assistant's one volume (home-assistant-config), which holds your settings, accounts, automations, history and any backups saved on the server. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back. Home Assistant can also make its own encrypted backups; keep their encryption key somewhere safe."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The Home Assistant demo dashboard: switches for kitchen, living room, porch and garage lights, a study temperature graph at 20.9 °C, energy flowing between solar, grid, gas and the home, an upstairs thermostat set between 20 and 24 °C, a floor plan with lights and cameras, and TV controls"
    caption: "The project's own demo home. A new install starts without these devices, and you build the dashboard yourself."
    credit:
      text: "Home Assistant · Apache-2.0"
      url: https://github.com/home-assistant/core/blob/2026.12.4/.github/assets/screenshot-states.png
---

Self-hosted Home Assistant is open-source home automation software that brings smart devices from many brands into one dashboard, as an alternative to Homey or SmartThings. You decide what happens and when. A holiday-let owner, for example, could turn down connected heating after checkout and see several smart thermostats on one screen.

**Check your devices first.** This template does not find devices on your home network automatically, and it cannot use Zigbee, Z-Wave or Bluetooth adapters plugged into the server. A rented cloud server is also outside your home, so it works best with devices that have an online account, such as Tuya, Google Nest or Netatmo. For devices that only work locally, you need a server at home, or a VPN linking your home to the server, and you usually add each device by its network address.

If you mostly use Zigbee, Z-Wave, Matter or Bluetooth, or want add-ons, choose Home Assistant OS on a device at home instead. It is the option the project recommends.

Home Assistant works in a web browser and has official apps for iPhone and Android. Cloudgate installs it on your server with a secure web address. Open that address straight after setup, because the first visitor creates the owner account.
