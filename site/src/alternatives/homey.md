---
apps:
  home-assistant:
    fit: "Does the main job of Homey Cloud, one place on the web for smart devices from different brands, with automations, dashboards, history and an energy view, and no device limit or subscription. Homey is easier to learn, and its Pro hubs have the radios built in. Home Assistant on a cloud server has none, so it suits devices with an online account rather than Zigbee, Z-Wave or Matter ones."
    import: no
moving: |
  There is no import from Homey, so you connect devices again and rebuild your Flows. Start by sorting your devices. Those you added to Homey through an online account can usually be added to Home Assistant the same way, by signing in to that maker's service. Those paired with a Homey Pro or Homey Bridge by Zigbee, Z-Wave, Bluetooth, infrared or 433 MHz cannot follow you to a cloud server, so check these before you decide.

  Open your Home Assistant address straight after installing it and create the owner account, because until then anyone with the address can. Add your integrations under Settings, then turn each Flow into an automation: Homey's When, And and Then become a trigger, conditions and actions. Blueprints, ready-made automations you fill in, cover many common cases. Install the Home Assistant app on each phone so it knows who is home, and cancel Homey Premium once everything you use is working.
faq:
  - q: "Is Home Assistant a good replacement for Homey Cloud?"
    a: "Yes, if your devices have online accounts and you are willing to spend more time on setup. Both run outside your home and connect to makers' online services. Home Assistant has no device limit and no subscription, while Homey Cloud is free for up to five devices."
  - q: "Can Home Assistant replace a Homey Pro?"
    a: "Not on a cloud server. A Homey Pro is a hub in your home with Zigbee, Z-Wave, Matter and other radios built in. To replace that, run Home Assistant on a device at home with the right USB sticks, which is what the Home Assistant project recommends."
  - q: "Can I import my Homey Flows into Home Assistant?"
    a: "No. Flows are rebuilt by hand as automations, in an editor in the browser. A Flow with one trigger and one action takes a few minutes."
  - q: "Does Homey have a self-hosted version too?"
    a: "Yes. Homey Self-Hosted Server runs on your own hardware for $4.99 a month or $149 once, when we checked in December 2026. It is the closer match if you want to keep Homey's app and Flows; Home Assistant is free and open source."
developer: "No, but allow time for it. Cloudgate installs Home Assistant and gives it a secure web address, and you do the rest in the browser: sign in to each device maker's account, build a dashboard and set up automations. Reaching devices on your home network from a cloud server takes a VPN, which needs some technical knowledge."
---

Homey is a smart home platform that brings devices from different brands into one app, with automations called Flows. It comes as Homey Cloud, a hosted service, as Homey Self-Hosted Server, and as the Homey Pro hubs.

People look for a Homey alternative because of cost and limits. When we checked Homey's own comparison in December 2026, Homey Cloud was free for up to five devices and $2.99 a month beyond that, the Self-Hosted Server cost $4.99 a month or $149 once, and the hubs cost $249 and $449. Others want an open-source system they can inspect and change.

Self-hosted Home Assistant is free, has no device limit and connects to more than a thousand brands and services, though many of those need the server to be on your home network. On a cloud server it stands in for Homey Cloud, not for a Homey Pro. It also takes longer to learn than Homey, which is made to be simple.
