---
tagline: A self-hosted AirDrop for every phone and computer, in the browser.
category: files-photos
alternativeTo: [airdrop]
ease: easy
easeNote: Open the app's address on two devices and they find each other; there are no accounts to set up.
license: GPL-3.0-only
goodFor: Homes, offices and classrooms moving files between iPhones, Android phones and computers
features:
  - title: Send to nearby devices
    text: Phones and computers on the same network show up on their own; tap one, pick files and they go across.
  - title: Pair your own devices
    text: Link two devices once with a six-digit code or a QR code, and they find each other on any network.
  - title: Meet in a temporary room
    text: Share a five-letter room code or QR code to swap files with someone who is somewhere else.
  - title: Accept before anything arrives
    text: The other person sees the file names, size and a preview, then chooses Accept or Decline.
  - title: Send many files or a quick message
    text: Send several files at once with a progress bar, or paste text and send it as a message.
  - title: Share from your phone's share menu
    text: Install PairDrop as an app from the browser and send from the share menu, with a Shortcut on iPhone.
switching:
  gain:
    - Works between iPhone, Android, Windows, Mac and Linux, not only Apple devices
    - Nothing to install; any modern browser will do
    - No accounts, and nothing is kept on the server after a transfer
    - Your own web address, which you can share with family or staff
  different:
    - Both devices must have the page open at the same time; there is no link to download later
    - You open a web page first, which is a step more than a built-in button
    - When two devices can't connect directly, files go through your server instead
    - No Bluetooth discovery; nearby means on the same network
faq:
  - q: Is PairDrop free?
    a: Yes, PairDrop is free and open source under the GPL-3.0 licence. There is no paid edition; you pay only for your server.
  - q: Is PairDrop a good alternative to AirDrop?
    a: Yes, if you need to send files between different brands of devices. PairDrop works in any modern browser on iPhone, Android, Windows, Mac and Linux, while AirDrop works only between Apple devices. Both devices need PairDrop open at the same time.
  - q: How do I sign in to PairDrop the first time?
    a: You don't; PairDrop has no accounts or login. Open its web address on two devices and each gets a random name, such as "Turquoise Tiger", which you can change.
  - q: Does PairDrop store my files?
    a: No, PairDrop keeps nothing on the server. Files go straight from one browser to the other when the devices can connect directly; when they can't, PairDrop passes them through your own server for that transfer instead.
  - q: Can PairDrop send files to a device on another network?
    a: Yes. Pair the two devices with a six-digit code or QR code, or join the same temporary room with a five-letter code. On some networks, such as many VPNs, the transfer goes through your server rather than device to device.
  - q: What is the difference between PairDrop and Snapdrop?
    a: PairDrop started as a fork of Snapdrop and works the same way on one network. It adds permanent device pairing and temporary rooms for sending files between networks, and you can run it on your own server.
  - q: What server size do I need for PairDrop?
    a: The smallest Cloudgate server is enough. PairDrop is one light app with no database, and it stores no files.
screenshots:
  - src: screenshots/devices.webp
    alt: "PairDrop's main screen in light mode, showing two nearby devices, an iPhone and a Windows PC, as blue icons above concentric rings, with the hint to click to send files or right-click to send a message, and the lines 'You are known as: Blush Leech' and 'You can be discovered: on this network'"
    caption: "Devices on the same network appear on their own; click one to send files."
  - src: screenshots/transfer-request.webp
    alt: "The PairDrop File Transfer Requested dialog: Turquoise Tiger would like to share harbour-photo.jpg and 1 other file, 42 KB, with an image preview and Decline and Accept buttons"
    caption: "Nothing arrives until the other person accepts it."
  - src: screenshots/pair-devices.webp
    alt: "The PairDrop Pair Devices dialog in dark mode, with a QR code and the six-digit key 646 703 to enter on another device, boxes for the other device's key, and Cancel and Pair buttons"
    caption: "Pair two devices once with a code or QR code so they find each other anywhere."
    credit: { text: "PairDrop · GPL-3.0", url: "https://github.com/schlagmichdoch/pairdrop/blob/master/docs/pairdrop_screenshot_desktop.png" }
---

Self-hosted PairDrop is a free, open-source way to send files and text between phones and computers from the web browser: an AirDrop alternative that works across iPhone, Android, Windows, Mac and Linux. Open its web address on two devices on the same network and they see each other. Tap a device, choose files, and they arrive once the other person accepts.

It needs no accounts and no app to install, and nothing stays on the server. A café owner, for example, could send the new menu from a Windows PC to the manager's Android phone and a staff iPhone, without cables, email or a cloud upload.

Devices on different networks can be paired once with a six-digit code or QR code, or meet in a temporary room with a five-letter code. Files go straight from one device to the other when they can connect directly; when a network blocks that, PairDrop sends them through your own server instead. Both devices need the page open at the same time.

PairDrop started as a fork of Snapdrop. It can be installed from the browser as an app, sends from the phone's share menu, and comes in many languages. Cloudgate installs it on your server with a secure web address, which it needs for pairing and installing.
