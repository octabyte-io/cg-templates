# 5. Comparisons are part of the app's page unless people search for them

Status: accepted.

## Context

Each app had up to three pages about the same thing: its own page, a compare page against the tool it
replaces, and an alternatives page that often listed only that app. The site had 2,409 pages for 821
apps. Between 11 and 13 December 2026, after Google's 8-9 December spam update, the site went from
6,443 search impressions a day to 25, and most pages were reported as "Crawled - currently not
indexed", with no manual action. The likely reading is that Google judged the site as pages made in
bulk for search. Google does not confirm this for a single site.

## Decision

- **A comparison is a section of the app's page by default.** `/templates/<app>/` shows its lede, the
  at-a-glance table, how the two differ, who should choose which, how to move, and its sources.
- **An alternatives page needs at least two apps.** With one, its copy is a section of that app's page.
- **A page people reached from search keeps its address.** `site/src/merged.mjs` lists the compare
  pages and one-app alternatives pages that had a click, or at least 100 impressions, in Google Search
  between 16 November and 27 December 2026. Add to the list only for the same reason.
- **Old addresses forward to the app's page**, and are left out of the sitemap, `llms.txt` and the list pages.
- **The content files stay where they are.** `site/src/compare/` and `site/src/alternatives/` keep
  their rules and checks, so taking a page back out of the merge is one line in `merged.mjs`.

## Consequences

- A new template no longer adds a compare page, or an alternatives page for a tool nothing else replaces.
- When a second app replaces the same product, its alternatives page comes back by itself.
- The FAQs of merged files are not shown: the app's page has its own. They stay in the files.
- The Markdown copies of merged compare pages (`/compare/<slug>.md`) are gone; the app's Markdown copy
  holds the same sections.
