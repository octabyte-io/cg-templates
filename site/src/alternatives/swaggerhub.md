---
apps:
  scalar:
    fit: "Publishes the same OpenAPI or Swagger file as interactive docs with a Test button, code samples and search, and can show several APIs on one page. It has no editor, versioning, team review or access control, so you write and update the file in your code or another editor."
    import: yes
moving: |
  Export each API definition from SwaggerHub as JSON or YAML. Give the web address of one during setup, or put the files in the app's docs folder and restart the app to show them all, with a switcher between them. Keep designing and editing the files in your code repository or editor, and make sure the published docs read the latest version. Test requests are sent from the reader's browser, so your API must allow cross-origin requests from the docs address.
faq:
  - q: "Does Scalar read Swagger 2.0 files?"
    a: "Yes. It reads Swagger 2.0, OpenAPI 3 and AsyncAPI files, in JSON or YAML, from a web address or from its docs folder."
  - q: "Can Scalar replace SwaggerHub's editor?"
    a: "No. Scalar shows docs; it does not edit, version or review API definitions. Many teams generate the OpenAPI file from their API code or keep it in Git, and point Scalar at it."
  - q: "Can I show several APIs in one place?"
    a: "Yes. List more than one API file, or put them all in the docs folder, and readers switch between them."
---

SwaggerHub is SmartBear's hosted platform for API design and documentation: teams write OpenAPI definitions in its editor, version and review them together, and publish docs from them, with prices per user. SmartBear now sells it under the Swagger brand, as Swagger Studio and Swagger Portal.

Teams look for an alternative when they only need to publish docs, not design APIs in a shared editor, and don't want to pay per user for that. Scalar API Reference does the publishing on your own server, from the file you already have.
