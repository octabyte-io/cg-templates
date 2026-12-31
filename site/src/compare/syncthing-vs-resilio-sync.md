---
app: syncthing
vs: resilio-sync
vsUrl: https://www.resilio.com/sync/
title: "Syncthing vs Resilio Sync: licence and features"
description: "Syncthing vs Resilio Sync: both sync folders device to device. Syncthing is open source for any use; Resilio Sync 3 is free for non-commercial use only."
lede: "Syncthing and Resilio Sync both copy folders directly between your devices, but Syncthing is open source and free for any use, while Resilio Sync is proprietary and its version 3 is free only for non-commercial use. Syncthing suits businesses and anyone who wants code they can check. Resilio Sync suits home users who want placeholder files and official phone apps."
checked: 2026-12
glance:
  - label: Price
    app: "Free for personal and business use; you pay only for the server, if you add one"
    vs: "Version 3 is free for non-commercial use, with a licence key you register for"
  - label: Business use
    app: "Allowed, with no separate licence"
    vs: "Not covered by the free version 3 licence; existing Business licences stay on version 2"
  - label: Hosting
    app: "On your own devices; Cloudgate can run it on a server as an always-on device"
    vs: "On your own devices, with packages for several NAS models"
  - label: Source code
    app: "Open source, MPL-2.0, with a documented protocol"
    vs: "Proprietary"
  - label: Placeholder files
    app: "None in Syncthing itself; ignore patterns leave files out"
    vs: "Selective Sync shows placeholders and downloads files on demand"
  - label: Encrypted copy on a server
    app: "Yes, with a folder password; the documentation still calls it a beta"
    vs: "Yes, with encrypted folders"
  - label: Phone apps
    app: "Made by independent developers, for Android and iPhone"
    vs: "Resilio's own apps for Android and iPhone"
chooseApp:
  - "You sync work files: Syncthing's licence allows business use, and the free Resilio Sync 3 licence does not."
  - "You want open code and a documented protocol, so the way your files are protected can be checked."
  - "You don't want to register for a licence key before you can use the app."
  - "You want to choose how old versions are kept, folder by folder."
chooseVs:
  - "You want placeholder files, so a small laptop can list a large folder without storing all of it."
  - "You want phone apps from the same company that makes the desktop app."
  - "You want to send a large file to someone once, without setting up a folder that keeps syncing."
  - "You want an encrypted copy on a server and would rather not rely on a feature marked as a beta."
moving: "There is no importer, and you don't need one, because Resilio Sync keeps your files in ordinary folders. Move one folder at a time. Let Resilio Sync finish, and download any placeholder files in full. Remove the folder from Resilio Sync on every device without deleting the files, then add the same folder in Syncthing and share it with your other devices. Both devices must add each other's device ID first. Never let both apps sync the same folder at once. Resilio Sync's keys, permissions and archived old versions don't carry over, and a Resilio encrypted folder can't be used by Syncthing, so start from a readable copy. Keep a separate backup while you switch."
faq:
  - q: Is Syncthing better than Resilio Sync?
    a: "Syncthing is better than Resilio Sync if you want open-source software or need to sync files for work without a commercial licence. Resilio Sync is better for home users who want placeholder files or official phone apps."
  - q: Is Resilio Sync free?
    a: "Yes, for non-commercial use. As of December 2026, Resilio Sync 3 needs a licence key, which is free when you register and confirm non-commercial use, and Resilio says it does not expire. Syncthing needs no key and is free for business use too."
  - q: Is Syncthing free?
    a: "Yes. Syncthing is free and open source under the MPL-2.0 licence, with no paid edition. To run Syncthing as an always-on device you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can I use Resilio Sync for my business?
    a: "Not with the free Resilio Sync 3 licence, which is for non-commercial use. Resilio tells holders of its Business licences to stay on version 2 for commercial use and to look at its business products. Syncthing can be used in a business at no licence cost."
  - q: Can I import my Resilio Sync folders into Syncthing?
    a: "You can use the same folders, with no import step. Remove a folder from Resilio Sync on each device, keep the files, then add that folder in Syncthing. Download any Resilio Sync placeholder files in full first."
  - q: Does Syncthing have selective sync like Resilio Sync?
    a: "Not in the same way. Syncthing lets you choose which folders each device gets and skip files with ignore patterns, but it has no placeholder files. Resilio Sync's Selective Sync shows placeholders and downloads a file when you need it."
sources:
  - title: Resilio Sync
    url: https://www.resilio.com/sync/
  - title: Resilio Sync free licence registration
    url: https://www.resilio.com/sync/register/
  - title: Resilio Sync downloads
    url: https://www.resilio.com/sync/download/
  - title: Licensing in Resilio Sync 3.0
    url: https://help.resilio.com/hc/en-us/articles/31116248751123-Licensing-in-Resilio-Sync-3-0
  - title: Resilio Sync 3.0.0 FAQ
    url: https://help.resilio.com/hc/en-us/articles/32109883606035-FAQ-Resilio-Sync-3-0-0
  - title: Resilio Sync supported platforms
    url: https://help.resilio.com/hc/en-us/articles/205450965-Resilio-Sync-supported-platforms-and-system-requirements
  - title: Resilio Sync encrypted folders
    url: https://help.resilio.com/hc/en-us/articles/207370466-Encrypted-folders
  - title: Syncthing FAQ
    url: https://docs.syncthing.net/users/faq.html
  - title: Syncthing untrusted (encrypted) devices
    url: https://docs.syncthing.net/users/untrusted.html
  - title: Syncthing file versioning
    url: https://docs.syncthing.net/users/versioning.html
  - title: Syncthing relaying
    url: https://docs.syncthing.net/users/relaying.html
  - title: Syncthing licence
    url: https://github.com/syncthing/syncthing/blob/v2.2.0/LICENSE
---

### Syncthing and Resilio Sync pricing

For personal use, price does not separate these two. As of December 2026:

- **Resilio Sync 3** is free for non-commercial use. You register on Resilio's site, confirm that use and receive a licence key. Resilio says the key has no expiry date, and that the free download includes the features once kept for its paid Pro plan.
- **Syncthing** is free for everyone, with no key, account or paid edition.

The difference is work. Resilio's Business licences don't work with version 3. Resilio tells those customers to stay on version 2 for commercial use and to look at its business products, whose prices are by request. Syncthing's MPL-2.0 licence allows business use.

### Open source or proprietary

Both apps encrypt files on their way between devices, and neither needs a cloud storage account. Syncthing publishes its code and documents its protocol, so outsiders can check how it works. Resilio Sync is proprietary, so you rely on the company for that. Resilio is now part of Nasuni, a company that sells file storage to large organisations.

### Selective Sync and disk space

This is Resilio Sync's clearest advantage. Selective Sync shows placeholders for files that are not on the device and downloads them on demand, which helps when a laptop is smaller than the folder.

Syncthing keeps full copies. You can share only some folders with a device, or use ignore patterns to skip files, but there are no placeholders. If you need them on an iPhone, Synctrain, an independent app that works with Syncthing, can fetch files on demand.

### Setup, computers and phones

Syncthing asks for more at the start: both devices must add each other before anything syncs. Its documentation says this is deliberate, because a stolen device ID is then of little use.

Both run on Windows, macOS and Linux. Resilio Sync 3 does not support Windows Server. Resilio makes its own Android and iPhone apps. The Syncthing project makes neither, so you use apps from independent developers, such as Syncthing-Fork on Android or Möbius Sync on iPhone.

### Running an always-on copy on a server

Two devices can only sync while both are on, so a server that never sleeps helps with either app. Both can also keep a copy on it that the server cannot read. Resilio Sync calls this an encrypted folder. Syncthing does it with a folder password, which its documentation still marks as beta and for testing only.

[Syncthing on Cloudgate](../../templates/syncthing/) is set up as that always-on device, with a web address and a password. It does not open Syncthing's own port to the internet, so some transfers may go through public relays, which are slower but can't read your files.

Neither app replaces a backup, because deletions sync too. Syncthing can keep old versions of files changed on other devices, but you must turn that on for each folder.
