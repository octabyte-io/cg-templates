---
tagline: A self-hosted job application tracker with AI resume reviews.
category: documents
alternativeTo: [huntr, teal]
ease: some-setup
easeNote: Create your account on the sign-up page, then pick an AI provider in Settings if you want the resume and job-match tools.
license: MIT
goodFor: Job seekers who want applications, interviews, contacts and AI resume help in one private tracker
features:
  - title: Track every application
    text: Record each job with its company, dates and status, from draft to offer, and export your list as a spreadsheet file.
  - title: See your search at a glance
    text: A dashboard shows applications, time spent, daily goals and an activity calendar for the year.
  - title: Get AI help with each job
    text: Review a resume with scores, see how well it matches a posting and write a tailored cover letter, all from a chat panel.
  - title: Save jobs from your browser
    text: The Chrome extension fills in a job form from the posting you're viewing and saves it in one click.
  - title: Find new openings on a schedule
    text: Search Greenhouse, Lever and Ashby company job boards automatically and get each listing matched to your resume.
  - title: Prepare for interviews
    text: Log every hiring stage and interviewer, and keep a bank of interview questions and your answers.
  - title: Keep your contacts in one place
    text: Track recruiters, interviewers and references, linked to the jobs and companies they belong to.
  - title: Back up everything in one file
    text: Download all your data as one zip, restore it on another install, and undo an import if needed.
switching:
  gain:
    - No subscription and no limit on jobs or AI use in the app itself
    - Your resumes, applications and contacts stay on your own server
    - You choose the AI provider, including a local model
    - Each person gets a separate account on the same install
  different:
    - The AI tools need a provider you set up, and a hosted one bills you for use
    - No automatic filling of application forms
    - No importer for Huntr or Teal, so open jobs are added again
    - No phone app; you use it in a web browser
faq:
  - q: Is JobSync free?
    a: Yes, JobSync is free and open source under the MIT licence, with no paid tier. You pay for your server, and for a hosted AI provider if you choose one; a local model on your own hardware costs nothing extra.
  - q: Is JobSync a good alternative to Huntr or Teal?
    a: Yes, if you want a private job tracker on your own server. Like Huntr and Teal, JobSync tracks applications, saves postings with a Chrome extension, scores your resume against a job and writes cover letters. It does not fill in application forms for you, and it is not a full resume builder.
  - q: How do I sign in to JobSync the first time?
    a: Open your JobSync address and create an account on the sign-up page with your name, email and a password; there is no default login. Sign-up stays open, so anyone who can reach the address can make an account, though each account sees only its own jobs and resumes.
  - q: Do I need an AI provider to use JobSync?
    a: No, only for the AI tools. Tracking jobs, interviews, contacts and tasks works without one. For resume reviews, job matches and cover letters, choose a provider in Settings, such as OpenAI, Gemini, DeepSeek or OpenRouter with your own key, or a local model server that your JobSync server can reach.
  - q: Can I import my data from Huntr or Teal?
    a: No, JobSync has no importer for Huntr or Teal. You can import your current resume from a PDF or Word file, with AI sorting it into sections for you to check, and add the jobs you're still pursuing with the browser extension or by pasting each posting into the AI chat.
  - q: How do I back up self-hosted JobSync?
    a: "Back up JobSync's database volume (jobsync-db-data), which holds your jobs, resumes and contacts, and its data volume (jobsync-data) for uploaded files, and keep a copy of the ENCRYPTION_KEY variable, without which saved AI keys can't be read. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule. JobSync can also download all your data as one zip from Settings."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The JobSync dashboard in a dark theme, with buttons to add a job, automation, task, question, activity or contact, a donut chart of 14.4 hours across 7 jobs, a weekly activities bar chart, a year-long activity calendar, a monthly calendar of daily goal rings, and the AI agent panel on the right offering to add a job posting, review a resume, match a job or write a cover letter"
    caption: "The dashboard tracks your search, with the AI assistant docked on the right."
    credit:
      text: "JobSync · MIT"
      url: https://github.com/Gsync/jobsync/blob/v1.2.2/screenshots/jobsync-dashboard.png
  - src: screenshots/jobs.webp
    alt: "The JobSync Jobs list showing 115 jobs, with columns for date applied, job title, company, location, status such as Applied, Interview, Rejected or Draft, an AI match score ring for each job and the source such as Indeed, Lever or Referral, plus search, export and New Job buttons"
    caption: "Every application in one list, with its status and AI match score."
    credit:
      text: "JobSync · MIT"
      url: https://github.com/Gsync/jobsync/blob/v1.2.2/screenshots/jobsync-jobs.png
---

JobSync is a free, open-source job application tracker you can self-host, used in place of Huntr, Teal or a spreadsheet to keep every application, interview and contact in one place. It adds AI resume reviews, job match scores and cover letters, and your job search stays on your own server.

Each job gets its status, dates, timeline of interviews and the people involved. Someone applying to a dozen jobs, for example, could save each posting from Chrome in one click, ask the assistant how well their resume fits it, write a cover letter, and log each interview round and recruiter as the replies come in. JobSync can also search Greenhouse, Lever and Ashby company job boards on a schedule and bring matching openings to you.

The AI tools use a provider you choose in Settings: a hosted one such as OpenAI or Gemini with your own key, or a local model server. JobSync also works with AI assistants such as Claude Desktop, and everyone who signs up gets their own private account. It runs in a web browser, with no phone app.

Cloudgate installs JobSync on a server Cloudgate provides or one you connect, together with its database, and gives it a secure web address. Open it, create your account and start adding jobs.
