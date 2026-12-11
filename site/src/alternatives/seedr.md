---
apps:
  webtor:
    fit: "Does Seedr's job on your own server: add a magnet link or .torrent file, play its video or audio in the browser before it finishes downloading, or download one file or the whole torrent as a ZIP. Vault keeps a torrent's files for good, limited only by your disk, and a Stremio add-on brings your library to a TV. A new torrent plays only as fast as the people sharing it, and it has no phone app of its own."
    import: no
moving: |
  There is no import from Seedr. Download the files you want to keep from your Seedr account first, then sign in to Webtor with the admin password Cloudgate generates. Paste the magnet links of the torrents you still want, or drop in their .torrent files, and save the ones you care about to Vault so they stay on your server.
faq:
  - q: "Does Webtor have a storage limit like Seedr?"
    a: "No plan limits it; your server's disk does. Vault saves are unlimited on a self-hosted Webtor, and Webtor clears its download cache by itself when disk space runs low."
  - q: "Can I download a whole torrent as a ZIP, like on Seedr?"
    a: "Yes. Webtor downloads any single file directly, or the whole torrent as one ZIP with its folders kept, made as you download it."
  - q: "Is it legal to use Webtor?"
    a: "Webtor itself is legal software, like any torrent client; what matters is what you download with it. Use it only for content you have the right to download and share, such as Creative Commons films or Linux images."
---

Seedr is a cloud torrent service: it downloads torrents to its own servers so you can stream or download the files in a browser, without a torrent client on your device. Its free plan gives you a small amount of storage, and its paid plans add more.

People look for an alternative once that storage fills up, or because they would rather not keep their torrents on another company's servers. A self-hosted Webtor does the same job on your own server, with no storage plan beyond your disk, a personal library, subtitles and a Stremio add-on for watching on a TV.
