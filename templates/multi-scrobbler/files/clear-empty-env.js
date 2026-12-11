// Loaded before multi-scrobbler starts (node --require, see docker-compose.yml).
//
// multi-scrobbler turns on a source or client as soon as any variable with its
// prefix (SPOTIFY_, JELLYFIN_, PLEX_, LASTFM_, LZ_, MALOJA_) exists, even an
// empty one. Cloudgate passes every optional setting, filled in or not, so this
// removes the empty ones and gives each component that is used the ID
// multi-scrobbler requires.
const env = process.env;

for (const key of Object.keys(env)) {
  if (env[key] === '') delete env[key];
}

for (const prefix of ['SPOTIFY', 'JELLYFIN', 'PLEX', 'LASTFM', 'LZ', 'MALOJA']) {
  const used = Object.keys(env).some((key) => key.startsWith(`${prefix}_`));
  if (used && !env[`${prefix}_ID`]) env[`${prefix}_ID`] = prefix.toLowerCase();
}
