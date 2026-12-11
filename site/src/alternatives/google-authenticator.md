---
apps:
  twofauth:
    fit: "Shows the same codes as Google Authenticator, in any phone or computer browser and in extensions for Chrome and Firefox, and imports Google Authenticator's export QR codes, every account in each code at once. It adds groups, favourites, sign-in with a security key, several users, and codes a colleague can generate without seeing the secret. It has no phone app and needs your server reachable when you sign in somewhere."
    import: yes
moving: |
  Open your 2FAuth address followed by /register straight after setup and create your account; the first account becomes the administrator. In Google Authenticator on your phone, open the menu, choose Transfer accounts, then Export accounts, and select the accounts to move; it shows one or more QR codes. In 2FAuth, open the import page, choose Google Authenticator and scan or upload each QR code, and 2FAuth adds every account in it.

  Check a few codes against their websites before you remove anything from your phone. Then add a security key as a second way into 2FAuth, and back up its data volume and the APP_KEY variable, because your codes now depend on them.
faq:
  - q: "Can I import my Google Authenticator codes into 2FAuth?"
    a: "Yes. Export your accounts from Google Authenticator as QR codes, under Transfer accounts, and 2FAuth reads every account in each code. It also imports Aegis, 2FAS and Ente Auth exports."
  - q: "What if I lose my phone?"
    a: "Your codes are safe in 2FAuth, because they live on your server, not on the phone: sign in from any other browser. Google Authenticator brings codes back on a new phone only if you turned on sync with your Google account."
  - q: "Can I use 2FAuth on my phone like Google Authenticator?"
    a: "Yes, in your phone's browser rather than an app: 2FAuth is a web app that fits a phone screen. On a computer, which Google Authenticator does not cover, open it in any browser or use its Chrome and Firefox extensions."
  - q: "Does 2FAuth work offline like Google Authenticator?"
    a: "No. Google Authenticator makes codes on the phone with no connection, while 2FAuth needs your server reachable to show a code. Keep the recovery codes each website gives you, and back up 2FAuth's data volume and its APP_KEY."
---

Google Authenticator is Google's free authenticator app for phones: it shows the six-digit codes websites ask for when you sign in. It can sync your accounts to your Google account; without that, the codes live only on the phone.

People look for an alternative because codes kept on one phone are lost with it, while syncing puts the keys to every account in a Google account, and the app has no version for a computer. A self-hosted 2FAuth keeps your two-factor accounts on your own server, shows their codes in any browser on a phone or computer, and imports your Google Authenticator accounts from its export QR codes.
