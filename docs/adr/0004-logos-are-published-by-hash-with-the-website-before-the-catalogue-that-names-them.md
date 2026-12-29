# 4. Logos are published by hash with the website, before the catalogue that names them

Status: accepted

## Context

`catalogue.zip` reached Cloudgate's 10 MiB cap, most of it logos. Cloudgate's ADR-0099 takes them out: a
format-3 catalogue names each logo by its sha256, size and type, and every install fetches
`https://cgt.octabyte.io/logos/<sha256>.svg` (or `.png`) once and keeps it. Installs hold catalogues of
different ages, so a published logo must never go away. But a GitHub Pages deploy replaces the whole
site: a file missing from the new build is gone.

## Decision

- **Git history is the record of old logos.** Every site build adds each logo a template has had in any
  state of `main` (`.github/scripts/collect-logos.sh`), named by its hash, beside the ones
  `cloudgate template pack` writes for the catalogue being released.
- **The website is deployed first, the catalogue released after.** Installs fetch the logos as soon as
  they read a new catalogue, so the release waits until every logo it names is live with the right type,
  size and hash (`.github/scripts/check-live-logos.mjs`).
- **A changed CLI version is a reason to release**, as changed templates are, since it can change the
  catalogue's format.

## Alternatives considered

- **A branch or release that stores the logos.** A second copy to push to and keep in step; history
  already holds every one.
- **Copying the live site's `logos/` into each build.** One bad deploy would lose logos for good.

## Consequences

- History on `main` must not be rewritten, and the site job needs a full clone.
- A template goes live about 20 minutes after its merge, not one: the website build comes first, and a
  failed build or deploy holds the catalogue back too.
- All logos ever on `main` were 13 MB in December 2026, against Pages' 1 GB limit for a site.
