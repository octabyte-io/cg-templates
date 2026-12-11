---
app: wavelog
vs: ham-radio-deluxe
vsUrl: https://www.hamradiodeluxe.com/
title: "Wavelog vs Ham Radio Deluxe: logbook compared"
description: "Wavelog vs Ham Radio Deluxe: a free, self-hosted web logbook against a paid Windows suite. Compare price, QSL sync, rig control and moving your log."
lede: "Wavelog or Ham Radio Deluxe comes down to the logbook against the whole station: Wavelog is a free, open-source logbook on your own server that opens in any browser, while Ham Radio Deluxe is a paid Windows suite with a logbook, rig control, digital modes, rotor control and satellite tracking. Wavelog suits operators and club stations who want one shared log anywhere. Ham Radio Deluxe suits operators who want every shack program from one vendor on one Windows computer."
checked: 2026-12
glance:
  - label: Price
    app: "Free; you pay only for the server"
    vs: "$99.95 perpetual licence with 12 months of new features and support; renewals $49.95 a year, optional"
  - label: Hosting
    app: "On your own server, a Raspberry Pi or rented web space; open it in any browser"
    vs: "Installed on a Windows computer"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: Devices
    app: "Any browser on Windows, Mac, Linux or a phone; WLGate helper for Windows, Mac and Linux"
    vs: "Windows, any version Microsoft still supports"
  - label: QSL and log sync
    app: "LoTW, eQSL, QRZ.com, Club Log, HRDlog and QO-100 Dx Club"
    vs: "LoTW, eQSL, QRZ Logbook, Club Log and HRDLog.net"
  - label: Rig control and digital modes
    app: "Frequency and mode from the radio and WSJT-X logging through WLGate (needs FLrig or Hamlib); no digital-mode program"
    vs: "Full rig control, the DM780 digital-modes program and WSJT-X logging"
  - label: Rotor and satellites
    app: "No rotor control; satellite tools in the logbook"
    vs: "Rotator Control and Satellite Tracking modules"
  - label: Club stations
    app: "Several operators and stations in one shared log, each with their own sign-in"
    vs: "A logbook on the Windows computer it runs on; export selected entries as ADIF to update logs on other computers"
chooseApp:
  - "You want your logbook free, with no licence or yearly renewal to pay."
  - "You log from more than one computer, a Mac, Linux or a phone, and want one log in the browser on all of them."
  - "You run a club station and want several operators in one shared log, each contact kept under the right operator."
  - "You want your contacts on your own server, in open-source software (MIT) you can read."
  - "You mainly need logging, QSL sync, award tracking, maps and a contest logger."
chooseVs:
  - "You want rig control, digital modes, rotor control and satellite tracking in one suite from one vendor, not just a logbook."
  - "You use DM780 for digital modes; Wavelog has no digital-mode program of its own."
  - "You want vendor technical support: a Ham Radio Deluxe licence includes 12 months of it, renewable each year."
  - "Your station runs from one Windows computer and you would rather not look after a server."
moving: "In Ham Radio Deluxe's Logbook, choose Logbook > File > Export, pick ADIF, choose the field set and export all entries. In Wavelog, open ADIF Import / Export from the user menu, choose the station location the contacts belong to and import the .adi file. Check a few contacts and your award totals, then connect your LoTW, eQSL, QRZ.com and Club Log accounts in Wavelog so new contacts upload from there. Wavelog does not download contacts from those services that are not already in your log, so import your full log first. To log from the radio and WSJT-X, install the free WLGate helper on your shack computer. Ham Radio Deluxe's rig, rotor, DM780 and satellite settings do not carry over; keep Ham Radio Deluxe for those if you use them."
faq:
  - q: Is Wavelog better than Ham Radio Deluxe?
    a: "Wavelog is better than Ham Radio Deluxe for a free logbook you can open in any browser and share with a club. Ham Radio Deluxe is better if you want rig control, digital modes, rotor control and satellite tracking in one paid Windows suite."
  - q: Is Wavelog free?
    a: "Yes. Wavelog is free and open source under the MIT licence, made as a non-commercial project, while Ham Radio Deluxe is a paid licence. To run Wavelog you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Ham Radio Deluxe cost?
    a: "As of December 2026, Ham Radio Deluxe's store lists a perpetual licence at $99.95 with 12 months of new features and support, and a 12-month renewal at $49.95. Renewals are optional: the software keeps working after support ends. Wavelog has no licence fee."
  - q: Can I import my Ham Radio Deluxe log into Wavelog?
    a: "Yes. Export your Ham Radio Deluxe logbook as an ADIF file and import it with Wavelog's ADIF import, choosing the station location the contacts belong to. Rig, rotor and digital-mode settings from Ham Radio Deluxe do not move to Wavelog."
  - q: Can Wavelog control my radio like Ham Radio Deluxe?
    a: "Partly. Wavelog's free WLGate helper sends the radio's frequency and mode to Wavelog and logs from WSJT-X, using FLrig or Hamlib. Ham Radio Deluxe has full rig control, rotor control and the DM780 digital-modes program, which Wavelog does not."
  - q: Does Ham Radio Deluxe run on a Mac?
    a: "Ham Radio Deluxe is a Windows program, made for the Windows versions Microsoft still supports. Wavelog runs on a server and opens in any browser, so you can log from a Mac, Linux, Windows or a phone."
sources:
  - title: Ham Radio Deluxe
    url: https://www.hamradiodeluxe.com/
  - title: Ham Radio Deluxe perpetual licence (store)
    url: https://www.hamradiodeluxe.com/buy/HRDPSL.html
  - title: Ham Radio Deluxe new features and support renewal (store)
    url: https://www.hamradiodeluxe.com/buy/HRDSMA.html
  - title: Ham Radio Deluxe features
    url: https://www.hamradiodeluxe.com/features/
  - title: Ham Radio Deluxe, exporting log files
    url: https://support.hamradiodeluxe.com/support/solutions/articles/51000052695
  - title: Wavelog
    url: https://www.wavelog.org/
  - title: Wavelog ADIF import and export
    url: https://docs.wavelog.org/user-guide/logbook/adif-import-export/
  - title: Wavelog source code
    url: https://github.com/wavelog/wavelog
---

### Wavelog and Ham Radio Deluxe pricing

As of December 2026, Ham Radio Deluxe's own store lists:

- **Perpetual licence**: $99.95, with 12 months of new features and support. It is not a subscription.
- **New features and support renewal**: $49.95 for another 12 months, also offered with yearly automatic renewal.

Renewals are optional. Without one, the software keeps working, but you stop getting new versions and technical support. A 30-day trial needs no credit card.

Wavelog has no licence fee, edition or renewal. It is a non-profit, open-source project under the MIT licence. Your cost is the server it runs on, and a small one is enough: Wavelog runs on a Raspberry Pi.

### Hosting: a Windows computer or your own server

Ham Radio Deluxe is a Windows program, installed on the computer in your shack. Its store page asks for any Windows version Microsoft still supports, 2 GB of memory and 250 MB of disk.

Wavelog is a web application. It runs on a server, rented web space or a Raspberry Pi, and you open it in any browser on Windows, Mac, Linux or a phone. Your log is in one place, so you can log from home, from a portable station or from a friend's shack. The trade-off is that you look after the server, its updates and its backups.

### Logging, QSL sync and awards

Both are full logbooks. Ham Radio Deluxe's Logbook uploads contacts to LoTW, eQSL, HRDLog.net, Club Log and QRZ Logbook, looks up callsigns in QRZ, tracks awards and logs FT8 and FT4 contacts from WSJT-X and JTAlert.

Wavelog logs contacts in the browser with callbook lookups and your previous contacts beside the form. It syncs with LoTW, eQSL, QRZ.com, Club Log, HRDlog and QO-100 Dx Club, checks more than 20 awards against your log, draws maps you can share and shows statistics. It also has a DX cluster with filters, a contest logger with Cabrillo export, and pages for scanned paper QSL cards.

### Rig control, digital modes and the rest of the shack

This is where Ham Radio Deluxe does more. It is a suite of five programs: Rig Control, Logbook, the DM780 digital-modes program, Rotator Control and Satellite Tracking.

Wavelog is only the logbook. Its free WLGate helper for Windows, Mac and Linux sends your radio's frequency and mode to Wavelog and logs contacts from WSJT-X, but it needs FLrig or Hamlib running to talk to the radio. For digital modes you use a separate program such as WSJT-X, and Wavelog has no rotor control.

### Club stations and several operators

Wavelog is built for sharing one log. A club station can give each operator their own sign-in on shared stations, and every contact stays under the operator who made it. The contest logger works for a multi-operator team.

Ham Radio Deluxe's logbook lives on the Windows computer it is installed on. For standalone logbooks on several computers, its guide suggests exporting selected entries as ADIF to update the others.
