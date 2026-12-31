---
tagline: Keep the same folders on all your computers, without a cloud account.
category: files-photos
alternativeTo: [resilio-sync, dropbox, onedrive]
ease: some-setup
easeNote: Install Syncthing on each computer, add it and the server to each other, then choose the folders to share.
license: MPL-2.0
goodFor: People and small teams who want the same folders on several computers, plus an always-on copy
features:
  - title: Keep folders the same everywhere
    text: Add, change or delete a file on one device and Syncthing copies the change to every device that shares the folder.
  - title: Send files from device to device
    text: Files travel encrypted between your own devices, and a device can join only when both sides have added each other.
  - title: Sync with a server that is always on
    text: Your laptop and office computer can catch up through the server, even when they are never on at the same time.
  - title: Choose which way files flow
    text: Set a folder to send and receive, only send, or only receive, which suits a mirror.
  - title: Keep older versions
    text: Turn on file versioning for a folder to keep old copies of files that were changed or deleted on another device.
  - title: Keep both sides of a conflict
    text: If a file changed on two devices, Syncthing keeps the older one as a separate conflict copy next to the newer one.
  - title: Leave files out
    text: Ignore patterns skip files you don't want to sync, such as temporary files.
switching:
  gain:
    - Your files stay on devices and a server you choose, with no cloud account
    - The app and the way its devices talk to each other are open and documented
    - Sync any number of folders, limited only by the disk on each device
  different:
    - There are no share links, user accounts or web page for browsing your files
    - Each device takes a few steps to connect, because both sides must add each other
    - Computers keep full copies of shared folders, with no online-only placeholder files
    - Syncing can be slow when two devices can't connect directly and go through a public relay
faq:
  - q: Is Syncthing free?
    a: Yes. Syncthing is free, open-source software under the MPL-2.0 licence, with no paid edition or paid features. You pay only for the server you run it on.
  - q: Is Syncthing a good alternative to Dropbox?
    a: "Yes, if you use Dropbox to keep the same folders on several computers. Syncthing does not replace Dropbox's share links or its website for browsing files, and it has one login instead of an account for each person. If you need those, look at [Nextcloud](/templates/nextcloud/) or [Seafile](/templates/seafile/)."
  - q: How do I sign in to Syncthing for the first time?
    a: Sign in with the username admin and the password Cloudgate generated and shows you after setup. You can change the password in Syncthing under Actions, Settings, GUI; Cloudgate will still show the original one.
  - q: Is Syncthing a backup?
    a: No. Syncthing copies deletions and unwanted changes to your other devices too. File versioning can keep old copies, but it is off until you turn it on for a folder, so keep a separate backup of anything important.
  - q: Does Syncthing work on Android and iPhone?
    a: Yes, through apps by independent developers. The Syncthing project no longer makes an Android app and has no plans for an iPhone one. Syncthing-Fork and BasicSync run on Android, and Synctrain and Möbius Sync run on iPhone.
  - q: Can the server or a relay read my Syncthing files?
    a: A relay can't, but the server can by default. When two devices can't connect directly, Syncthing uses public relays run by volunteers, which see internet addresses, device IDs and the amount of traffic, but not your files. The copy on your server is stored as normal files, unless you share the folder with an encryption password, a feature Syncthing's documentation still calls a beta.
  - q: "How do I switch from Resilio Sync to Syncthing?"
    a: "There is nothing to import, because your files are already in ordinary folders. Let Resilio Sync finish, download any placeholder files in full and remove the folder from Resilio Sync on every device, keeping the files. Then add the same folder in Syncthing, and never let both apps sync one folder at once."
  - q: How do I back up self-hosted Syncthing?
    a: "Back up Syncthing's one volume (syncthing-data), which holds the server's synced folders along with its device keys and settings. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule. Keep new folders in the server's home folder, whose path starts with ~, because folders elsewhere are not in the volume and are lost when the app is redeployed."
screenshots:
  - src: screenshots/web-gui.webp
    alt: "Syncthing’s web page on a Windows desktop: four folders on the left, with Family photos preparing to sync and Work documents up to date, and on the right the device’s transfer rates and three remote devices, an Android phone, a Linux server and a Mac laptop"
    caption: "One page shows every folder, every connected device and what is still syncing."
    credit:
      text: "Syncthing docs · CC BY 4.0"
      url: https://github.com/syncthing/docs/blob/main/intro/gui1.png
  - src: screenshots/add-device.webp
    alt: "Syncthing’s Add Device window with a long device ID filled in, a nearby device offered below it, an empty device name field, and Save, Show QR and Close buttons"
    caption: "Connect a device by entering its ID, then do the same on the other side."
    credit:
      text: "Syncthing docs · CC BY 4.0"
      url: https://github.com/syncthing/docs/blob/main/intro/gs2.png
  - src: screenshots/encrypted-sharing.webp
    alt: "The Sharing tab of a folder called Sensitive Folder in Syncthing: Untrusted Device is ticked with an encryption password, homeserver is ticked without one, and two other devices are not shared"
    caption: "Choose which devices get a folder, and set an encryption password for one you don’t trust."
    credit:
      text: "Syncthing docs · CC BY 4.0"
      url: https://github.com/syncthing/docs/blob/main/users/untrusted-folder-share.png
---

Self-hosted Syncthing is an open-source app that keeps chosen folders the same on your computers and server, and can replace the folder syncing in Resilio Sync, Dropbox or OneDrive. Files go encrypted from device to device instead of through a cloud storage account.

Running it on a server adds a device that is always on. A bakery could share its recipes and price lists between the shop computer and the owner's laptop: the server picks up a change made in the shop, and the laptop gets it that evening, even if the shop computer is off by then.

You open and edit files on your own devices as usual. Syncthing's web page is for managing folders and devices, not for browsing files. It runs on Windows, macOS and Linux, and independent developers make apps for Android and iPhone.

Cloudgate installs Syncthing on your server with a secure web address and a password already set. Devices can't connect straight to this server from the internet. The server connects out to them where it can, and otherwise uses Syncthing's public relays, which are slower, so allow extra time for a large first sync.
