---
tagline: Translate and review your app's text on your own server.
category: documents
alternativeTo: [lokalise, crowdin, phrase, transifex]
ease: some-setup
easeNote: You sign in with the admin password your browser asks for and your email address, create a project with its languages, then upload your app's translation files or have a developer connect them once with Accent's command-line tool.
license: BSD-3-Clause
goodFor: Small product and agency teams who want translators to review app text, with no seat limit
features:
  - title: Keep your app's text in one place
    text: Upload the translation files your app already uses, in 15 formats such as JSON, gettext, Android, iOS .strings, XLIFF and Rails YAML, and download every language back.
  - title: Review every string before it ships
    text: Each translation stays "to review" until a reviewer approves it, and the dashboard shows how much of each language is done.
  - title: Catch changes to the original text
    text: When a developer changes the source wording, the matching translations are flagged for review, and edits your translators made are not overwritten.
  - title: Talk about a string where it lives
    text: Every string has its own comment thread, so translators and developers settle questions about wording in one place.
  - title: Translate faster with machine translation
    text: Connect Google Translate or DeepL to fill in a string, a whole file or every new string, and add an OpenAI key for an AI assistant that rewrites or corrects text.
  - title: Spot mistakes automatically
    text: Checks flag missing placeholders, extra spaces, wrong ellipses and, if you turn it on, spelling.
  - title: See who changed what
    text: A full history shows every change by person and date, and you can roll an action back.
  - title: Fit it into your developers' routine
    text: A command-line tool and ready-made GitHub Actions workflows send new text to Accent and bring finished translations back as a pull request.
switching:
  gain:
    - No price per seat or per string, and no paid edition
    - Your unreleased app text stays on your own server
    - A simple review flow that flags translations when the original wording changes
    - Comments and a full history on every string
  different:
    - No translation memory, glossary or screenshots to show translators where text appears
    - Fewer file formats than Lokalise or Crowdin, and no direct link to your Git repository; a developer syncs files with the command-line tool
    - Your Lokalise or Crowdin project does not move across; you bring the translation files, not the history or comments
    - No passwords of its own; for a team you add a sign-in provider such as Google, Microsoft or GitHub
faq:
  - q: Is Accent free?
    a: Yes, Accent is free and open source under the BSD 3-Clause licence, with no paid edition and no limit on people, projects or strings. You pay only for your server, plus any machine translation service you choose to connect.
  - q: Is Accent a good alternative to Lokalise?
    a: Yes, for keeping your app's translation files in one place, reviewing every string and syncing files from your code. Accent has no translation memory, glossary or screenshots, so a team that relies on those in Lokalise may prefer Weblate or Tolgee.
  - q: How do I sign in to Accent the first time?
    a: "Your browser first asks for a username and password: the username is admin and the password is ADMIN_PASSWORD on the Variables tab. Then type your email address on Accent's sign-in page, with no password, and Accent creates your account. Everyone you invite signs in the same way, with that shared password and their own email; for separate passwords, add a sign-in provider such as Google, Microsoft, GitHub or GitLab."
  - q: Which file formats does Accent support?
    a: Accent reads and writes 15 formats, including JSON, Simple JSON, Go i18n JSON, ES6 modules, Rails YAML, gettext PO, Apple .strings, Android XML, XLIFF 1.2, Java properties, Laravel and plain PHP arrays, RESX and CSV.
  - q: Can I move my translations from Lokalise or Crowdin to Accent?
    a: Partly. Export your keys and languages from Lokalise or Crowdin in a format Accent reads, such as JSON or XLIFF, then upload the main language and add each translation. Translation memory, comments and history stay behind.
  - q: Does Accent have machine translation?
    a: Yes, Accent can use Google Translate or DeepL with your own key to translate a string, a file or every new string as it arrives. An optional OpenAI key adds an AI assistant for rewriting and correcting text; each service bills you for its own use.
  - q: How do I back up self-hosted Accent?
    a: "Back up Accent's one database volume (accent-db-data), which holds your projects, strings, comments and history, and keep a copy of two variables: MACHINE_TRANSLATIONS_VAULT_KEY, which unlocks the machine translation keys saved in Accent, and ADMIN_PASSWORD, the password your browser asks for before Accent opens. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The Accent dashboard for a bakery website project, showing 68.52 % of 54 strings reviewed, English at 100 %, French at 88.89 % and Spanish at 16.67 %, Sync, Add translations and Export buttons, and a list of the latest activities"
    caption: "The project dashboard: how much of each language is reviewed, and what changed last."
  - src: screenshots/strings.webp
    alt: "The Accent list of French strings for the bakery website, each key such as menu.breads or footer.hours with its French text, one tagged In Review, To Translate and 2 Comments"
    caption: "All strings in one language, with what still needs review or translation."
  - src: screenshots/translation-editor.webp
    alt: "Editing one French string in Accent: a note that the {{count}} placeholder needs no translation, the French text in an editor with Update text and Update and mark as reviewed buttons, and the English and Spanish versions beside it"
    caption: "Edit and approve a translation with the other languages beside it."
  - src: screenshots/conversation.webp
    alt: "The Conversation tab of a string in Accent, with two comments discussing whether to translate loyalty stamps as tampons or points, and a box to leave a comment"
    caption: "Each string has its own comment thread."
---

Accent is an open-source, self-hosted translation management tool, a free alternative to Lokalise, Crowdin and Phrase for teams that translate an app or website. Your developers send the app's translation files to Accent, translators and reviewers work on the text in a simple web interface, and the finished files go back into the app.

Every translation waits for review, and when someone changes the original wording, Accent flags the translations that need another look. A bakery with an ordering website, for example, can have a French-speaking employee review the new menu labels and checkout text before they go live, ask questions in a comment on each string, and see at a glance that French is 89 % done while Spanish has barely started.

Accent works with the file formats most apps already use, including JSON, gettext, Android, iOS and Rails files, and can call Google Translate, DeepL or OpenAI with your own keys. Your developers connect it with a command-line tool or a GitHub Actions workflow. There is no phone app; it runs in any browser, in light or dark mode.

Cloudgate installs Accent on a server Cloudgate provides or one you connect, together with the database it needs, and gives it a secure web address.
