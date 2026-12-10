---
title: "VERT: in-browser CloudConvert alternative"
tagline: A self-hosted file converter that works in your browser.
category: documents
alternativeTo: [cloudconvert, convertio]
ease: easy
easeNote: Nothing to set up; open the web address, drop in your files and pick a format.
license: AGPL-3.0-only
goodFor: People who convert photos, audio and documents now and then and want no uploads, ads or size limits
features:
  - title: Convert without uploading
    text: Images, audio and documents are converted on your own computer or phone, inside the browser, so they never leave it.
  - title: Over 250 formats
    text: Turn iPhone HEIC photos into JPEG, WebP into PNG, FLAC into MP3 or a Word file into Markdown or an e-book.
  - title: Convert a batch at once
    text: Drop in several files, set them all to one format, convert them together and download everything as one zip file.
  - title: No size limits or ads
    text: There is no cap on file size or on how many files you convert, and no adverts on the page.
  - title: Convert video too
    text: Videos are converted in the browser where it can; the rest go to a video conversion server.
  - title: Name files your way
    text: Choose how converted files are named, for example with the original name and the date.
  - title: Light or dark, in your language
    text: Switch between light and dark themes and choose from several interface languages.
switching:
  gain:
    - Photos, audio and documents are converted on your own device, not uploaded to a converter website
    - No file size limit, no daily allowance and no ads
    - No accounts to create or passwords to share
    - A very small server is enough, as the work happens in each person's browser
  different:
    - Videos the browser can't convert are sent to VERT's own public video server unless you set up your own
    - Fewer formats than CloudConvert or Convertio, and no PDF editing, compressing or resizing
    - Large files convert only as fast as the computer or phone in front of you
    - No API and no links to cloud storage
faq:
  - q: Is VERT free?
    a: Yes, VERT is free and open source under the AGPL-3.0 licence, with no paid edition and no limit on conversions. You pay only for your server.
  - q: Is VERT a good alternative to CloudConvert or Convertio?
    a: Yes, for converting images, audio and documents by hand without uploading them anywhere. VERT has fewer formats than CloudConvert or Convertio, no API and no cloud-storage links, and some video conversions still need a video server.
  - q: Does VERT upload my files?
    a: No, not for images, audio and documents; VERT converts those inside your browser on your own device. Videos the browser can't handle are sent to a video conversion server, which is VERT's official public server (vertd.vert.sh) unless each person enters their own server's address in VERT's Settings. The VERT project says it deletes those videos within an hour or once they are downloaded.
  - q: How do I sign in to VERT the first time?
    a: You don't; VERT has no accounts, no admin and no password. Anyone who opens its web address can convert files right away, and nothing they convert is stored on the server.
  - q: Does VERT have a file size limit?
    a: No, VERT sets no limit on file size or on the number of files when it converts in your browser. Very large files take as long as your computer or phone needs, so an older phone is slower than a laptop.
  - q: Should I choose VERT or ConvertX?
    a: Choose VERT if you want files converted on each person's own device with no accounts and a very small server. Choose ConvertX if you need over a thousand formats, sign-ins and a history of past conversions, with every file, video included, converted on your own server.
  - q: What server size do I need for VERT?
    a: The smallest server is enough, because VERT is a web page that your server only hands out; the converting happens in each visitor's browser. Cloudgate asks for an extra-small server.
screenshots:
  - src: screenshots/convert.webp
    alt: "The VERT Convert page with four files queued, a bakery banner PNG set to JPEG, a menu photo JPG set to PNG, a price list Markdown file set to DOCX and a shop jingle WAV set to MP3, each with a format menu, convert and download buttons, above a toolbar with Convert all, Download all, Clear and Set all to"
    caption: "Queue several files, pick a format for each or for all, then convert and download."
  - src: screenshots/upload.webp
    alt: "The VERT home page on a pink background with the heading The file converter you'll love, a line saying all file processing is done on your device with no file size limit and no ads, a Drop or click to convert box, and cards listing supported image, audio, document and video formats"
    caption: "Drop your files on the home page; the cards list the formats VERT supports."
  - src: screenshots/settings.webp
    alt: "The VERT Settings page with a Conversion card for the file name format VERT_%name% and file type detection, and an Appearance card with light and dark themes and the interface language set to English"
    caption: "Settings for file names, file type detection, theme and language."
---

VERT is a free, open-source file converter you can self-host, used in place of CloudConvert or Convertio to change images, audio, documents and video between more than 250 formats. Images, audio and documents are converted inside your browser on your own device, so they are not uploaded to a website, or even to your own server.

You open VERT's web address, drop in one file or many, pick the format you want and download the results one by one or all together as a zip file. There are no accounts, no ads and no file size limits. A bakery, for example, could turn its iPhone HEIC photos into JPEGs for the website and its Markdown price list into a Word file, without sending either to a site it doesn't know.

Video is the exception: VERT converts it in the browser where it can and sends the rest to a video conversion server. That is VERT's official public server unless each person enters their own server's address in VERT's Settings.

VERT works in any modern browser, on a computer or a phone. Cloudgate installs it on a server Cloudgate provides or one you connect and gives it a secure web address, ready to use straight away.
