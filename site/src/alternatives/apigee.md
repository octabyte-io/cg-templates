---
apps:
  fusio:
    fit: "Covers the same main job for your own APIs: turn databases, internal services and your own code into documented REST endpoints, then add keys, scopes and rate limits, a developer portal with API docs, usage analytics and paid plans for the people who call your API. It can also route and load-balance traffic to other services and offer your APIs to AI assistants over MCP. It has far fewer gateway policies and a smaller ecosystem than Apigee, and is built mainly by one maintainer."
    import: no
moving: |
  There is no Apigee importer, so you rebuild your APIs in Fusio rather than move them. If you keep OpenAPI descriptions of your APIs, Fusio's generator (Development > Generator in its backend) creates operations from them. For each endpoint, pick the action behind it: a database query, a call to your existing service, or your own PHP, JavaScript or Python code. Then set up the apps, scopes, rate limits and plans your API's users need, and point them to Fusio's developer portal for docs and keys. Run both side by side and move callers across one API at a time.
faq:
  - q: "Can Fusio import my Apigee API proxies?"
    a: "No. Fusio has no Apigee importer. It can create operations from OpenAPI descriptions, and you set up keys, rate limits and plans again in its backend."
  - q: "Does Fusio have a developer portal like Apigee?"
    a: "Yes. Fusio includes a developer portal where the people who use your API read its documentation, try it and get their keys, and it generates SDKs for several programming languages."
  - q: "Is Fusio as powerful as Apigee?"
    a: "No, not for large companies. Apigee is a large managed platform with many more gateway policies, built for very high traffic. Fusio suits developers and small teams who want to build, document and sell access to their own APIs on one server."
---

Apigee is Google Cloud's API management platform. Companies put it in front of their APIs to secure them with keys and quotas, apply policies, publish a developer portal, see usage analytics and charge for access. It is a managed service, billed by subscription or by use.

People look for an alternative when they have a few APIs to publish and Apigee's pricing and size are more than they need, or when they want their API platform on their own server instead of in one cloud. Self-hosted Fusio does the same main jobs, the gateway, developer portal, analytics and paid plans, for one fixed server cost, and you also build the API logic itself inside it.
