---
app: tinyauth
vs: authelia
vsUrl: https://www.authelia.com
title: "Tinyauth vs Authelia: setup, sign-in, features"
description: "Tinyauth vs Authelia: both are free, self-hosted logins for your apps. Tinyauth is simpler with Google sign-in; Authelia adds passkeys and password reset."
lede: "Tinyauth or Authelia comes down to simplicity against features: both are free, open-source logins for the apps you host yourself, but Tinyauth is set up with a few settings and offers Google and GitHub sign-in, while Authelia adds passkeys, security keys, password reset by email and finer access rules. Tinyauth suits a home lab or small team that wants one login quickly. Authelia suits teams that want stronger two-step sign-in and more control."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition and no user limit; you pay only for the server"
    vs: "Free, with no paid edition and no user limit; you pay only for the server"
  - label: Hosting
    app: "Self-hosted; one small program using a few megabytes of memory"
    vs: "Self-hosted; light, using well under 100 MB of memory"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Open source, Apache-2.0"
  - label: Setup
    app: "A few environment variables; no admin screen and no settings file needed"
    vs: "A settings file and a users file on the server; no admin screen"
  - label: Two-step sign-in
    app: "Codes from an authenticator app"
    vs: "Authenticator app codes, security keys, passkeys and Duo push"
  - label: Sign in with Google or GitHub
    app: "Yes: Google, GitHub and other OAuth or OpenID Connect accounts, limited to emails or domains you list"
    vs: "No; signing in through another provider is on Authelia's roadmap as planned"
  - label: Users
    app: "A list in its settings or a users file, or an LDAP directory"
    vs: "A users file, or an LDAP directory such as Active Directory"
  - label: "Sign in with OpenID Connect"
    app: "OpenID Certified Basic OP; code flow only"
    vs: "OpenID Certified for several profiles, including Basic OP and Hybrid OP"
chooseApp:
  - "You want the simplest setup: Tinyauth runs from a few environment variables, with no settings file to write."
  - "You want people to sign in with their Google or GitHub account, which Authelia does not offer yet."
  - "Your apps need one login and an optional authenticator code, not passkeys or security keys."
  - "You want the lightest option: Tinyauth is one small program with no dependencies."
chooseVs:
  - "You want passkeys, security keys such as a YubiKey, or Duo push as a second step."
  - "You want people to reset a forgotten password themselves after a confirmation email."
  - "You need finer access rules, by app, user, group, path, request method or network, each with its own one-step or two-step policy."
  - "You want a longer-established project: Tinyauth is maintained by one person and warns that its settings may change between releases."
  - "Your reverse proxy is HAProxy, Skipper, Apache or IIS, which Authelia lists and Tinyauth does not."
moving: "Neither tool imports the other's users, so you set Tinyauth up by hand. Create each person again with Tinyauth's user create command, which makes the bcrypt password hash Tinyauth expects, or point Tinyauth at the same LDAP directory Authelia used. People set up their authenticator code again, and anyone who used a passkey, a security key or Duo push in Authelia moves to an authenticator code, since Tinyauth offers no other second step. For apps signed in through OpenID Connect, create a client in Tinyauth for each one with its oidc create command and enter the new client ID, secret and address in the app. Authelia's access rules become Tinyauth's per-app rules, set with Docker labels. Move one app at a time and keep Authelia running until the last one works."
faq:
  - q: Is Tinyauth better than Authelia?
    a: "Tinyauth is better than Authelia for a home lab or small team that wants one login in front of its apps with the least setup, plus Google or GitHub sign-in. Authelia is better for teams that want passkeys, security keys, password reset by email and finer access rules."
  - q: Is Tinyauth free?
    a: "Yes. Tinyauth is free and open source under the AGPL-3.0 licence, with no paid edition and no user limit, and Authelia is free too under Apache-2.0. To run Tinyauth you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Does Tinyauth support passkeys like Authelia?
    a: "No. Tinyauth's second step is a code from an authenticator app. Authelia supports authenticator codes, security keys such as a YubiKey, passkeys and Duo push, and people can sign in with a passkey instead of a password."
  - q: Can Authelia sign people in with Google or GitHub like Tinyauth?
    a: "Not yet. Authelia lists signing in through another OpenID Connect provider as planned on its roadmap. Tinyauth already lets people sign in with Google, GitHub or another OAuth or OpenID Connect account, limited to the email addresses or domains you allow."
  - q: Can I move my Authelia users to Tinyauth?
    a: "Not automatically; Tinyauth has no Authelia importer. You create each user again in Tinyauth, or connect Tinyauth to the same LDAP directory, and people set up their authenticator code again."
  - q: Can Tinyauth or Authelia put a login in front of apps on Cloudgate?
    a: "Not with Cloudgate's own proxy. Both Tinyauth and Authelia put a login in front of apps through a reverse proxy that asks them before letting each visitor through, which Cloudgate's proxy does not do. On Cloudgate, both sign people in to apps that support OpenID Connect."
sources:
  - title: Authelia on GitHub
    url: https://github.com/authelia/authelia
  - title: Authelia supported proxies
    url: https://www.authelia.com/overview/prologue/supported-proxies/
  - title: Authelia first factor
    url: https://www.authelia.com/configuration/first-factor/introduction/
  - title: Authelia storage
    url: https://www.authelia.com/configuration/storage/introduction/
  - title: Authelia roadmap
    url: https://www.authelia.com/roadmap/
  - title: Tinyauth
    url: https://tinyauth.app
  - title: Tinyauth getting started
    url: https://tinyauth.app/docs/getting-started
  - title: Tinyauth OpenID Connect
    url: https://tinyauth.app/docs/guides/oidc
  - title: Tinyauth on GitHub
    url: https://github.com/tinyauthapp/tinyauth
---

### Tinyauth and Authelia pricing

As of December 2026, both are free. Tinyauth is open source under AGPL-3.0 and Authelia under Apache-2.0. Neither sells a paid edition, and neither limits the number of users.

Your only cost is the server, and both need very little. Tinyauth is a single program with no dependencies that uses a few megabytes of memory. Authelia uses well under 100 MB, and keeps its data in SQLite, PostgreSQL or MySQL.

### Setup and day-to-day changes

Neither tool has an admin screen. Tinyauth is configured only with environment variables: the app's address, a list of users with bcrypt password hashes, and any outside sign-in or LDAP settings. Adding a user means changing that list and restarting.

Authelia keeps its settings in a configuration file and its users in a separate users file. It is more to write at first, and it gives you more to set.

### Sign-in methods

Tinyauth asks for a username and password, with an optional code from an authenticator app. It can also let people sign in with Google, GitHub or another OAuth or OpenID Connect account, and allow only the email addresses or domains you list. Both can check users against an LDAP directory.

Authelia offers more ways to confirm it's you: authenticator codes, security keys such as a YubiKey, passkeys, and Duo push if you have a Duo account. People can reset a forgotten password after a confirmation email, and repeated wrong passwords lock an account for a while. Signing in with Google or GitHub is not available yet; Authelia lists it as planned.

### Protecting apps and OpenID Connect

Both put a login in front of apps behind a reverse proxy, so apps with no sign-in of their own are protected. Tinyauth works with Traefik, Caddy, Nginx, Nginx Proxy Manager and Envoy, with access rules per app set through Docker labels. Authelia supports those and more, including HAProxy and Skipper, with rules by domain, user, group, path, request method and network.

Both are OpenID Certified "Sign in with" providers. Tinyauth covers the Basic OP profile with the code flow only. Authelia is certified for several profiles, including Basic OP and Hybrid OP. On Cloudgate, whose proxy does not ask a login service before letting visitors through, both are used this way: as the account apps sign in with through OpenID Connect.

### What Authelia has that Tinyauth lacks

- **Passkeys, security keys and Duo push** as sign-in steps.
- **Password reset by email** for people who forget their password.
- **Finer access rules**, each with a one-step or two-step policy.
- **More supported proxies**, such as HAProxy and Skipper.
