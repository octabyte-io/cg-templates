#!/usr/bin/env bash
# Writes every logo a template on this branch has ever had into <folder>, named by its
# content: <sha256>.svg or <sha256>.png (cloudgate ADR-0099).
#
# A Pages deploy replaces the whole site, so a logo that is not in the new build is gone.
# Installs on an older catalogue still ask for the logos that catalogue names, so each
# build puts them all back. Git history is the record of them: nothing else to keep.
#
# Usage, from anywhere in a full clone (fetch-depth: 0): collect-logos.sh <folder>
set -euo pipefail

out=${1:?usage: collect-logos.sh <folder>}
mkdir -p "$out"
out=$(cd "$out" && pwd)
cd "$(git rev-parse --show-toplevel)"

if [ "$(git rev-parse --is-shallow-repository)" = "true" ]; then
  echo "This clone is shallow, so old logos would be lost. Check out with fetch-depth: 0." >&2
  exit 1
fi

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

# Each commit of the branch itself against the one before it (--first-parent -m): the
# states a release could have been made from, not every draft inside a pull request.
git log --first-parent -m --format= --raw --no-abbrev --no-renames --diff-filter=AMT HEAD -- \
  'templates/*/logo.svg' 'templates/*/logo.png' |
  awk -F'\t' '{ split($1, f, " "); if (f[2] ~ /^100/) print f[4], substr($2, length($2) - 2) }' |
  sort -u > "$tmp/list"

collect() {
  git cat-file blob "$1" > "$tmp/$1.$2"
  sha=$(sha256sum "$tmp/$1.$2" | cut -d' ' -f1)
  # Named by content, so a file already there is the same file.
  mv "$tmp/$1.$2" "$out/$sha.$2"
}
export -f collect
export tmp out
xargs -P 8 -n 2 bash -euo pipefail -c 'collect "$@"' _ < "$tmp/list"

echo "$(wc -l < "$tmp/list") logos collected into $out"
