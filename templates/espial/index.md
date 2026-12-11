---
tagline: A self-hosted bookmark manager in the plain style of Pinboard.
category: reading
alternativeTo: [pinboard]
ease: easy
easeNote: Sign in as admin with the password Cloudgate generates; other accounts are added from the app's command line, because Espial has no sign-up page.
license: AGPL-3.0-or-later
goodFor: People and small teams who want a plain, Pinboard-style list of public and private links
features:
  - title: Save from any page
    text: Drag the bookmarklet to your browser's bar, then click it on any page to save the link with its title and the text you selected.
  - title: Tag, star and read later
    text: Give each link tags and notes, star the ones that matter, and mark pages to come back to later.
  - title: Keep links private or public
    text: Every link is private or public; public ones appear on your own page, and one setting makes a whole account private.
  - title: Find links again
    text: Search your links, filter by tag, unread, starred or private, and sort by date, title or web address.
  - title: Write notes
    text: Keep short notes, written in plain text or Markdown, in their own list next to your bookmarks.
  - title: Bring your bookmarks with you
    text: Import a Pinboard export, Firefox bookmarks or the standard browser bookmarks file, and export them again whenever you like.
  - title: Several people, one server
    text: Each person gets their own account and bookmark list, in one of 14 interface languages.
switching:
  gain:
    - Free and open source under the AGPL, with no subscription
    - Your bookmarks and notes stay on your own server
    - The same simple list, tags and fields you know from Pinboard
    - Your Pinboard export imports in one step
  different:
    - The look is plainer and more dated than most bookmark apps
    - No copies of saved pages in this setup, and search covers your own fields, not page text
    - A bookmarklet instead of browser extensions, an Android share app and no iPhone app
    - New accounts are added from the command line, not from an admin screen
faq:
  - q: Is Espial free?
    a: Yes, Espial is free and open source under the AGPL-3.0-or-later licence, with no paid edition and no locked features. You pay only for the server it runs on.
  - q: Is Espial a good alternative to Pinboard?
    a: Yes, Espial is one of the closest self-hosted matches to Pinboard. It has the same plain list of links with tags, notes, a read-later flag and public or private bookmarks, and it imports Pinboard's JSON export. It does not keep copies of saved pages in this setup.
  - q: How do I sign in to Espial the first time?
    a: "Cloudgate creates an account named admin when Espial first starts. Sign in at your Espial address with the username admin and the password Cloudgate generated, shown on the app's variables page. Espial has no sign-up page, so more accounts are added from the stack's shell with ./migration createuser --userName NAME --userPassword PASSWORD ([open a shell](https://cloudgate.octabyte.io/docs/guide/compose-stacks#read-a-containers-logs-and-open-a-shell))."
  - q: Can I import my bookmarks from Pinboard or my browser?
    a: Yes, Espial imports Pinboard's JSON export, Firefox's JSON backup and the standard bookmarks HTML file that browsers save, from Settings, Import / Export. The same page exports your bookmarks as Pinboard-style JSON or HTML, and your notes as JSON.
  - q: Can other people see my bookmarks?
    a: Only the ones you make public. Each account has a page at /u:yourname that lists its public bookmarks, while private ones show only to you. You can make new bookmarks private by default, or turn on Privacy Lock to keep the whole account private.
  - q: Is there an Espial app for phones?
    a: Partly. There is an Android app, espial-share-android, that saves links from Android's Share menu, but no iPhone app. On any phone you can use Espial in the browser.
  - q: How do I back up self-hosted Espial?
    a: "Back up Espial's one volume, espial-data, which holds the database with every account, bookmark and note. Keep a copy of the ADMIN_PASSWORD, SESSION_KEY_A and SESSION_KEY_B variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/bookmarks.webp
    alt: "The Espial bookmark list for an account named harborbakery in the light theme: links to add a URL or a note, filters for all, private, public, unread, untagged and starred, sorting by time, URL, title or tag count, an RSS link and a search box, then saved links such as 'Stollen - Wikipedia' tagged recipes and holidays, a private supplier link shaded grey, an unread link in orange with 'mark as read', and a starred holiday poster link"
    caption: "Your bookmarks with tags and notes; private links are shaded and unread ones are orange."
  - src: screenshots/add-bookmark.webp
    alt: "The small Espial window the bookmarklet opens, with the URL and title of a Wikipedia page about croissants filled in, a fetch button for the title, a description reading 'Shaping notes for Saturday', an empty tags field, private and read later checkboxes and an 'add bookmark' button"
    caption: "The bookmarklet saves the page you are on, with its title and the text you selected."
  - src: screenshots/dark-mode.webp
    alt: "The same Espial bookmark list in dark mode, with the Top Tags cloud open showing tags such as allergens, bread, coffee, recipes, suppliers and training"
    caption: "Dark mode, with the tag cloud of your most used tags."
  - src: screenshots/import-export.webp
    alt: "Espial's Import / Export settings: export links for Bookmarks (JSON), Bookmarks (Netscape HTML) and Notes (JSON), and file pickers to import Espial or Pinboard JSON, Firefox JSON, Netscape HTML bookmarks and notes"
    caption: "Import a Pinboard or browser export, and export your bookmarks at any time."
---

Espial is a free, open-source, self-hosted bookmark manager and Pinboard alternative: you save links with tags and notes, mark them private or public, and keep a list of pages to read later. Its plain, text-first list looks and works much like Pinboard, and it imports your Pinboard export, so moving over takes one file.

You save a page with the bookmarklet in your browser's bar, which fills in the address, the title and any text you selected. Search, tag filters and a starred list help you find links again, and a separate notes list holds short notes in plain text or Markdown. Each person has their own account, and their public bookmarks appear on a page others can visit. A small bakery, for example, could keep recipes, supplier price lists and food-labelling rules under tags such as recipes or suppliers, keep the supplier links private, and share the public recipe list with new staff.

Espial works in any browser, has a dark mode and 14 interface languages, and there is an Android app for saving links from the Share menu.

Cloudgate installs Espial on a server Cloudgate provides or one you connect and gives it a secure web address. Sign in as admin with the password Cloudgate generates. Your bookmarks stay on your server.
