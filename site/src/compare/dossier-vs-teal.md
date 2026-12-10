---
app: dossier
vs: teal
vsUrl: https://www.tealhq.com
title: "Dossier vs Teal: price, AI resumes, privacy"
description: "Dossier vs Teal: a free, self-hosted job search assistant with the AI model you choose against an online tool with paid Teal+. Compare price, AI and tracking."
lede: "Dossier or Teal comes down to where your job search lives: Dossier is free, open source and runs on your own server with an AI model you choose, while Teal is an online service whose free plan limits AI use, with more on paid Teal+. Dossier suits one job seeker who wants privacy and no subscription. Teal suits people who want nothing to set up, a Chrome extension that saves jobs from 40+ job boards, and unlimited AI writing for a weekly or monthly fee."
checked: 2026-11
glance:
  - label: Price
    app: "Free, with no paid edition; you pay for the server and any hosted AI you choose"
    vs: "Free plan with limited AI credits; Teal+ $13 every 7 days, $29 every 30 days or $79 every 90 days"
  - label: Hosting
    app: "On your own server"
    vs: "Teal's online service"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary"
  - label: AI writing
    app: "A local model (Ollama, LM Studio) or OpenAI, Anthropic or Mistral with your own key"
    vs: "Built in; limited on the free plan, unlimited on Teal+"
  - label: Saving job postings
    app: "Paste a posting, or search JSearch, Adzuna, FreeHire and startup job lists"
    vs: "Chrome extension that saves jobs from 40+ job boards, such as LinkedIn and Indeed"
  - label: Application tracking
    app: "Board, table, dashboard and calendar, from draft to offer"
    vs: "Unlimited job tracking on the free plan, from bookmarked to negotiating"
  - label: Resume designs
    app: "Twelve themes and a theme builder; PDF download"
    vs: "10 templates on the free plan; the full library on Teal+"
  - label: Users and devices
    app: "One person per install, in a laptop or desktop browser"
    vs: "Each person has their own Teal account"
chooseApp:
  - "You want no subscription: Dossier has every feature free, and a local AI model costs nothing extra."
  - "You want your career history, applications and drafts on your own server, not on a service."
  - "You want drafts that never claim experience your profile doesn't have, with gaps shown instead."
  - "You want to pick the AI model yourself, including one on your own computer."
  - "You want Gmail and Google Calendar linked to your applications, or a daily job search agent that never applies for you."
chooseVs:
  - "You want nothing to install or run: Teal works as soon as you sign up."
  - "You save jobs as you browse: Teal's Chrome extension works on 40+ job boards, and Dossier has no browser extension."
  - "You don't want to set up an AI model or pay an AI provider by use; Teal+ includes unlimited AI writing."
  - "You search on a phone or tablet, where Dossier is made for laptop and desktop browsers only."
  - "You want a short paid boost during an active search: Teal+ can be bought 7 days at a time."
moving: "Dossier has no Teal importer, but it can start your profile from a resume file. Download your resume from Teal as a PDF, import it into Dossier and check every section of the profile it fills in. Importing sends the resume's text to your AI model, so choose a local model if it must stay on your server. Then add the jobs you are still applying for by pasting each posting into a new application, and move each one to its stage on the board. Teal's saved contacts, notes and job tracker history do not move across, so keep your Teal account until you have copied what you need."
faq:
  - q: Is Dossier better than Teal?
    a: "Dossier is better than Teal for one job seeker who wants a free tool on their own server, with an AI model they choose and drafts that use only facts from their profile. Teal is better for people who want nothing to set up, a Chrome extension for saving jobs and unlimited AI writing with Teal+."
  - q: Is Dossier free?
    a: "Yes. Dossier is free and open source under the AGPL-3.0 licence, with no paid edition, while Teal keeps unlimited AI writing for paid Teal+. To run Dossier you need Cloudgate and a server, which hosted Cloudgate can provide, plus a hosted AI provider if you choose one instead of a free local model."
  - q: How much does Teal+ cost compared with Dossier?
    a: "As of November 2026, Teal's own pages list Teal+ at $13 every 7 days, $29 every 30 days or $79 every 90 days, renewing until you cancel, and Teal also has a free plan with limited AI credits. Dossier has no fee; a hosted AI provider, if you use one, bills you for use."
  - q: Can I move my Teal resume into Dossier?
    a: "Partly. Dossier has no Teal importer, but it can start your profile from a resume in PDF, Word or Markdown, so you can download your resume from Teal and import it. Your Teal job tracker, contacts and notes do not move across."
  - q: Does Dossier have a browser extension like Teal?
    a: "No. Teal's Chrome extension saves jobs from more than 40 job boards, while in Dossier you paste a job posting or use its job search with sources such as JSearch, Adzuna or FreeHire."
  - q: Do I need to pay for AI with Dossier?
    a: "Only if you choose a hosted provider. Dossier works with a local model through Ollama or LM Studio at no cost, or with OpenAI, Anthropic or Mistral using your own API key, which is billed separately. Teal includes its AI in the service, limited on the free plan."
sources:
  - title: Teal vs Huntr (Teal's comparison, with Teal+ prices)
    url: https://www.tealhq.com/post/teal-vs-huntr
  - title: Teal job search Chrome extension
    url: https://www.tealhq.com/tool/job-search-chrome-extension
  - title: Teal job application tracker
    url: https://www.tealhq.com/tools/job-tracker
  - title: Dossier
    url: https://dossier.aien.me/
  - title: Dossier on GitHub
    url: https://github.com/AienTech/dossier
---

### Dossier and Teal pricing

As of November 2026, Teal's own pages list two levels:

- **Free**: no time limit, with unlimited resumes, unlimited job tracking, 10 resume templates, top-five keyword matching, basic resume analysis and limited AI credits.
- **Teal+**: $13 every 7 days, $29 every 30 days or $79 every 90 days, renewing until you cancel. It adds unlimited AI writing, full keyword lists, advanced resume analysis and the full template library.

Dossier has no plans. Every feature is free, and your cost is the server. The AI writing is billed only if you choose a hosted provider such as OpenAI, Anthropic or Mistral; a ChatGPT Plus or Claude Pro subscription does not include that API use. A local model through [Ollama](../../templates/ollama/) or LM Studio costs nothing extra.

### AI writing and privacy

Both match your resume against a job posting and draft tailored resumes and cover letters. Teal's AI is part of its service. Dossier uses a model you choose, and with a local one your profile, postings and documents never leave your own hardware. A hosted model receives what each task needs.

Dossier drafts use only facts from your profile. When a posting asks for something you don't have, Dossier shows it as a gap instead of making it up. You can refine a draft in a chat, undo AI changes or go back to an earlier version.

### Saving and finding jobs

Teal's Chrome extension saves a job from LinkedIn, Indeed, Glassdoor and 40+ other job boards straight into its tracker, with the details filled in.

Dossier has no browser extension. You paste a posting's text, or use its job search, which looks through JSearch, Adzuna, FreeHire and startup lists such as YC job posts and Hacker News' monthly "Who is hiring?" thread once you add a source. An optional job agent runs up to three saved searches a day and never applies for you.

### Tracking and follow-up

Both track applications on a board. Teal's tracker is unlimited on the free plan. Dossier has a board, a table, a dashboard and a calendar, and it can connect to Gmail to send applications from your own address and read replies, and to Google Calendar for interviews.

### Who Dossier and Teal are for

Dossier is made for one person per install, with one password and no accounts, in a laptop or desktop browser, with an English interface. Teal is an online service where anyone can sign up for their own account and start at once.
