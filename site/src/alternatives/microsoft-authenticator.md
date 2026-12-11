---
apps:
  twofauth:
    fit: "Shows the same six-digit codes as Microsoft Authenticator for your two-factor accounts, in any phone or computer browser and in extensions for Chrome and Firefox, with groups, sign-in with a security key, and codes a colleague can generate without seeing the secret. It cannot approve Microsoft's tap-to-approve sign-in notifications, has no phone app, and cannot import from Microsoft Authenticator."
    import: no
moving: |
  Microsoft Authenticator has no export, so each account moves by hand. Open your 2FAuth address followed by /register straight after setup and create your account; the first account becomes the administrator. Then, one website at a time, sign in, open its two-factor settings, set up a new authenticator app, and scan the QR code it shows with 2FAuth. For a Microsoft account, choose to use a different authenticator app in its security settings. Check that 2FAuth's code works and save the website's recovery codes before you remove that account from Microsoft Authenticator.

  Add a security key as a second way into 2FAuth, and back up its data volume and the APP_KEY variable, because your codes now depend on them.
faq:
  - q: "Can 2FAuth approve Microsoft sign-in notifications?"
    a: "No. 2FAuth shows six-digit codes; it cannot approve Microsoft's sign-in notifications or passwordless phone sign-in. A personal Microsoft account can use a code from another authenticator app instead, and a work account can where the organisation allows it."
  - q: "Can I move my accounts from Microsoft Authenticator to 2FAuth?"
    a: "Not by import. Microsoft Authenticator has no export, so set up two-factor sign-in again on each website and scan the new QR code with 2FAuth."
  - q: "Does 2FAuth have a phone app like Microsoft Authenticator?"
    a: "No. 2FAuth runs in your phone's browser and fits its screen, so there are no notifications to tap. On a computer, which Microsoft Authenticator does not cover, open it in any browser or use its Chrome and Firefox extensions."
  - q: "What if my 2FAuth server is down when I need a code?"
    a: "You can't get a code until the server is back, because 2FAuth keeps your accounts there and not on the phone. Save the recovery codes each website gives you, and back up 2FAuth's data volume and its APP_KEY so you can restore it."
---

Microsoft Authenticator is Microsoft's free authenticator app for phones: it shows the six-digit codes websites ask for when you sign in, and approves sign-ins to Microsoft and many work accounts with a tap on a notification. It backs your accounts up to your Microsoft account.

People look for an alternative because it has no export, its backup restores only onto the same kind of phone, iPhone to iPhone or Android to Android, and it has no version for a computer. A self-hosted 2FAuth keeps your code-based accounts on your own server and shows them in any browser on a phone or computer. It does not replace the tap-to-approve sign-ins: for Microsoft and work accounts, use a code from 2FAuth where the account allows another authenticator app, or keep Microsoft Authenticator for those.
