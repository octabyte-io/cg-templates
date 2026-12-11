---
title: "Ownfoil: self-hosted Switch shop for Tinfoil"
tagline: A self-hosted Switch library manager and private shop for your games.
category: media
ease: some-setup
easeNote: Sign in as admin, upload your own console keys, then copy your game files to the server and scan the library.
license: AGPL-3.0-only
goodFor: Nintendo Switch owners who keep backups of their own games and want to organize them and install them on their consoles from one private server
features:
  - title: See your whole library
    text: A web page shows every game, update and DLC you have, and filters show what is missing, such as an update or the rest of a DLC set.
  - title: Install on your Switch from your own shop
    text: Sphaira, Tinfoil and CyberFoil on the console browse your library as a private shop, and the Setup page shows the exact values to enter.
  - title: Files identified for you
    text: With your console keys, Ownfoil reads each file to tell which game, version, update or DLC it holds, whatever the file is called.
  - title: Check that files are intact
    text: Verification marks each file as valid, repack, modified or corrupt, so you know which backups will install.
  - title: Tidy and shrink the library
    text: Optional tools rename and sort files into folders, delete duplicates and older updates, and compress games to save disk space.
  - title: Accounts for the household
    text: Give each person a sign-in with shop or admin rights, so family members can install games without changing settings.
  - title: Artwork without Nintendo's servers
    text: Ownfoil stores game icons, banners and screenshots on your server, so the console fetches them from you instead of Nintendo.
faq:
  - q: Is Ownfoil free?
    a: Yes. Ownfoil is free, open-source software under the AGPL-3.0 licence, with no paid edition and no paid features. You pay only for your server and the disk space your games need.
  - q: Does Ownfoil come with games or keys?
    a: No. Ownfoil includes no games and no console keys. It organizes and serves backups of games you own, using the keys dumped from your own Nintendo Switch.
  - q: How do I sign in to Ownfoil the first time?
    a: Sign in as admin with the password Cloudgate shows for this app. Cloudgate creates the admin account before the first start, so the shop is never open without a sign-in; the admin can add more users in Settings, such as a family member with shop access only.
  - q: Do I need my console keys for Ownfoil?
    a: "No, not to start, but most features need them. Upload your own prod.keys file under Settings, Titles. Without keys, Ownfoil only recognizes files named with their title ID and version, such as [TITLEID][vVERSION], and file verification, compression and duplicate removal stay off."
  - q: How do I add my games to Ownfoil?
    a: "Ownfoil has no upload button: it reads the game files in its games folder (the ownfoil-games volume, listed as /games under Library, Paths) and picks up new files on its own. In Cloudgate, open the stack's Shell tab on the ownfoil service and copy or download your nsp, nsz, xci or xcz files into /games ([open a shell](https://cloudgate.octabyte.io/docs/guide/compose-stacks#read-a-containers-logs-and-open-a-shell))."
  - q: Which Switch apps work with Ownfoil, and can I use it away from home?
    a: "Sphaira's built-in Ownfoil menu is the recommended app, and Tinfoil, Sphaira's file browser and CyberFoil also work. Because Cloudgate gives Ownfoil a secure web address, the console connects by that address from home or away; enter it as the Shop URL in Ownfoil's settings to turn on host verification, which stops anyone else serving your shop as their own. Finding the server automatically on your home network is not available."
  - q: How do I back up self-hosted Ownfoil?
    a: "Back up the ownfoil-config volume, which holds the settings, user accounts and the library database, and the ownfoil-games volume with your game files. The ownfoil-data volume holds the game title database and artwork, which Ownfoil downloads again. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/setup-guide.webp
    alt: "Ownfoil's Setup Guide page in the dark theme, showing the Sphaira section: a short description of Sphaira's built-in Ownfoil menu, numbered steps to open Menu, Menus, Ownfoil on the Nintendo Switch, and an Add the server manually table with the shop name, address, user admin and password"
    caption: "The Setup page shows the exact steps and values to enter on your Switch."
  - src: screenshots/settings.webp
    alt: "Ownfoil's admin Settings page, with the Authentication table listing the admin user and its Shop, Backup and Admin permissions, an Add new user button, the Library Paths table with the /games folder and Add library path and Scan library buttons, and the File watcher switch with a 60-second polling interval"
    caption: "Settings: users and their rights, the folders in your library, and the file watcher."
  - src: screenshots/files.webp
    alt: "Ownfoil's admin Files page, with tiles for All files, Unidentified, Verification issues, Duplicates, Outdated updates and Pending, each at 0 with a green tick, above a search box, a Filter button and an empty file table"
    caption: "The Files page shows at a glance which files need attention."
  - src: screenshots/tasks.webp
    alt: "Ownfoil's admin Tasks page, with an empty queue, a scheduled Update TitleDB task, no failed tasks, and two idle background workers marked alive"
    caption: "Tasks show the background work Ownfoil runs, live."
---

Ownfoil is a free, open-source, self-hosted Nintendo Switch library manager that turns the backups of games you own into a private shop, like a self-hosted Tinfoil shop, that your consoles install from. It scans your game files, works out which game, update or DLC each one holds, and shows your whole library in a web page, with filters for what is missing.

On the Switch, the homebrew apps Sphaira, Tinfoil and CyberFoil browse your library like a store, and Ownfoil's Setup page shows the exact values to enter. With your own console keys it can also check that files are intact, sort and rename them, remove duplicates and older updates, and compress games to save space. A family with two Switches could, for example, keep the backups of their own cartridges in one place and install any of them on either console, with a shop-only sign-in for the children.

Ownfoil includes no games and no keys: you bring your own. It is not an emulator or a store.

Cloudgate installs Ownfoil on a server Cloudgate provides or one you connect, gives it a secure web address your Switch can reach from anywhere, and creates the admin account for you. Then upload your console keys and copy your game files to the server.
