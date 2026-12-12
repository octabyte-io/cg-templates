---
tagline: Automatic subtitle translation for your Radarr and Sonarr library.
category: media
ease: some-setup
easeNote: Finish the first-run setup right away, then connect your own Radarr or Sonarr and choose a translation service, such as DeepL with your own key or a LibreTranslate you run.
license: AGPL-3.0-only
goodFor: Home media servers with Radarr and Sonarr that need subtitles in a language subtitle sites don't offer
features:
  - title: Translate a whole library automatically
    text: Lingarr lists the films and series Radarr and Sonarr know about, finds the subtitles next to each video and translates them into your languages.
  - title: Choose your translation service
    text: Use a self-hosted LibreTranslate, a local AI model through Ollama or any OpenAI-compatible service, or your own key for DeepL, OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI, Google or Microsoft.
  - title: Fall back when a service fails
    text: Set a main translation service and backups that Lingarr tries in order if the first one doesn't answer.
  - title: Run on a schedule or on new downloads
    text: Translate on a timetable in your own time zone, or as soon as Radarr or Sonarr adds a new film or episode.
  - title: Pick titles and languages
    text: Include or leave out each film and series, set a delay before translating, and order the source and target languages you prefer.
  - title: Use subtitles inside the video file
    text: Lingarr can pull text subtitle tracks out of a video before translating them; picture-based subtitles (PGS) are skipped.
  - title: Follow the queue and the numbers
    text: See every translation's status, retry failed ones, and check how many lines, files and characters each service translated.
faq:
  - q: Is Lingarr free?
    a: Yes, Lingarr is free and open source under the AGPL-3.0 licence, with no paid edition. LibreTranslate and local AI models cost nothing to use; DeepL, OpenAI, Anthropic and other paid services need your own account and key, billed by them.
  - q: Do I need Radarr or Sonarr to use Lingarr?
    a: Yes, in practice. Lingarr learns about your films and series from Radarr and Sonarr and must see the same media files they do. It also has a web API for translating single files, but it doesn't find or download subtitles itself. This catalogue has no Radarr or Sonarr template, so Lingarr is for people who already run them.
  - q: How do I sign in to Lingarr the first time?
    a: Open Lingarr's web address and finish its welcome setup, which asks whether to turn on login and creates the first user with a username and password. There is no default login, and until that setup is done the app is open to whoever reaches it first, so finish it right after install.
  - q: Which translation services does Lingarr work with?
    a: Lingarr works with LibreTranslate, local AI models through Ollama or any OpenAI-compatible service, DeepL, OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI, Google, Bing, Yandex and Microsoft. LibreTranslate isn't included in this template; deploy it from the catalogue or use another service.
  - q: What is the difference between Lingarr and Bazarr?
    a: Bazarr finds and downloads subtitles from subtitle sites, while Lingarr translates the subtitles you already have into other languages. The two can work side by side, with Bazarr fetching a subtitle and Lingarr translating it.
  - q: Can Lingarr translate subtitles inside the video file?
    a: Yes, for text subtitles. Lingarr can extract embedded SRT or ASS tracks first, downloading a helper of about 220 MB the first time; picture-based subtitles such as PGS can't be translated.
  - q: How do I back up self-hosted Lingarr?
    a: "Back up Lingarr's database volume (lingarr-db-data), which holds your translation queue and history, and its config volume (lingarr-config), which holds its settings and encryption keys, and keep a copy of the DB_PASSWORD and DB_ROOT_PASSWORD variables. The movie and TV volumes (lingarr-movies and lingarr-tv) hold your media and its subtitles. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/movies.webp
    alt: "Lingarr's Movies page listing films with the subtitle languages each already has as EN, NL and DE badges, an Include toggle and a Delay field for every film, and search, Translate multiple, Include All, Exclude All and sort controls"
    caption: "See which subtitles each film has and choose what Lingarr translates."
  - src: screenshots/translations.webp
    alt: "Lingarr's Translations queue showing each request's title, its source and target languages such as English to Dutch, German, French and Spanish, a Completed or Interrupted status, the completion date, and buttons to view, retry or remove it"
    caption: "Follow every translation and retry the ones that stopped."
  - src: screenshots/dashboard.webp
    alt: "Lingarr's Dashboard with a Media Overview of movies and TV shows and how many are translated, Translation Activity counting lines, files and characters translated per service such as LibreTranslate and LocalAI, and the subtitles available per language"
    caption: "The dashboard sums up what has been translated, by service and language."
  - src: screenshots/translation-services.webp
    alt: "Lingarr's Settings, Services page with LibreTranslate as the primary translation service, an Add service button for fallbacks, address and API key fields, and Translation Request settings for timeout, retries and delay"
    caption: "Pick a main translation service and the backups to try if it fails."
---

Lingarr is a free, open-source, self-hosted subtitle translator for films and series managed by Radarr and Sonarr: it translates the subtitle files you already have into the languages you want, automatically. It replaces copying subtitle files into DeepL or Google Translate by hand, one episode at a time.

You choose the translation service: a LibreTranslate you run yourself, a local AI model through Ollama, or your own key for DeepL, OpenAI, Anthropic, Gemini and others, with backups to try if one fails. Lingarr then works through your library on a schedule or as soon as Radarr or Sonarr adds something new. A family that watches in Dutch, for example, could have every new episode's English subtitle translated into Dutch overnight, ready on the TV the next day.

Lingarr needs Radarr or Sonarr, which aren't in this catalogue, and must see the same media files. It doesn't find subtitles itself; Bazarr does that, and the two can work side by side. Machine translation quality depends on the service you pick.

Cloudgate installs Lingarr on a server Cloudgate provides or one you connect and gives it a secure web address. Finish its welcome setup right after install, then connect Radarr or Sonarr in its settings.
