---
tagline: A self-hosted file converter and compressor with a free API.
category: documents
alternativeTo: [cloudconvert, convertio, freeconvert]
ease: easy
easeNote: Open the web address right after setup and create the admin account; then drop in a file and pick a format.
license: MIT
goodFor: People and small teams who convert or shrink files often and want to automate it with an API
features:
  - title: Convert between 169 formats
    text: Images, video, audio, documents, spreadsheets, e-books, subtitles, fonts and more, with nearly 3,000 conversion paths.
  - title: Make files smaller
    text: Compress mode shrinks a photo, video or PDF while keeping the same format.
  - title: Convert a batch at once
    text: Add several files, set the format and quality for each or for all, then download them together.
  - title: Grab a file from a link
    text: Paste a link to a file, or to a video or song on sites such as YouTube, Vimeo and SoundCloud, and Transmute fetches it for you.
  - title: Set your usual formats
    text: Pick a default output for each file type, such as PNG to JPEG, so the next conversion is one click.
  - title: Accounts for your team
    text: Admins add users, each person sees only their own files, and single sign-on works with providers such as Authentik.
  - title: Automate with the API
    text: Every user can create API keys, so tools such as n8n or a script can convert files with no clicks.
switching:
  gain:
    - No file size limit beyond your own disk
    - Your files never go to a converter website
    - No credits, plans or watermarks, and a free API
    - Old uploads and results are cleaned up automatically
  different:
    - Fewer formats than the biggest converter websites
    - Video conversions use your server's processor, so big files take longer on a small server
    - Fetching videos from a link stops working when a site blocks it
    - There is no phone app; you use the website in a phone's browser
faq:
  - q: Is Transmute free?
    a: Yes, Transmute is free and open source under the MIT licence, with no paid plan, credits or file size limits. You pay only for the server it runs on.
  - q: Is Transmute a good alternative to CloudConvert?
    a: Yes, if you want to convert files without uploading them to someone else's website. Transmute covers 169 formats, adds a compress mode and gives every user a free API, with no daily credits; CloudConvert supports more formats and needs no server of your own.
  - q: How do I sign in to Transmute the first time?
    a: Transmute has no default password. The first person to open its web address creates the admin account with a username and a password of at least eight characters, so open it right after setup. The admin then adds other users under User Management.
  - q: How is Transmute different from ConvertX?
    a: Both convert files on your own server. Transmute has a newer interface, a compress mode, imports from links, separate accounts with roles and a documented API with keys for each user; [ConvertX](/templates/convertx/) supports more formats.
  - q: Does Transmute keep my files?
    a: Only for a while. By default Transmute deletes uploads and results automatically after they age out, checking every 60 minutes, and the admin can change or turn off that cleanup in the settings.
  - q: What server size do I need for Transmute?
    a: A server with 2 GB of memory is a good start. Transmute itself is light, but it bundles converters such as LibreOffice, FFmpeg and Calibre, and converting long videos uses a lot of processor time.
  - q: How do I back up self-hosted Transmute?
    a: "Back up Transmute's one volume (transmute-data), which holds its database of users and settings plus the files waiting to be converted or downloaded, and keep a copy of the AUTH_SECRET_KEY variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back; see also [how backups work](/guides/backup-and-restore/)."
screenshots:
  - src: screenshots/workspace.webp
    alt: "The Transmute workspace in a dark theme, with the line Drop a file, pick a format, a Convert and Compress switch, a Drop files here upload area and a field for a link for Transmute to grab, under a top menu with Workspace, Files and Jobs"
    caption: "Drop in a file or paste a link, then choose Convert or Compress."
    credit: { text: "Transmute · MIT", url: https://github.com/transmute-app/transmute }
  - src: screenshots/converted-files.webp
    alt: "Transmute after three conversions, listing mkv.mp4 as MP4 at medium quality, gif.apng as APNG and aac.mp3 as MP3, each with its size and preview, download and delete buttons, and a green Download All 3 Files button"
    caption: "Finished files, ready to download one by one or all together."
    credit: { text: "Transmute · MIT", url: https://github.com/transmute-app/transmute }
  - src: screenshots/jobs.webp
    alt: "The Transmute Jobs page with Conversions and Compressions tabs and three finished conversions, each with the file name, format, quality, size, date and a green done mark"
    caption: "The Jobs page keeps track of every conversion and compression."
    credit: { text: "Transmute · MIT", url: https://github.com/transmute-app/transmute }
  - src: screenshots/stats.webp
    alt: "The Transmute admin Stats page showing 3 uploaded files, 3 output files and 37.5 MB of storage in use, with storage and activity broken down by user"
    caption: "Admins see how much storage each user takes up."
    credit: { text: "Transmute · MIT", url: https://github.com/transmute-app/transmute }
---

Transmute is a free, open-source, self-hosted file converter: it turns images, video, audio, documents, spreadsheets, e-books and more into the format you need on your own server, instead of on websites such as CloudConvert, Convertio or FreeConvert. It can also compress files to make them smaller, with no file size limit and no watermarks.

You drop in a file, or paste a link to one, choose the output format and download the result. Each person has their own account and sees only their own files, and old files are deleted automatically. A small marketing team, for example, could shrink a product video to send by email, turn a batch of PNG screenshots into JPEGs and have an n8n workflow convert each new report to PDF, without sending private work to an outside service.

Transmute has a built-in API with a key for each user, so tools such as n8n can convert files automatically. It works in any browser, including on a phone, and its interface comes in 14 languages.

Cloudgate installs Transmute on a server Cloudgate provides or one you connect and gives it a secure web address. Open it right after setup to create the admin account, then add your team.
