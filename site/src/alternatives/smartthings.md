---
apps:
  home-assistant:
    fit: "Brings devices and online accounts from many brands into one dashboard with automations, history and an energy view, in an open-source app that is not tied to Samsung. It has no radio of its own, so on a cloud server it replaces the SmartThings app and routines for devices with an online account, not the Zigbee and other radio work a SmartThings hub does at home."
    import: no
moving: |
  Nothing imports from SmartThings, so devices are connected again and routines rebuilt. First list your devices and how each one connects. Those with their maker's own online service, such as Ring, ecobee, Tado or Tuya, can be added to Home Assistant from any server by signing in to that account. Those paired directly with a SmartThings hub cannot: keep the hub for them, or run Home Assistant on hardware at home instead.

  Open your Home Assistant address straight after installing it and create the owner account, because until then anyone with the address can. Add your integrations under Settings, then rebuild each routine as an automation, starting with the ones you use every day. If you keep a SmartThings hub, Home Assistant can still show and control its devices through the SmartThings integration, which needs a paid SmartThings API plan since December 2026. Put the Home Assistant app on each phone for presence and notifications, and turn off a SmartThings routine only once its replacement has worked for a while.
faq:
  - q: "Can Home Assistant replace my SmartThings hub?"
    a: "Not in this setup. A SmartThings hub talks to Zigbee and other nearby devices by radio, and a Home Assistant on a cloud server has no radio and no USB stick. If most of your home is Zigbee, Z-Wave or Matter, the Home Assistant project recommends its own operating system on a small device at home."
  - q: "Can Home Assistant still connect to SmartThings?"
    a: "Yes, but no longer for free. The old integration stopped working on 15 December 2026, and the new one needs a paid SmartThings API plan and is available only in some countries. If you add each device through its own maker's integration instead, you do not need the plan."
  - q: "Is Home Assistant harder to use than SmartThings?"
    a: "Yes. It does more and asks more: you add each account or device yourself, build your own dashboards and automations, and read the notes before monthly updates. SmartThings is quicker to start with, especially with Samsung appliances."
  - q: "Does Home Assistant find my devices automatically?"
    a: "Not when it runs on a server outside your home. You add online accounts by signing in. Local devices work only if the server can reach your home network, for example over a VPN, and then you usually add them by address."
cost: "Yes. Home Assistant is free and open source under the Apache 2.0 licence, and no features are behind a paywall. The SmartThings app is free too, so the reason to switch is control and choice of brands rather than price. To run it you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
developer: "No, but allow time for it. Cloudgate installs Home Assistant and gives it a secure web address, and you do the rest in the browser: sign in to each device maker's account, build a dashboard and set up automations. Reaching devices on your home network from a cloud server takes a VPN, which needs some technical knowledge."
---

SmartThings is Samsung's smart home platform: a free app that controls Samsung appliances and devices from many other brands, runs routines, and works with hubs that connect devices by radio.

People look for a SmartThings alternative when they want a system that is not run by one appliance maker, or more say over how it works. That grew in 2026, when Samsung put its API behind paid plans: the free link between SmartThings and Home Assistant stopped working on 15 December 2026, and the replacement needs a paid plan.

Self-hosted Home Assistant is open source, connects to devices and services from far more than one ecosystem, and keeps its history on a server you control. Be clear about the limits before you move. On a cloud server it works well with devices that have an online account, and poorly with those that rely on a hub in the house. If yours are mostly the second kind, keep SmartThings or run Home Assistant at home.
