---
apps:
  insforge:
    fit: "Covers the same ground as Supabase on Postgres: tables with a ready-made API and row-level security, sign-in with email and OAuth providers, file storage buckets, TypeScript edge functions, live updates and database backups, with SDKs for the web, iOS and Android. It is built for AI coding agents, with an MCP server that gives them your schema and logs and a gateway to AI models through your own OpenRouter key. Supabase is more mature, with more sign-in options and a much larger community, and InsForge has no tool to import a Supabase project."
    import: no
moving: |
  InsForge has no Supabase importer, but both use Postgres, so your tables move across with SQL or CSV files. Sign in to the InsForge dashboard with the admin username and the password Cloudgate generated, and add your own email server under Authentication, Custom SMTP so sign-up and password-reset emails go out. Recreate your tables and row-level security policies with SQL in InsForge's SQL editor, or let an AI coding agent connected through InsForge's MCP server do it from your schema, then load your data with CSV import or SQL. Copy your storage files into InsForge buckets, move your edge functions across as TypeScript functions, and switch your app from the Supabase client to InsForge's SDK. Plan for users to set a new password, as there is no tool to bring Supabase accounts across.
faq:
  - q: "Isn't Supabase already open source?"
    a: "Yes. Supabase is open source under the Apache-2.0 licence and can be self-hosted with Docker. What InsForge replaces is mostly Supabase Cloud, the hosted service; self-hosted Supabase also leaves out some Cloud features, such as branching, managed backups and more than one project per dashboard."
  - q: "Should I choose InsForge or stay with Supabase?"
    a: "Choose InsForge if an AI coding agent builds most of your app: its MCP server lets the agent create tables, buckets and functions, and it has a built-in AI model gateway. Stay with Supabase if you want the more mature project, with more sign-in options, a larger community and its own command-line tools. Both are open source and built on Postgres, with sign-in, storage, edge functions and live updates."
  - q: "Can InsForge import my Supabase project?"
    a: "No. There is no import tool, but because both run on Postgres, you can recreate your tables with SQL and load your data with SQL or CSV files, then switch your app to InsForge's SDK."
---

Supabase is an open-source backend platform built on Postgres: a database with an instant API, sign-in, file storage, edge functions and realtime updates, run for you on Supabase Cloud or on your own server.

People look for an alternative to Supabase Cloud because of how it is priced and where the data lives. When we checked Supabase's pricing page in December 2026, free projects were paused after a week without activity, and the Pro plan started at $25 a month with each project's computing power billed on top. Self-hosting Supabase itself is possible but runs a stack of many services. InsForge is a newer open-source backend on Postgres, built for apps that AI coding agents write, that runs on your own server for one fixed server cost.
