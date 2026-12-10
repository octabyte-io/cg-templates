---
apps:
  n8n:
    fit: "The closest match to Make's visual canvas. Workflows are drawn as connected blocks, with branches, loops, error paths and code steps, and AI agents are built in. It suits the same people who like Make's flexibility."
    import: no
  activepieces:
    fit: "A simpler, step-by-step builder. It covers most everyday scenarios with less to learn than Make, though very large scenarios with many routes are easier to manage in n8n."
    import: no
  automatisch:
    fit: "Best for short, linear flows. It has far fewer ready-made connections than Make and no visual canvas, so it suits small teams with simple needs."
    import: no
  node-red:
    fit: "Also a visual canvas of wired blocks, but closer to programming than Make: each step passes a message you shape with JSON and often a little JavaScript. It shines with webhooks, web APIs, MQTT and devices, and has few business-app blocks with ready account sign-in, so it suits technical users more than Make's usual audience."
    import: no
  autogpt:
    fit: "An AI-first take on automation: its AutoPilot assistant builds, runs or schedules an agent from a job you describe in a chat, and a visual block builder with over 200 integration blocks handles the details. It can import Make scenarios and convert them into agents. Its code is source-available under the PolyForm Shield licence, not open source, it needs a much bigger server than most apps here, and you bring your own AI provider keys."
    import: yes
moving: |
  Only AutoGPT can import Make scenarios, converting them into agents; in the other apps they are rebuilt by hand. n8n's canvas works the most like Make's, which makes it the easiest to rebuild in: routers become IF or Switch blocks, and iterators become loops. Rebuild the busiest scenarios first, test each one with real data, then turn the Make scenario off. Node-RED's canvas is similar too, but each module becomes a block or a short function you write, so allow more time per scenario.

  In AutoGPT, sign up with the owner email you gave at setup and add an AI provider's API key, then import your Make scenarios and check each converted agent: reconnect the app accounts it uses and run it on real data before turning the Make scenario off.
faq:
  - q: "Is n8n like Make?"
    a: "Yes. Both build automations on a visual canvas of connected blocks, with branches and loops. n8n can also run on your own server, where it has no limit on how often workflows run."
  - q: "Can I self-host Make?"
    a: "No. Make is only available as a hosted service. n8n, Activepieces, Automatisch, Node-RED and the source-available AutoGPT are the self-hosted options in this list."
  - q: "Can I import my Make scenarios into n8n?"
    a: "No. Make scenarios cannot be imported into n8n, so they are rebuilt by hand; of the apps here, only AutoGPT imports them, converting them into agents. n8n's canvas works the most like Make's: routers become IF or Switch blocks and iterators become loops."
---

Make, formerly Integromat, is a visual automation tool. You drag apps onto a canvas and join them into scenarios, with routers for branches and iterators for lists, which makes it more flexible than a simple trigger-and-action tool.

The usual reason to look elsewhere is cost as usage grows. Make's plans are priced by how much your scenarios run, so a scenario that checks for new data every few minutes, or handles long lists, uses up a plan quickly. Every record also passes through Make's servers. A self-hosted tool such as n8n gives you the same kind of canvas on your own server, for one fixed cost however often your workflows run.
