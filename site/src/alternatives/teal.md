---
apps:
  dossier:
    fit: "Covers Teal's loop of tracking, matching and tailoring: keep one career profile, paste a posting to see which requirements you meet, get a tailored resume and cover letter that use only facts from your profile, refine them in a chat, download PDFs and track applications on a board with a dashboard. It is for one person, has no browser extension for saving postings, and its writing needs an AI model you choose, local and free or a hosted one with your own paid key."
    import: partly
  jobsync:
    fit: "Covers Teal's tracker, job matching and Chrome extension: save postings as you browse, track applications with their interviews, contacts and tasks, and let its AI assistant score your match with a job, review your resume and write cover letters. It imports a resume from PDF or Word and exports resumes as PDF in two layouts, but it is not a full resume builder with many designs like Teal. Each person gets their own account, and the AI needs a provider you choose, local or hosted."
    import: partly
moving: |
  Neither Dossier nor JobSync has an importer for Teal, but both can start from your resume: download it from Teal as a PDF first.

  In Dossier, import the PDF to start your profile, then check every section of the profile it fills in. Importing sends the resume's text to your AI model, so choose a local model if it must stay on your server. Add the jobs you are still applying for by pasting each posting into a new application, and move each one to its stage on the board. Instead of a browser extension, copy a posting's text or use Dossier's job search, which can look through job sources such as JSearch, Adzuna or FreeHire once you add one.

  In JobSync, create your account on the sign-up page, pick an AI provider in Settings, import the PDF and check the review cards it fills in. Then install JobSync's Chrome extension and save each job you are still applying for from its posting and set its status. Its scheduled job searches can also find new postings on Greenhouse, Lever and Ashby company boards.
faq:
  - q: "Is there a browser extension like Teal's?"
    a: "JobSync has one: its Chrome extension saves the posting you are viewing in one click. Dossier has none; you paste a job posting into it, or find postings with its job search once you add a job source such as JSearch, Adzuna or FreeHire."
  - q: "Should I choose Dossier or JobSync?"
    a: "Choose Dossier for a tailored resume and cover letter for every job, written only from facts in your profile, for one person. Choose JobSync for a Chrome extension like Teal's, interviews, contacts and a question bank in the same tracker, scheduled job searches, and an account for each person."
  - q: "Do I need to pay for AI with Dossier or JobSync?"
    a: "Only if you choose a hosted AI provider. Dossier works with a local model through Ollama or LM Studio at no cost, or with OpenAI, Anthropic or Mistral using your own API key. JobSync works with Ollama and other local servers, or with OpenAI, DeepSeek, Gemini or OpenRouter using your own key. A hosted provider bills its usage separately from a ChatGPT Plus or Claude Pro subscription."
  - q: "Will Dossier invent experience on my resume?"
    a: "No. Dossier's drafts use only facts from your profile, and requirements it cannot match are shown as gaps instead of being made up. This is on by default."
---

Teal is an online job search tool that combines a job application tracker, an AI resume builder and a job matcher that compares your resume with a posting, with a Chrome extension for saving jobs as you browse.

People look for an alternative because Teal limits its AI features on the free plan and keeps your career history and applications on its service. Dossier does the same track, match and tailor loop on your own server, with no plan or limits, and with a local AI model nothing about your job search leaves it. It is built for a single job seeker and has no browser extension. JobSync has a Chrome extension like Teal's, tracks interviews and contacts alongside applications, and gives each person their own account.
