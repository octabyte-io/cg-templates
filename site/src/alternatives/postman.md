---
apps:
  hoppscotch:
    fit: "Covers the everyday work of Postman: REST requests with every method and common authorization types, a GraphQL client with a schema explorer, WebSocket, Server-Sent Events, Socket.IO and MQTT, plus collections, environments and JavaScript tests, shared with your team in workspaces on your own server. It imports Postman collections and environments, though importing Postman scripts is experimental and they may need rewriting. It has no scheduled monitors, and the free Community Edition leaves out AI features, single sign-on through SAML or OpenID Connect, and audit logs."
    import: yes
moving: |
  Export each collection from Postman as a Collection v2.1 file, and each environment as a file too. In Hoppscotch, open Import in the collections panel, choose Postman and pick the file; your folders, requests and variables come across, and environments import the same way. Scripts come across through an experimental option: Postman's pm.* scripts may need rewriting for Hoppscotch's pw.* commands, so check your tests after importing. Before your team signs in, open the admin dashboard at your address's /admin page and turn on a sign-in method, an email link through your email service or GitHub, Google or Microsoft accounts; the first person to sign in there becomes the admin and can invite the others.
faq:
  - q: "Can Hoppscotch import Postman collections?"
    a: "Yes. Hoppscotch imports Postman collections in the v2.0 and v2.1 formats, and Postman environments, with their folders, requests and variables. Importing Postman's pre-request and test scripts is experimental, and scripts written with pm.* commands may need rewriting for Hoppscotch's pw.* commands."
  - q: "Is there a free Postman alternative for teams?"
    a: "Yes. The self-hosted Hoppscotch Community Edition is free and open source under the MIT licence, with shared team workspaces, collections and environments and no fee per person. Postman's free plan has been limited to one user since 1 March 2026, so a team needs a paid plan there."
  - q: "Can I self-host Postman?"
    a: "Not as a server you run yourself. Postman runs in its own cloud, and its Enterprise plan adds Private Cloud, a single-tenant deployment that Postman manages for you. Hoppscotch is a free, open-source API client you can run on your own server, so your requests, tokens and collections stay with you."
  - q: "What does Hoppscotch not do that Postman does?"
    a: "It has no scheduled monitors that run your collections on a timetable, and fewer integrations. The free Community Edition has no AI features, and single sign-on through SAML or OpenID Connect, user provisioning and audit logs need the paid Enterprise Edition. For runs in CI, its command-line tool runs a collection's tests."
---

Postman is the best-known API client: developers use it to build and send requests to web APIs, save them in collections, test the responses and share the work with their team, with extras such as scheduled monitors.

Many teams started looking for an alternative when Postman limited its free plan to one user on 1 March 2026, so working together on collections now needs a paid plan. Others don't want their API requests, tokens and collections kept in another company's cloud, and Postman runs only in its own cloud, with a single-tenant Private Cloud that Postman manages on its Enterprise plan. The self-hosted Hoppscotch Community Edition gives a team shared workspaces on its own server with no fee per person, and imports your Postman collections. It has fewer extras: no scheduled monitors, fewer integrations, and single sign-on and audit logs only in its paid Enterprise Edition.
