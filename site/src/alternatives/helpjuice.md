---
apps:
  raneto:
    fit: "Turns folders of Markdown pages into a help site with categories and full-text search, edited in the browser with a live preview, and readable by anyone or only by signed-in users. It needs no database and very little server. It has no analytics, AI search, approval workflows or editor roles, and adding editors or changing the site's name and footer means editing a settings file."
    import: no
  typemill:
    fit: "Publishes a help centre, user manual or staff handbook as a themed website, written in a visual block editor or Markdown, with a page tree you order by drag and drop, user roles, pages limited to signed-in readers and PDF and ePUB exports, all with no database. Better search, an AI docs chatbot and an SEO plugin are paid Maker add-ons, page history needs the paid Business licence, and there is no live co-editing."
    import: no
moving: |
  There is no Helpjuice importer. Export or copy your articles from Helpjuice, then sign in to Raneto as admin and create a category for each group of articles. Paste each article into the editor as Markdown, add its images again, and check the links between articles. Raneto's title and footer read "Raneto Docs" and "Raneto Team" until you change them in its settings file, so do that before you point your help address at the new site.

  Typemill has no Helpjuice importer either: create the admin account as soon as it is deployed, build a page for each article in its page tree, paste in the text and add images again, then pick a theme. For an internal handbook, limit the pages to signed-in users.
faq:
  - q: "Can Raneto be a private staff handbook?"
    a: "Yes. Reading is public by default, but a setting in Raneto's config file makes every page need a sign-in, so it works as an internal handbook as well as a public help centre."
  - q: "Does Raneto need a database?"
    a: "No. Every article is a Markdown file and every folder is a category, which keeps it small and makes your content easy to back up or move."
  - q: "Can several people edit Raneto?"
    a: "Yes, but you add their logins in Raneto's config file rather than in the app, and every editor can change every page. There are no roles or approval steps."
  - q: "Should I choose Raneto or Typemill?"
    a: "Choose Raneto for the simplest free help site: Markdown files, full-text search and a browser editor, with editors added in a settings file. Choose Typemill if you want a visual editor, user roles, themes and PDF or ePUB manuals; its better search, AI docs chatbot and page history are paid add-ons."
---

Helpjuice is hosted knowledge base software: companies use it to publish a help centre for customers or an internal knowledge base for staff, with search, analytics and editing workflows, paid by subscription.

Teams look for an alternative when they only need a simple FAQ or help centre and a monthly subscription is more than that is worth, or when they want their articles on their own server. Raneto publishes Markdown pages as a searchable help site for free, with no database, though it leaves out Helpjuice's analytics, workflows and editor roles. Typemill, open source at its core and also free of a database, adds a visual editor, user roles, themes and PDF or ePUB manuals, with better search and page history as paid add-ons.
