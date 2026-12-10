---
title: "CyberChef: self-hosted data decoder from GCHQ"
tagline: Decode, convert and analyse data in your browser, on your own server.
category: developer-tools
ease: easy
easeNote: There is nothing to set up and no account to create; open the address and start a recipe.
license: Apache-2.0
goodFor: IT, security and support teams who decode or convert data every day
features:
  - title: Chain steps into a recipe
    text: Drag operations such as From Base64, To Hex or Gunzip into a recipe and see the result straight away.
  - title: Pick from hundreds of operations
    text: Encoding, encryption, compression, hashing, date and time, networking and text tools, found by category or search.
  - title: Let Magic find the encoding
    text: CyberChef can spot which encodings your data is in and offer to decode them for you.
  - title: Step through a recipe
    text: Pause before any step and run the recipe one step at a time to see the data change.
  - title: Work on whole files
    text: Drag a file of up to about 2 GB into the input and save the output as a file.
  - title: Save and share recipes
    text: Save a recipe in your browser, or copy a link that holds the recipe and input for a colleague.
faq:
  - q: Is CyberChef free?
    a: Yes, CyberChef is free and open source under the Apache 2.0 licence, made by GCHQ, the UK's intelligence and security agency. There is no paid edition; you pay only for your server.
  - q: Is it safe to paste sensitive data into CyberChef?
    a: CyberChef does all its work in your browser, so nothing you paste or load is sent to the web server, whether you use the public site or your own copy. Running your own copy also means your team never depends on a public website for this work.
  - q: Why run my own CyberChef when there is a public one?
    a: Your own copy has a web address your team controls, keeps working if the public site changes, and fits a company rule against pasting data into outside websites. It is the same app as the public version.
  - q: Do I need to sign in to CyberChef?
    a: No, CyberChef has no accounts. Anyone who opens the address can use it, and each person's work stays in their own browser.
  - q: Can I save my CyberChef recipes?
    a: Yes. Save recipe stores a recipe in your browser for next time, and the page address itself holds the recipe and input, so you can bookmark it or send it to a colleague.
  - q: How large a file can CyberChef handle?
    a: Files up to about 2 GB, depending on your browser. Some operations take a long time on that much data, so you can turn off Auto Bake and run the recipe by hand.
screenshots:
  - src: screenshots/recipe-extract-emails.webp
    alt: "CyberChef with the operations list on the left, a three-step recipe of Extract email addresses, Sort and Unique in the middle, a short email thread from a bakery in the input box and four unique email addresses in the output box"
    caption: "A three-step recipe that pulls every email address out of a message."
  - src: screenshots/base64-decode.webp
    alt: "CyberChef decoding a Base64 string with the From Base64 operation; the output reads Order 1042 for Harbour Lane Bakery: 3 sourdough loaves, 12 croissants. Collection Friday 9am."
    caption: "Decode Base64, or hundreds of other formats, as you paste."
---

Self-hosted CyberChef is a free, open-source web app for decoding, converting and analysing data, made by GCHQ and run on your own server. You drag simple steps, such as From Base64, To Hex, Gunzip or SHA-256, into a recipe, and the result appears as you type. Its makers call it "The Cyber Swiss Army Knife".

It is built so that both technical and non-technical people can do in seconds what would otherwise take a script. A support team, for example, could decode a Base64 attachment from a customer email, convert a timestamp to their own time zone, or pull every email address out of a log file, without pasting anything into a public website.

CyberChef does all its work in the browser, so nothing you paste or load is sent to the server. Recipes can be saved in your browser or shared as a link, and a Magic step tries to recognise the encoding for you.

Cloudgate installs CyberChef on a server Cloudgate provides or one you connect and gives it a secure web address. There is no sign-in, so anyone with the address can use it.
