---
apps:
  drawio:
    fit: "Draws the same kinds of diagrams as Lucidchart, from flowcharts and org charts to network, cloud and UML diagrams, with large shape libraries and templates, and it imports Lucidchart files. Lucidchart has real-time collaboration, comments and a shared team workspace, which self-hosted draw.io does not; here each person saves diagrams to their own device."
    import: partly
  next-ai-draw-io:
    fit: "Drafts flowcharts, cloud architecture, ER, sequence and BPMN diagrams from a sentence, a screenshot or a sketch, much like Lucid AI, on a real draw.io canvas you then edit by hand or by chat, with every AI change kept as a version you can undo. It needs an AI provider of your choice, including local models, and has no real-time co-editing, team workspace or import of Lucidchart files: diagrams stay in each person's browser until saved as .drawio files."
    import: no
moving: |
  Export your diagrams from Lucidchart, for example as Visio .vsdx files, and open them with draw.io's import, which also reads Lucidchart and Gliffy files. Check each diagram after the import, since some shapes may look different. Save the diagrams as .drawio files in a shared folder your team already uses, because the self-hosted editor stores nothing on the server.

  Next AI Draw.io has no Lucidchart import: ask the AI to redraw a diagram from a screenshot of it, or open a .drawio file you converted with draw.io. Before anyone draws, add an AI provider key, either in each person's settings or once for everyone in the admin panel, and set access codes first if you add a key for everyone.
cost: "draw.io and Next AI Draw.io are free and open source under the Apache 2.0 licence, with no plans or fee per user. draw.io's makers call its server version a test version for evaluating draw.io, and say a paid production version is available for production use. Next AI Draw.io's AI drafting uses an AI provider you choose, which bills its own usage unless you run a local model. To run it you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
faq:
  - q: "Can several people edit the same diagram in draw.io?"
    a: "Not at the same time. This version of draw.io has no real-time co-editing, so share the .drawio file and take turns."
  - q: "Does draw.io have templates?"
    a: "Yes. draw.io includes templates for flowcharts, business diagrams, networks, software, cloud architecture, wireframes and UML."
  - q: "Can draw.io import Lucidchart diagrams?"
    a: "Yes. draw.io imports Lucidchart files, as well as Visio .vsdx and Gliffy files, so export your diagrams from Lucidchart and open them with draw.io's import. Check each diagram afterwards, since some shapes may look different."
  - q: "Is there an open-source alternative to Lucid AI?"
    a: "Yes. Next AI Draw.io draws a diagram on a draw.io canvas from a sentence, a screenshot or a sketch, and changes it when you ask in a chat, using the AI provider or local model you choose. You then keep editing it by hand like any draw.io diagram."
---

Lucidchart, from Lucid Software, is an online diagramming app for flowcharts, process maps, org charts and technical diagrams, with real-time collaboration and a shared workspace for teams.

Teams look for an alternative because Lucidchart sells its team plans per user and keeps every diagram in its cloud. draw.io draws the same diagrams in the browser on your own server, with no plans or user fees, and your diagrams stay as files you keep. Next AI Draw.io adds what Lucid AI does, drafting diagrams from a sentence or a picture, with the AI provider you choose.
