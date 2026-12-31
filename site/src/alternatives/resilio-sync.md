---
apps:
  syncthing:
    fit: "The closest match to Resilio Sync: folders stay the same on all your devices, and files travel directly between them, encrypted, with no cloud account. Its code and its protocol are both open, and your Cloudgate server becomes one more device that is always on. Setup takes more steps, because both devices must accept each other, and it has no placeholder files like Resilio's Selective Sync."
    import: no
moving: |
  There is nothing to import, because your files are already in ordinary folders on each device. Install Syncthing on your computers and open your Syncthing address on Cloudgate, signing in as admin with the password Cloudgate shows. Each device has an ID: add the server's ID on your computer and your computer's ID on the server, then share a folder and accept it on the other side.

  Move one folder at a time. Let Resilio Sync finish, remove the folder from it on every device, then add the same folder in Syncthing, so two programs never sync the same files. Folders with placeholder files need downloading in full first. On the server, keep folders under the default location so they survive an update. On phones, use an app from an independent developer, since the Syncthing project does not make one. Turn on file versioning for folders where a mistaken deletion would hurt.
faq:
  - q: "Is Resilio Sync free, and why switch?"
    a: "Resilio Sync 3 is free for non-commercial use only, with a licence key you register for. People switch to use it at work, or for openness: Syncthing is free for business use too, and its code and protocol are public, while Resilio Sync is proprietary."
  - q: "Does Syncthing have selective sync like Resilio?"
    a: "Not in the same way. You choose which folders each device gets and can leave files out with ignore patterns, but Syncthing itself has no placeholder files that download when you open them."
  - q: "Does Syncthing work on phones?"
    a: "Yes, through apps by independent developers, not the Syncthing project. On Android there are Syncthing-Fork and BasicSync; on iPhone there are Synctrain and Möbius Sync, which charges once you sync more than 20 MB."
  - q: "Is Syncthing slower than Resilio Sync?"
    a: "It depends on how your devices connect. On the same network, or when one can reach the other, files go straight across. This Cloudgate setup does not open Syncthing's own port, so unless your computer can be reached from outside, files may pass through a public relay, which stays encrypted but is slower."
  - q: "Do I need a server for Syncthing?"
    a: "No. Two computers can sync with each other, but only while both are switched on. An always-on copy on a server lets each one catch up at any time."
cost: "Yes. Syncthing is free and open source under the MPL-2.0 licence, with no paid edition, for home and business use. Resilio Sync 3 is free for non-commercial use only. What you pay for here is the always-on server. To run it you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
developer: "No. Cloudgate installs Syncthing on your server and gives its settings page a secure web address. You then install Syncthing on each computer, add the devices to each other and pick the folders to share."
---

Resilio Sync, once called BitTorrent Sync, keeps folders in sync between your computers and phones by sending files directly from device to device instead of storing them in a cloud.

People look for a Resilio Sync alternative for two reasons. One is the licence: version 3 is free for non-commercial use only, so a business cannot rely on it. The other is software they can check. Resilio Sync is proprietary and does not publish how its protocol works, so you rely on the company for its security and its future.

Syncthing does the same job as an open-source project with a published protocol. Run on your own server, it is a device that is always on, so a laptop and a desktop stay in step even when they are never awake together. It is not a backup, because deletions sync too, and it has no share links or web file browser. If you need those, look at the [Dropbox alternatives](/alternatives/dropbox/).
