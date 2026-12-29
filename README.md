# cg-templates

The public directory of open-source apps you can deploy on [Cloudgate](https://github.com/octabyte-io/cloudgate),
and the template catalogue every Cloudgate install reads.

- [`templates/`](templates/): one folder per template.
- [`site/`](site/): the public website, built with Astro from those folders. See its README to run it.
- [`docs/plan.md`](docs/plan.md): what has been decided, and [`docs/adr/`](docs/adr/) for why.
- [`design/prototype/`](design/prototype/): the approved F3 Modern design; open its `index.html` in a browser.

## Releases

Every push to `main` that changes `templates/` publishes a new release with a `catalogue.zip`
([`.github/workflows/release.yml`](.github/workflows/release.yml)). Cloudgate installs read the newest one
from `https://github.com/octabyte-io/cg-templates/releases/latest/download/catalogue.zip`, so merging a
template is what makes it appear in every install. The zip is packed and checked with the Cloudgate CLI from npm
(`@octabyte-io/cloudgate`, the version named in the workflows). To publish again without a template change, run the Release workflow by hand
with "force".

The zip holds no logos: it names each one by its sha256, and each install fetches them from
`https://cgt.octabyte.io/logos/<sha256>.svg` (or `.png`) and keeps them. The workflow publishes them with the
website, together with every logo a template ever had on `main`, so an install on an older catalogue still
finds its own ([ADR-0004](docs/adr/0004-logos-are-published-by-hash-with-the-website-before-the-catalogue-that-names-them.md)).
The catalogue is released only after the website is deployed and every logo it names answers, about 20
minutes after the merge.

The same workflow deploys the website to GitHub Pages once Pages is turned on (Settings > Pages >
Source: GitHub Actions); until then it only builds it, and releases no catalogue. It builds for the address Pages reports, so a
custom domain set in Settings > Pages is picked up on the next run (Actions > Release > Run workflow).
