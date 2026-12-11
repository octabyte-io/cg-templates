---
apps:
  webtor:
    fit: "Does Put.io's main job on your own server: add a magnet link or .torrent file, play its video or audio in the browser before it finishes downloading, or download one file or the whole torrent as a ZIP. Vault keeps a torrent's files on your server for good, and a Stremio add-on brings your library to a TV. It has no phone or TV apps of its own and no shared cache, so a new torrent plays only as fast as the people sharing it."
    import: no
moving: |
  There is no import from Put.io. Download anything you want to keep from your Put.io files first, then sign in to Webtor with the admin password Cloudgate generates. Paste the magnet links of the torrents you still want, or drop in their .torrent files, and add them to your library or save them to Vault so they stay on your server. To watch on a TV, install Webtor's Stremio add-on.
faq:
  - q: "Can I watch Webtor on my TV like Put.io?"
    a: "Yes, through Stremio. Webtor's Stremio add-on shows your library on a TV, phone or computer that runs Stremio, and it also offers WebDAV access, but it has no TV or phone app of its own."
  - q: "Does Webtor start streaming as quickly as Put.io?"
    a: "Not always. Webtor fetches a torrent from the people sharing it when you first add it, with no shared cache of other users' torrents, so a well-shared torrent starts quickly and an old one with few sharers streams slowly. Once you save it to Vault, it plays from your own server."
  - q: "Is it legal to use Webtor?"
    a: "Webtor itself is legal software, like any torrent client; what matters is what you download with it. Use it only for content you have the right to download and share, such as Creative Commons films or Linux images."
---

Put.io is a paid cloud service that fetches torrents for you and lets you stream or download the files from its servers, in the browser and in its apps for phones and TVs.

People look for an alternative because Put.io is a subscription, with more storage on each higher plan, and every torrent you add sits on another company's servers. A self-hosted Webtor does the same fetch-and-stream job on your own server, with no plan to upgrade, storage limited only by your disk, and your torrents and viewing history kept to yourself.
