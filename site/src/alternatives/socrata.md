---
apps:
  ckan:
    fit: "Publishes datasets with their descriptions, files and links, groups them by organisation, and gives people search, previews of tables, images and text, and an API for everything. Government of Canada and Australian Government portals run on it. It has fewer built-in charts and visualisations than Socrata, and those come from extensions you add yourself."
    import: no
  datasette:
    fit: "Publishes one or a few datasets as a website and API: every table becomes a page people can filter, facet, search and query with SQL, with JSON and CSV for every table and query, and titles, descriptions, licence and source shown alongside. It is lighter than a portal, with no dataset catalogue, organisations or upload form; data must first be converted to SQLite, and core Datasette has no sign-in, so everything it serves is public and read-only."
    import: no
moving: |
  There is no import from Socrata, so export each dataset as a file, such as CSV or GeoJSON, with its title and description. In CKAN, create an organisation for each department, then add the datasets with their licence and tags and upload the files. Larger portals usually script this through CKAN's API, and some have hired consultants for the move. Data that changes often can be stored in CKAN's DataStore and updated through its API. Keep the old portal's addresses in mind, so you can point visitors to the new pages.

  Datasette also starts from exported files. Export each dataset as CSV, convert it to a SQLite database on your computer with a tool such as sqlite-utils or csvs-to-sqlite, put the database files in Datasette's data volume and restart it: every table appears as a page with its own JSON and CSV links. Add titles, descriptions, licence and source in a metadata.json file next to them. Everything Datasette serves is public, so publish only data meant to be open.
faq:
  - q: "Do governments use CKAN instead of Socrata?"
    a: "Yes. CKAN runs national open data portals, including those of the Government of Canada, Singapore and Australia, as well as many city portals."
  - q: "Does CKAN have an API like Socrata's SODA API?"
    a: "Yes. Everything you can do in CKAN's web interface can also be done through its API, and data in its DataStore can be queried by code."
  - q: "Should I choose CKAN or Datasette?"
    a: "Choose CKAN for a portal of many datasets from several departments, with organisations, dataset pages and file uploads. Choose Datasette to publish one or a few datasets as a searchable website and API that people can filter, facet and query with SQL, with little setup."
  - q: "Does Datasette have an API like Socrata's SODA API?"
    a: "Yes. Every table, row and SQL query in Datasette is also available as JSON and CSV, so code can read the data straight from its address."
  - q: "Can CKAN make charts and maps like Socrata?"
    a: "Only partly. CKAN previews tables, images and text, and has fewer built-in charts and visualisations than Socrata, now Tyler Data & Insights. Charts and maps in CKAN come from extensions you add and configure yourself."
---

Socrata, now called Tyler Data & Insights and owned by Tyler Technologies, is a hosted open data platform used by many US cities, counties and states. It publishes datasets with charts, maps and the SODA API, and is sold by subscription.

Governments look for an alternative when the subscription is hard to justify on a public budget, or because the portal and its data live only on the vendor's platform. A self-hosted CKAN is open source, free to run, and used by national governments, though it has fewer built-in visualisations and needs technical staff or a partner to run.

For a single dataset or a handful, Datasette is a lighter choice: it turns SQLite tables into a website where people filter, facet, search and query the data with SQL, with a JSON and CSV API for every table, though it is not a full portal.
