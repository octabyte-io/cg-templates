---
tagline: Self-hosted cocktail recipes, and which ones your bar can make now.
category: home
alternativeTo: [mixel]
ease: easy
easeNote: You create your account on the sign-up page, start a bar with the included recipes, then tick the bottles on your shelf.
license: MIT
goodFor: Home bartenders and small bars who want to know what they can mix from the bottles they have
features:
  - title: See what you can make tonight
    text: Tick the bottles and ingredients on your shelf, and one filter shows every cocktail you can mix with them.
  - title: Start with 500+ cocktails
    text: A new bar can start with over 500 cocktail recipes and 250 base ingredients, ready to search, rate and edit.
  - title: Save recipes from the web
    text: Paste a link from sites such as Punch, Imbibe, Liquor.com or Difford's Guide, check the details and add the recipe to your bar.
  - title: Know what to buy
    text: Build a shopping list from the ingredients your shelf is missing, and note substitutes for the bottles you often swap.
  - title: Cost every drink
    text: Add the price of each bottle and Bar Assistant works out what each cocktail costs to make.
  - title: Share a menu with guests
    text: Publish a bar menu at its own public link, with a QR code guests can scan from the table.
  - title: Work out the numbers
    text: Switch between ml, cl and oz, scale a recipe into a batch, and see each drink's strength.
  - title: Run several bars with a team
    text: Keep separate bars, invite members with their own roles, and make collections such as house specials.
switching:
  gain:
    - Works in any browser, on Android, iPhone and computers alike
    - Everyone in your household or bar shares the same shelf and recipes
    - No recipe packs or upgrades to buy; every feature is free
    - Export your recipes as JSON, Markdown, YAML or XML whenever you like
  different:
    - No app-store app; on a phone you add it to the home screen from the browser
    - A smaller starting library than Mixel's, though you can import more from cocktail websites
    - The AI helpers, such as recognising bottles in a photo, work only after you connect your own AI provider
    - Your Mixel bar and recipes do not move across; you tick your shelf again
faq:
  - q: Is Bar Assistant free?
    a: Yes, Bar Assistant is free and open source under the MIT licence, and every feature is included in the self-hosted version. You pay only for your server. Its makers also run an optional paid cloud version at barassistant.app.
  - q: Is Bar Assistant a good alternative to Mixel?
    a: Yes, if you want the same idea of a bar shelf that shows what you can make, in any browser and shared with others. Mixel has phone apps and a bigger recipe library; Bar Assistant has no app-store app, but includes over 500 recipes, imports more from cocktail websites and keeps everything on your own server.
  - q: How do I sign in to Bar Assistant the first time?
    a: "You create your own account, because there is no default one. Open your Bar Assistant address, choose Register and create your account with your own password, then create your first bar and choose whether to start with the included recipes. Afterwards, turn off sign-ups in the stack's Variables tab ([user guide](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)) so nobody else who finds the address can register."
  - q: Can I import cocktail recipes from websites?
    a: Yes, paste a recipe's web address and Bar Assistant reads the recipe for you, with built-in support for sites such as Punch, Imbibe, Liquor.com, Difford's Guide, Kindred Cocktails and TheCocktailDB. Other recipe websites usually work too, and you can check every ingredient before saving.
  - q: Does Bar Assistant have a phone app?
    a: No, Bar Assistant has no app-store app, but its web app is made for phones too. Add it to your home screen from the browser and it opens like an app, so you can check your shelf or a recipe behind the bar.
  - q: How do I back up self-hosted Bar Assistant?
    a: "Back up Bar Assistant's bar-assistant-data volume, which holds the database with your bars, recipes and shelf, plus every uploaded image; the search index in bar-assistant-search-data is rebuilt from it. Keep a copy of the MEILI_MASTER_KEY variable too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule."
screenshots:
  - src: screenshots/cocktails.webp
    alt: "The Bar Assistant cocktails page, with tabs for Shelf, Cocktails, Ingredients, Shopping list, Collections, Menu and Calculators, a filter sidebar with Cocktails I can make, favourites and collections, and a grid of cocktail cards with photos, star ratings and ingredients such as Bitter Mai Tai, South Slope and Tonic Rickey"
    caption: "The cocktails page: filter by what's on your shelf, a collection or a main ingredient."
    credit: { text: "Bar Assistant · MIT", url: "https://github.com/karlomikus/vue-salt-rim/blob/master/art/herov4.png" }
---

Bar Assistant is a free, open-source, self-hosted cocktail recipe manager for your home bar, and an alternative to cocktail apps such as Mixel. You tick the bottles on your shelf, and it shows every cocktail you can make with them, what to buy to make more, and what each drink costs.

A new bar can start with over 500 cocktail recipes and 250 base ingredients. You can add your own, save recipes from cocktail websites by pasting a link, rate them, write notes and group them into collections. A small cocktail bar, for example, could keep its house specials in one collection, price each drink from the cost of its bottles, and publish the menu at a public link with a QR code for the tables.

Bar Assistant is made for drinks rather than food. It lets you note substitutes for an ingredient, works out each drink's strength, switches between ml, cl and oz and scales recipes into batches. Several bars can live on one server, each with its own members.

It runs in any web browser on a computer or phone, and you can add it to your home screen like an app. Optional AI helpers can read a recipe from plain text or spot bottles in a photo of your shelf, once you connect an AI provider. Cloudgate installs Bar Assistant on your server with a secure web address, and your recipes stay with you.
