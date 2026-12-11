---
apps:
  manyfold:
    fit: "Keeps your own library of 3D-print files, STL, 3MF, OBJ, STEP and many more, with rendered previews, an interactive 3D viewer, tags, creators and collections, and checks for duplicates and missing details. It imports a model's name, description, tags, images and public files from Thingiverse, can share models publicly and across the Fediverse, and sends files to OctoPrint or Moonraker printers. It has no public catalogue or audience of its own, so it is where you keep models rather than where you find new ones."
    import: partly
moving: |
  Start with the files you already have: in Manyfold, add a library, then upload your downloaded and designed models, single files or whole archives, and it scans them into models. To bring a model over from Thingiverse with its details, use Manyfold's Thingiverse import, which fetches the name, description, tags, images and public files; creators and collections can be imported too. Preview images are off at first: turn on 3D renders in Settings, under File Derivatives, and give a large library time to render. Then sort models by creator, collection and tag, and mark the ones you want others to see as public. Keep your Thingiverse account for finding new models.
faq:
  - q: "Is there a self-hosted version of Thingiverse?"
    a: "Not from Thingiverse itself, but Manyfold does the library side of Thingiverse on your own server: it stores your 3D-print files with previews, a 3D viewer, tags and collections, and can make chosen models public. It has no shared public catalogue, so you still find new models on public sites."
  - q: "Can Manyfold import models from Thingiverse?"
    a: "Partly. Manyfold imports a model's name, description, tags, images and public files from Thingiverse, and can import creators and collections too. It does not copy your Thingiverse account itself."
  - q: "Can I share models publicly with Manyfold, like on Thingiverse?"
    a: "Yes. Each model can be private or public, and with federation turned on people can follow your models from Mastodon and other Fediverse apps. It has no audience like Thingiverse's, so fewer people will come across them."
  - q: "Does Manyfold work with Printables, MyMiniFactory and Cults3D?"
    a: "Partly. It imports details and images from MyMiniFactory and Cults3D, but not their files yet. Printables is not among its integrations, so download those files and upload them yourself."
  - q: "Can Manyfold show STL files in 3D?"
    a: "Yes. It opens STL, 3MF, OBJ, STEP, glTF and many other formats in an interactive 3D viewer in the browser, and renders preview images for every model once 3D renders are turned on in its settings."
  - q: "Can a makerspace or print farm share one Manyfold library?"
    a: "Yes. Cloudgate sets Manyfold up with sign-in accounts, and each person gets a role with its own permissions, so a group can keep one library and choose which models are private or public."
cost: "Yes. Manyfold is free and open source under the AGPL-3.0 licence, with no paid edition; it is funded by donations and grants. Thingiverse is free to use too, so what you pay for is the server that keeps your library. To run it you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
---

Thingiverse is a public website, run by MyMiniFactory since it bought the site from UltiMaker in February 2026, for sharing 3D-printable models. Anyone can browse and download its huge catalogue for free, designers upload their models there to share them, and the site is paid for by ads.

People look for an alternative not to save money but to own their library. Models you downloaded or designed end up scattered across folders, and on a public site the ads, the layout and what stays listed are not up to you. A self-hosted Manyfold gathers those files into one searchable library on your own server, with previews, tags and collections, for you, a makerspace or a print farm, and shares only what you choose. Many people keep using Thingiverse to discover new models and keep the ones they print in Manyfold.
