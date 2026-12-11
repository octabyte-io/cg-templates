---
tagline: A light, self-hosted metasearch engine with no ads and no account.
category: ai
alternativeTo: [kagi]
ease: easy
easeNote: Open the web address and search; there is no account to create.
license: AGPL-3.0-only
goodFor: People and small teams who want a light, private search page with no account and no ads
features:
  - title: Search several engines at once
    text: One search asks DuckDuckGo and Wikipedia, merges the results on one page and shows which engine found each one.
  - title: Pick the engines you trust
    text: Switch on Bing, Brave, Startpage, Mojeek, Qwant, Yahoo and others in the settings, or turn engines off.
  - title: Search without ads or tracking
    text: Websurfx shows no ads, keeps no account or profile, and saves each person's settings in their own browser.
  - title: Filter results with safe search
    text: Choose from five safe search levels, from None to Aggressive, on the results page or in the settings.
  - title: Make it look your way
    text: Pick a theme and one of twelve colour schemes, and export your settings to a file to use in another browser.
  - title: Make it your browser's search engine
    text: Add Websurfx to your browser and search from the address bar.
switching:
  gain:
    - No subscription, no account and no search history tied to you
    - No ads on the results page
    - You choose which engines it asks
    - A very light app that runs on the smallest server
  different:
    - Results come from other engines, so they are only as good as those engines, and an engine may refuse a busy server's searches for a while
    - Web results only, with no image, news or video tabs and no AI answers
    - The interface is in English only
    - No phone app; it works in the browser
faq:
  - q: Is Websurfx free?
    a: Yes, Websurfx is free and open source under the AGPL-3.0 licence, with no paid edition and no search limit. You pay only for your server.
  - q: Is Websurfx a good alternative to Kagi?
    a: Yes, if you want private, ad-free search without a subscription. Kagi has its own ranking and AI tools; Websurfx combines results from other engines such as DuckDuckGo and Wikipedia, so results are less tuned and there are no AI answers.
  - q: What is the difference between Websurfx and SearXNG?
    a: Websurfx is lighter and simpler than SearXNG. SearXNG asks many more engines, has tabs for images, news and videos, and comes in many languages; Websurfx gives web results only, in English, from a smaller list of engines, and needs very little memory.
  - q: Which search engines does Websurfx use?
    a: Websurfx asks DuckDuckGo and Wikipedia as Cloudgate sets it up. Bing, Brave, Startpage, Mojeek, Qwant, Yahoo, Searx, LibreX and SepiaSearch can be switched on by each person in Settings, or for everyone in Websurfx's settings file from the stack's [config files](https://cloudgate.octabyte.io/docs/guide/compose-stacks#edit-the-config-files-a-template-shipped).
  - q: How do I sign in to Websurfx the first time?
    a: No sign-in is needed. Websurfx has no accounts or admin login; open the app's web address and search. Anyone who has the address can use it too, so share it only with people you trust.
  - q: Can I make Websurfx my browser's default search engine?
    a: Yes. Websurfx supports the standard browsers use to add a search engine, so you can add it in your browser's search settings and search from the address bar.
  - q: What server size do I need for Websurfx?
    a: Cloudgate's smallest server size is enough. Websurfx is one small program that uses about 45 MB of memory when idle, and it stores no search history.
screenshots:
  - src: screenshots/search-results.webp
    alt: "Websurfx results for the search how to feed a sourdough starter: the search box with clear, search and info buttons, a SafeSearch: Moderate menu below it, and a list of results (Carl Griffith's sourdough starter, Sourdough, Fermentation starter, Lactobacillus, Baker's yeast), each with a title, address and snippet and the engine that found it, wikipedia-en, on the right, in dark colours with About and Settings links at the top right"
    caption: "Results from the engines you choose on one page, with no ads."
  - src: screenshots/home.webp
    alt: "The Websurfx start page: the Websurfx logo above a Type to search box with clear and search buttons, About and Settings links at the top right, and a footer reading Powered By Websurfx, a lightning-fast, privacy respecting, secure meta search engine, with Source Code and Issues/Bugs links"
    caption: "The start page, with no sign-in and no ads."
  - src: screenshots/engine-settings.webp
    alt: "Websurfx Settings on the Engines tab, with a sidebar of General, User Interface, Engines and Cookies, and a Select Search Engines list of switches: Select All, LibreX, SepiaSearch, Bing, DuckDuckGo (on), Brave, Startpage, Wikipedia (on), Searx, Mojeek, Qwant and Yahoo"
    caption: "Each person chooses the engines Websurfx asks, saved in their own browser."
---

Self-hosted Websurfx is a free, open-source metasearch engine that you run yourself in place of Google Search or a paid service like Kagi. You type a search once, Websurfx asks other search engines, DuckDuckGo and Wikipedia to start with, and it shows their results together on one clean page with no ads and no tracking.

There are no accounts and no search history. Each person picks their engines, safe search level and colours in their own browser, and can add Websurfx to the browser as its search engine. A small law office, for example, could give its staff one private search page so client research isn't tied to anyone's personal Google account.

Websurfx is a very small app, so it runs happily on the smallest server. It is simpler than SearXNG: it gives web results only, in English, from fewer engines, and its results are only as good as the engines it asks. Anyone with the address can use it, so keep it within your team.

Cloudgate installs Websurfx on your server and gives it a secure web address. Open the address and search; there is nothing to set up first.
