---
apps:
  searxng:
    fit: "Searches many engines at once, such as DuckDuckGo, Brave, Google, Wikipedia and YouTube, merges the results and shows which engine found each one, with no account, ads, profile or search history. Like Kagi it has search shortcuts, so !wp searches only Wikipedia. It has no ranking of its own to tune and no AI summaries, and it is usually a little slower than a single search engine."
    import: no
  websurfx:
    fit: "A much lighter way to do the same: it sends each search to DuckDuckGo and Wikipedia by default, with Bing, Brave, Startpage, Mojeek, Qwant, Yahoo and others to switch on, re-ranks the merged results and shows them with no account, ads or history, using about 45 MB of memory. It returns web results only, with no image, news or video tabs, its interface is in English only, and it has no AI answers or ranking you can tune like Kagi's."
    import: no
moving: |
  There is nothing to move: SearXNG has no accounts and keeps no history. Open your SearXNG address in each browser and add it as the default search engine, which most browsers offer from the address bar. Set your language, safe search and preferred engines on its preferences page; they are saved in that browser. Kagi's bangs work in a similar way, so learn SearXNG's own shortcuts, such as !wp for Wikipedia. Keep the address private, or turn on the limiter, so that other people do not use up your server.

  Websurfx works the same way: open your address, add it to your browser as a search engine, and choose engines, safe search and a theme in its settings, which are kept in that browser and can be exported to another. It has no accounts either, so anyone with the address can use it.
faq:
  - q: "Are SearXNG's results as good as Kagi's?"
    a: "Not always. SearXNG merges results from the engines it asks, so they are as good as those engines, and busy servers can be blocked by them for a while. Kagi runs its own ranking, which you can tune."
  - q: "Does SearXNG have AI answers like Kagi?"
    a: "No. SearXNG returns search results only. It can serve them to a self-hosted AI chat app as its web search, once JSON output is switched on in its settings."
  - q: "Do the search engines see my searches?"
    a: "They see the searches, but they come from your server's address, not from you, and SearXNG does not pass on your browser or account. Thumbnails can load through your server too."
  - q: "Should I choose SearXNG or Websurfx?"
    a: "SearXNG for most people: it asks far more engines, has tabs for images, news and videos, and its interface comes in many languages. Websurfx if you want the lightest private search page, for web results only, in English."
---

Kagi is a paid search engine with no ads and no tracking. Subscribers get its own results ranking, which they can tune, and AI tools; its cheapest plan has a monthly search limit.

People look for an alternative when they want the same privacy without a subscription or a search limit. A self-hosted SearXNG gives a household or small office private search on its own server: no account, no profile and no limit on searches, at the cost of results that depend on the engines it asks. Websurfx does the same on a far smaller server, for web results only.
