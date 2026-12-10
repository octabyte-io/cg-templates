---
tagline: A simple self-hosted login page in front of your web apps.
title: "Tinyauth: simple login page for self-hosted apps"
category: security
ease: some-setup
easeNote: Sign in as admin with the password Cloudgate creates, then add a forward-auth rule on the web proxy in front of each app you want to protect.
license: AGPL-3.0-only
goodFor: Home labs and small teams that want one simple login in front of apps on their own subdomains, without a full identity server
features:
  - title: A login in front of any app
    text: Apps that have no sign-in of their own get Tinyauth's login page first, when your Traefik, Caddy or Nginx proxy asks Tinyauth before letting a visitor through.
  - title: Sign in once for all your subdomains
    text: One sign-in covers every protected app on the same domain, such as files.example.com and wiki.example.com.
  - title: Two-step codes
    text: Each user can add a code from an authenticator app as a second step after the password.
  - title: Google, GitHub or your own provider
    text: Let people sign in with Google, GitHub or another OAuth or OpenID Connect account, and allow only the email addresses or domains you list.
  - title: Use your existing directory
    text: Tinyauth can check users and groups against an LDAP directory, such as LLDAP.
  - title: Decide who opens what
    text: Rules per app say which users or groups may open it, and can allow or block IP addresses or leave some paths open.
  - title: A "Sign in with" provider
    text: Apps that support OpenID Connect can use Tinyauth as their "Sign in with" account.
  - title: Very light
    text: Tinyauth is one small program that uses only a few megabytes of memory.
faq:
  - q: Is Tinyauth free?
    a: Yes. Tinyauth is free, open-source software under the AGPL-3.0 licence, with no paid edition and no fee per user. You pay only for your server.
  - q: How do I sign in to Tinyauth the first time?
    a: Sign in to Tinyauth as admin with the password Cloudgate generated, shown on the app's variables page. You then see a page saying you are logged in; Tinyauth has no admin screen beyond that.
  - q: How do I put Tinyauth in front of my apps?
    a: Add a forward-auth rule to Tinyauth on the reverse proxy in front of each app, pointing at Tinyauth's address followed by /api/auth/traefik, /api/auth/caddy or /api/auth/nginx. The apps must be on subdomains of the same domain as Tinyauth, such as auth.example.com and files.example.com. Cloudgate's own proxy does not add these rules, so this works for apps behind a proxy you control.
  - q: How do I add users or Google and GitHub sign-in?
    a: Tinyauth adds users and outside sign-ins through its settings, followed by a restart. Each extra user is a line with a name and a password hash in Tinyauth's users file, made with its own user create command; Google, GitHub, other OpenID Connect providers and LDAP are turned on in Tinyauth's settings. There is no admin screen and no password reset by email.
  - q: What is the difference between Tinyauth, Authelia and authentik?
    a: Tinyauth is the smallest and simplest of the three, set up through a few settings, with password, two-step code, Google, GitHub and LDAP sign-in. Authelia adds passkeys, security keys and password reset by email; authentik adds a full admin screen, SAML and many more ways to connect apps, but needs a larger server.
  - q: Is Tinyauth a good alternative to Cloudflare Access?
    a: Partly. Tinyauth does the same core job, a login page in front of your own web apps, on your own server and for free. Unlike Cloudflare Access, it has no device checks, no worldwide network in front of your apps and no admin screen, and it needs a web proxy you control.
  - q: How do I back up self-hosted Tinyauth?
    a: Back up its one data volume (tinyauth-data), which holds the users file, the sessions database and the keys Tinyauth signs logins with, and keep a copy of the ADMIN_PASSWORD variable and any other Tinyauth settings you add. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together.
screenshots:
  - src: screenshots/login.webp
    alt: "The Tinyauth login page: a dark card titled Tinyauth, Welcome back, login with, offering GitHub and Google buttons, then username and password fields, a Forgot your password link and a Login button, over a photo of a misty pine forest"
    caption: "The login page people see before they reach a protected app."
    credit:
      text: "Tinyauth · AGPL-3.0"
      url: https://github.com/tinyauthapp/tinyauth/blob/main/assets/screenshot.png
  - src: screenshots/signed-in.webp
    alt: "Tinyauth after signing in: a white card titled Logout saying You are currently logged in as maria, with a Logout button, over the misty forest background"
    caption: "After signing in, one login covers every protected app on your domain."
---

Self-hosted Tinyauth is a simple login page for the web apps you run yourself, and a free alternative to Cloudflare Access for putting a sign-in in front of internal tools. Your web proxy asks Tinyauth before letting each visitor through, so even apps with no login of their own are protected, and one sign-in covers every app on the same domain.

People sign in with a username and password, with an optional code from an authenticator app, or with Google, GitHub, another OpenID Connect account or an LDAP directory. Rules per app decide who may open what. A small design studio could put its file browser and internal wiki behind one login that only its team's Google accounts can pass.

Tinyauth is much smaller than Authelia or authentik. It has no admin screen: users, outside sign-ins and rules are changed in its settings, followed by a restart, and there is no password reset by email. It works with Traefik, Caddy and Nginx, including Nginx Proxy Manager, and can be the "Sign in with" account for apps that support OpenID Connect.

Cloudgate installs Tinyauth with a secure web address and creates a user called admin with a generated password. You then add a forward-auth rule on the proxy in front of each app you want to protect.
