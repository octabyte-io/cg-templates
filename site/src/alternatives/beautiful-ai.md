---
apps:
  presenton:
    fit: "Generates decks from a prompt or your documents, with an outline you check first, built-in templates or your own branded PowerPoint as a template, and a drag-and-drop editor with charts, tables and an AI assistant, then exports editable PowerPoint or PDF. Beautiful.ai's smart slides rearrange themselves as you add content, and its team brand controls are more developed; in Presenton you adjust layouts by hand, connect your own AI provider, and accept that it is still in beta."
    import: partly
  banana-slides:
    fit: "Turns an idea, an outline or your documents into a deck and draws each slide as a finished design with an AI image model, from preset styles, your own template image or a style you describe, and you change a slide by typing an instruction or selecting part of it. It has no smart slides, team brand controls or personal accounts, slides are pictures whose text is editable in PowerPoint only through a beta export, and it is a release candidate."
    import: partly
moving: |
  There is no direct import from Beautiful.ai. Export the decks you want to keep as PowerPoint or PDF files. In Presenton, sign in as admin, open Settings and connect an AI provider with its API key; nothing is generated until you do. Turn your team's branded PowerPoint into a Presenton template so new decks follow your brand, and upload old exported decks as source documents when you want a new version of them. Add colleagues from the Users page, each with a private workspace.

  In Banana Slides, enter the access code Cloudgate shows you and add a Gemini or other AI provider key in Settings. Upload an image of your branded slide template as the deck's style, and rebuild old Beautiful.ai decks by exporting them as PDF and starting a new deck with PPT Renovation. Everyone shares the one access code.
cost: "Yes, both apps are free and open source: Presenton under the Apache-2.0 licence and Banana Slides under the AGPL-3.0, whose makers ask closed-source commercial users to get their permission. Neither brings AI of its own, so the AI provider you connect bills you for the text and images it generates; Banana Slides draws every slide with an image model, which costs more per deck, while Presenton can also run on a local model. To run either you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
faq:
  - q: "Does Presenton have smart slides like Beautiful.ai?"
    a: "No. Beautiful.ai's smart slides rearrange themselves as you add content, but Presenton builds slides from the template you pick, and you then move and resize elements yourself in its editor or ask its AI assistant to change a slide."
  - q: "Does Presenton have single sign-on?"
    a: "Not in the free edition of Presenton. Each person signs in with a local account that the admin adds; single sign-on, user provisioning and audit logs are in Presenton's paid Enterprise edition."
  - q: "Can Presenton export to PowerPoint like Beautiful.ai?"
    a: "Yes. Presenton exports decks as editable PowerPoint or PDF files, and it can turn your own branded PowerPoint into a template, so new decks follow your brand as they did in Beautiful.ai."
  - q: "Should I choose Presenton or Banana Slides instead of Beautiful.ai?"
    a: "Presenton for most teams, because its slides stay editable in PowerPoint and each person gets an account. Banana Slides if you want every slide drawn as a polished design you refine by asking, and can accept slides as pictures, one shared access code and a release candidate."
---

Beautiful.ai is a hosted presentation app built around smart slides, layouts that arrange themselves as you add content, with AI to draft decks, team themes and brand controls, and export to PowerPoint.

Teams look for an alternative because Beautiful.ai is priced per user, so every person who makes slides adds to the bill, and the decks live on its servers. A self-hosted Presenton drafts and edits decks on your own server with no seat price, from your own templates and the AI provider you choose. Banana Slides suits people who want each slide drawn as a finished design by an AI image model.
