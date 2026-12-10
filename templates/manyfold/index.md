---
tagline: Your own 3D model library to sort, preview and print STL files.
category: files-photos
alternativeTo: [thingiverse]
ease: some-setup
easeNote: Create the admin account, add your first library, then upload models or point it at the files you already have.
license: AGPL-3.0-only
goodFor: Makers, makerspaces and print farms with a growing pile of 3D-print files
features:
  - title: Turn folders into a library
    text: Manyfold scans your model files, or archives you upload, and groups them into models you can browse and search.
  - title: Preview in 3D
    text: Spin a model around in the browser before you print it, for STL, 3MF, OBJ, STEP and many other formats.
  - title: Sort by creator, tag and collection
    text: Keep notes, sources, tags and lists on every model, and link remixes to the designs they came from.
  - title: Spot problems
    text: Manyfold flags duplicates, missing details and files saved in wasteful formats.
  - title: Import from model sites
    text: Pull in a model's name, description, tags and pictures from Thingiverse, MyMiniFactory and Cults3D.
  - title: Slice and print
    text: Slice a file for printing and send it to a printer through OctoPrint or Moonraker.
  - title: Share with others
    text: Give each person their own account and role, make chosen models public, or share them on Mastodon and the Fediverse.
switching:
  gain:
    - Every file you download or design sits in one private library you control
    - Your models stay available even if a site removes them or changes its rules
    - No ads, and no account on someone else's service
    - Folders on disk can be tidied automatically from your tags and details
  different:
    - Manyfold has no public catalogue or audience; it organises the files you already have
    - Printables models can't be imported, only Thingiverse, MyMiniFactory and Cults3D details
    - Rendering previews of a big library takes server time, and preview images start switched off
    - Manyfold is still young and changes quickly, so keep a backup of your files
faq:
  - q: Is Manyfold free?
    a: Yes. Manyfold is free, open-source software under the AGPL-3.0 licence, with no paid edition; it is funded by donations and grants. You pay only for your server and its storage.
  - q: Is Manyfold a good alternative to Thingiverse?
    a: Yes, if you want your own library rather than a public site. Manyfold keeps every model you've downloaded or designed in one searchable place with 3D previews, and can share chosen models publicly. It has no big public catalogue or audience like Thingiverse, so it works best alongside the sites you find models on.
  - q: Can I import my models from Thingiverse?
    a: Partly. From Thingiverse, Manyfold imports the model's name, description, tags, pictures and public files, and it can bring in creators and collections. MyMiniFactory and Cults3D work too, for details and pictures.
  - q: Which 3D file formats does Manyfold support?
    a: Manyfold handles the common 3D-printing formats, including STL, 3MF, OBJ, STEP, glTF and PLY, and recognises files from Blender, FreeCAD, Fusion and SolidWorks. How well a file previews depends on its format.
  - q: How do I sign in to Manyfold the first time?
    a: The first person to open Manyfold's web address becomes the administrator and is asked straight away to set an email, a username and a strong password, so open it right after setup. Weak passwords are rejected. Everyone after that has to sign in with an account.
  - q: Can Manyfold send models to my 3D printer?
    a: Yes. Manyfold can slice a file for printing and send it to printers run by OctoPrint or Moonraker, so you can go from your library to the printer without downloading files first.
  - q: How do I back up self-hosted Manyfold?
    a: "Back up Manyfold's models volume (manyfold-models), which holds your model files, its PostgreSQL volume (manyfold-db-data), which holds your libraries, tags, collections and accounts, and its plugins volume (manyfold-plugins), and keep a copy of the SECRET_KEY_BASE and DB_PASSWORD variables. The Redis volume (manyfold-redis-data) holds only working data. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/model-library.webp
    alt: "Manyfold's Models page: a grid of 3D-printable models with grey rendered previews, including a cable organiser, desk phone stand, drawer knob, gasket ring, hex key holder and lamp shade, each with its creator and Open, like and menu buttons, a sidebar with actions and tags, and a top bar with Models, Creators, Collections, Add content, Scan and search"
    caption: "The model library: every model with a rendered preview, its creator and quick actions."
  - src: screenshots/model-file.webp
    alt: "A model file page in Manyfold: a large rendered preview of a plant pot, with file details (plant_pot.stl, 110 KB, 92 × 92 × 76), a Download button, a Slice file for printing option and a Problems panel noting an inefficient format"
    caption: "One model file with its preview, size and dimensions, slicing, and any problems Manyfold found."
---

Manyfold is a free, open-source, self-hosted 3D model library: it gathers your 3D-printing files (STL, 3MF, OBJ, STEP and more) into one searchable collection with previews, so you no longer depend on [Thingiverse](/alternatives/thingiverse/) or a folder of downloads to find a model. Point it at folders you already have, or upload files and archives, and it sorts them into models.

You can tag models, group them by creator and collection, keep notes and sources, link remixes to their originals, and spin any model around in 3D before printing. Manyfold also flags duplicates and wasteful file formats and can tidy your folders on disk. A makerspace, for example, could keep every member's print files in one library, give each person an account, and send a chosen file straight to the printer.

Manyfold imports model details from Thingiverse, MyMiniFactory and Cults3D, sends files to printers through OctoPrint or Moonraker, and can share public models on Mastodon and the Fediverse. It runs in the browser, with no phone apps.

Cloudgate installs Manyfold on your server with its database, turns on accounts so everyone signs in, and gives it a secure web address. The first person to open that address sets up the admin account. Preview images are switched off at first; turn on 3D Renders under File Derivatives in Manyfold's settings.
