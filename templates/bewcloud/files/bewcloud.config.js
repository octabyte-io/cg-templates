// bewCloud's settings file, mounted at /app/bewcloud.config.ts (plain
// JavaScript is valid TypeScript). It reads the app's address from the
// environment so the same file works for every install. See lib/types.ts in
// bewCloud's source for every option.
const config = {
  auth: {
    // The app's own https:// address; sign-in cookies are set for it.
    baseUrl: Deno.env.get('BEWCLOUD_BASE_URL') || 'http://localhost:8000',
    // The first account can always sign up and becomes the admin. Set
    // BEWCLOUD_ALLOW_SIGNUPS to true to let other people sign up too.
    allowSignups: Deno.env.get('BEWCLOUD_ALLOW_SIGNUPS') === 'true',
    enableEmailVerification: false,
    enableForeverSignup: true,
    enableMultiFactor: true,
  },
  contacts: {
    enableCardDavServer: true,
    cardDavUrl: 'http://bewcloud-radicale:5232',
  },
  calendar: {
    enableCalDavServer: true,
    calDavUrl: 'http://bewcloud-radicale:5232',
  },
};

export default config;
