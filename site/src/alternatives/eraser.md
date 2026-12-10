---
apps:
  next-ai-draw-io:
    fit: "Does what Eraser's AI diagramming does: describe a flowchart, cloud architecture, ER, sequence or BPMN diagram in a sentence, or upload a screenshot, sketch, PDF or text file, and the AI draws it, then changes it when you ask. The result is a normal draw.io diagram you also edit by hand, with AWS, Azure, GCP and Kubernetes icons. It has no docs, diagram-as-code, comments or real-time collaboration, and diagrams stay in each person's browser until saved as .drawio files."
    import: no
moving: |
  Next AI Draw.io cannot open Eraser files. Export the diagrams you want to keep from Eraser as PNG or SVG, then upload each picture and ask the AI to redraw it, or describe the diagram again in a sentence; check the result and fix details by hand or by chat. Before anyone draws, add an AI provider key, either in each person's settings or once for everyone in the admin panel, and set access codes first if you add a key for everyone, so strangers cannot spend it. Save finished diagrams as .drawio files in a folder your team shares.
faq:
  - q: "Is there an open-source alternative to Eraser's DiagramGPT?"
    a: "Yes. Next AI Draw.io is open source under the Apache 2.0 licence and turns a sentence, a screenshot or a sketch into a draw.io diagram, using the AI provider or local model you choose."
  - q: "Which AI model does Next AI Draw.io need?"
    a: "Any of 25 providers, including OpenAI, Anthropic, Google, Azure OpenAI, AWS Bedrock and DeepSeek, or a local model through Ollama or any OpenAI-compatible server. Capable models give better diagrams; small models tend to draw broken ones."
  - q: "Can several people work on the same diagram like in Eraser?"
    a: "Not at the same time. Next AI Draw.io has no accounts or real-time collaboration; each person's diagrams stay in their browser, so share .drawio files to work together."
cost: "Yes. Next AI Draw.io is free and open source under the Apache 2.0 licence, with no plans, credits or fee per member. The AI drafting uses an AI provider you choose, which bills its own usage unless you run a local model. To run it you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
---

Eraser is a diagramming and docs tool for engineering teams: it draws architecture, flow and sequence diagrams from text with its AI (known as DiagramGPT) or from diagram-as-code, next to documents the team writes together.

Teams look for an alternative because Eraser's free plan includes only a few AI credits and its paid plans are priced per member. Next AI Draw.io drafts the same kinds of diagrams from a sentence or a picture on your own server, with the AI provider you choose and no member fees, and the diagrams stay ordinary draw.io files you can keep editing.
