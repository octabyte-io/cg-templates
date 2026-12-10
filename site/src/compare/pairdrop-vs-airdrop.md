---
app: pairdrop
vs: airdrop
vsUrl: https://support.apple.com/en-us/119857
title: "PairDrop vs AirDrop: devices, setup, privacy"
description: "PairDrop vs AirDrop: PairDrop sends files between any phone or computer in the browser; AirDrop is built in but Apple-only. Compare devices, setup and privacy."
lede: "PairDrop or AirDrop comes down to which devices you own: AirDrop is free and built into iPhones, iPads and Macs but sends only between Apple devices, while PairDrop is a free, open-source web app that sends files and text between iPhone, Android, Windows, Mac and Linux in the browser. AirDrop suits all-Apple homes and offices. PairDrop suits mixed ones, if you can run a small server and keep the page open on both devices."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source; you pay only for the server it runs on"
    vs: "Free, built into Apple devices"
  - label: Hosting
    app: "On your own server, opened as a web page or installed app"
    vs: "Built into the device; no server to run"
  - label: Source code
    app: "Open source, GPL-3.0"
    vs: "Proprietary, part of Apple's operating systems"
  - label: Devices
    app: "Any modern browser: iPhone, Android, Windows, Mac and Linux"
    vs: "iPhone, iPad and Mac; Google's Quick Share on Pixel 10 phones can also exchange files with it"
  - label: Finding devices
    app: "Devices on the same network appear on their own once PairDrop is open on both"
    vs: "Nearby devices within about 30 feet (10 metres), using Wi-Fi and Bluetooth"
  - label: Other networks
    app: "Pair once with a six-digit code or QR code, or meet in a temporary five-letter room"
    vs: "A transfer started nearby continues over the internet if you move out of range"
  - label: Who can send to you
    app: "Anyone who can open your PairDrop address and sees your device; you accept each transfer"
    vs: "Contacts Only, or Everyone for 10 minutes on iPhone; you accept each transfer"
  - label: Files kept
    app: "Nothing stored on the server; both devices must be online at the same time"
    vs: "Nothing stored in the cloud; both devices must be nearby and awake"
chooseApp:
  - "Your household or office mixes iPhones with Android phones and Windows or Linux PCs, and you want one way to send files between all of them."
  - "You want nothing to install: PairDrop runs in any modern browser, and can be added to the home screen or installed as an app."
  - "You want to send between devices on different networks often: two paired devices find each other anywhere, with no need to be nearby."
  - "You want an open-source tool (GPL-3.0) on your own server, with no accounts and nothing kept after a transfer."
chooseVs:
  - "Everyone uses an iPhone, iPad or Mac: AirDrop is already built in, with nothing to set up, host or keep updated."
  - "You want sharing to be one tap from the share sheet with no web page to open first, and items between your own devices accepted automatically."
  - "You share with people nearby whose devices are not on your network: AirDrop finds nearby Apple devices over Wi-Fi and Bluetooth, with no server or address in between."
  - "You don't want to run or pay for a server at all, however small."
moving: "There is nothing to move: neither AirDrop nor PairDrop keeps your files, so you start using PairDrop alongside AirDrop. Open your PairDrop address on each phone and computer and add it to the home screen, or install it from the browser so it opens like an app. Devices on the same network see each other straight away. For a phone you also use away from home, choose Pair devices once and scan the QR code or type the six-digit code. On Android the installed app appears in the share menu, and on an iPhone PairDrop's iOS Shortcut adds it to the share sheet, so you send from the same place you tapped AirDrop. Apple devices can keep using AirDrop between themselves."
faq:
  - q: Is PairDrop better than AirDrop?
    a: "PairDrop is better than AirDrop when you need to send files between different brands of devices, because PairDrop works in any modern browser on iPhone, Android, Windows, Mac and Linux. AirDrop is better between Apple devices only: it is built in, needs no server and works without a shared network."
  - q: Is PairDrop free like AirDrop?
    a: "Yes. PairDrop is free and open source under the GPL-3.0 licence, with no paid edition, and AirDrop is free on Apple devices. To run PairDrop you need Cloudgate and a server, which hosted Cloudgate can provide; the smallest server is enough."
  - q: Can PairDrop send files from an iPhone to Android or Windows?
    a: "Yes. PairDrop runs in the browser, so an iPhone can send files and text to an Android phone or a Windows PC and back, with no app to install. AirDrop sends only to other Apple devices, apart from Google's Quick Share on Pixel 10 phones, which Google made work with AirDrop in November 2025."
  - q: Does PairDrop or AirDrop store my files?
    a: "Neither keeps your files. PairDrop sends them from one browser to the other and stores nothing on the server; in Cloudgate's setup, when two devices cannot connect directly, the files pass through your own PairDrop server for that transfer. AirDrop sends encrypted transfers directly between nearby Apple devices."
  - q: Do PairDrop and AirDrop work over the internet?
    a: "PairDrop works across networks once two devices are paired with a six-digit code or QR code, or join the same temporary room. AirDrop starts a transfer only between nearby devices, though Apple says a transfer already started continues over the internet if you move out of range."
  - q: Is PairDrop the same as Snapdrop?
    a: "No. PairDrop started as a fork of Snapdrop and works the same way on one network, then adds device pairing, temporary rooms and sending from a phone's share menu. Like Snapdrop, PairDrop is a browser-based alternative to Apple's AirDrop."
sources:
  - title: Use AirDrop on your iPhone or iPad (Apple Support)
    url: https://support.apple.com/en-us/119857
  - title: Use AirDrop on Mac (Mac User Guide)
    url: https://support.apple.com/guide/mac-help/mh35868/mac
  - title: Quick Share works with AirDrop on Pixel 10 (Google)
    url: https://blog.google/products/android/quick-share-airdrop/
  - title: PairDrop README
    url: https://github.com/schlagmichdoch/pairdrop
  - title: PairDrop host your own
    url: https://github.com/schlagmichdoch/pairdrop/blob/master/docs/host-your-own.md
  - title: PairDrop how-to (share menu and shortcuts)
    url: https://github.com/schlagmichdoch/pairdrop/blob/master/docs/how-to.md
---

### PairDrop and AirDrop pricing: both free

As of December 2026, AirDrop costs nothing: it is part of iOS, iPadOS and macOS, with no plans or tiers. The cost is the Apple device itself.

PairDrop is free and open source under the GPL-3.0 licence, with no paid edition and no user limit. Your only cost is the server it runs on. PairDrop is one light app with no database and no stored files, so the smallest server is enough.

### Which devices PairDrop and AirDrop work on

AirDrop sends photos, videos, documents and links between iPhones, iPads and Macs. Outside Apple, the only exception so far is Google's Quick Share, which Google made work with AirDrop on Pixel 10 phones in November 2025.

PairDrop works in any modern web browser, so it covers iPhone, Android, Windows, Mac and Linux alike. It can be installed from the browser as an app, sends from the Android share menu, and on iPhone from the share sheet through PairDrop's iOS Shortcut.

### How they find each other

AirDrop finds nearby devices over Wi-Fi and Bluetooth. Apple asks for both turned on and the devices within about 30 feet (10 metres). You choose who can send to you: Contacts Only, or Everyone, which lasts 10 minutes on iPhone and iPad.

PairDrop finds devices on the same network once both have the page open; each gets a random name such as "Turquoise Tiger", which you can change. Devices on different networks pair once with a six-digit code or QR code and then find each other anywhere, or meet in a temporary room with a five-letter code. Anyone who can open your PairDrop address can use it, so keep the address within your family or team.

### Privacy and what happens to your files

Both tools ask the receiver to accept each transfer, and neither keeps your files in the cloud. Apple says AirDrop transfers are encrypted, and items between devices on the same Apple Account are accepted automatically.

PairDrop sends files straight from one browser to the other when the devices can connect directly. When a network blocks that, as many VPNs do, Cloudgate's setup passes the files through your own PairDrop server for that transfer, using your server's bandwidth. Nothing is saved on the server either way.

### Where AirDrop is ahead

- **No setup.** AirDrop is already on every Apple device, with no server, address or update to look after.
- **No server in between.** AirDrop finds nearby Apple devices over Wi-Fi and Bluetooth, with no address to share first.
- **Out of range.** A transfer AirDrop has started continues over the internet if you walk away.
- **Always in the share sheet.** AirDrop is in the share menu of every Apple app; PairDrop needs the page open on both devices at the same time.
