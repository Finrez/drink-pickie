# PiCKiE Shopify theme: setup

An Online Store 2.0 theme built from the drink-pickie redesign. Every section is editable in the theme editor; product data comes from Shopify (variants, prices, selling plans, media) plus a few product metafields.

## 1. Upload
- Online Store → Themes → Add theme → Upload zip (`drink-pickie-theme.zip`), or `shopify theme push --unpublished --path shopify-theme` from the repo root.
- Preview it before publishing. Keep the current theme live until the steps below are done.

## 2. Product metafields (Settings → Custom data → Products)
Create these definitions (namespace `custom`), then fill them per product. `metafields-seed.json` has the exact values from the current labels for the three flavors.

| Key | Type | Used for |
|---|---|---|
| `flavor_color` | Color | page tint, shelves, menu chips |
| `personality` | Single line text | "For the serious pickle lover." |
| `highlights` | List of single line text | chips under the title |
| `ingredients` | Multi-line text | ingredients line |
| `nutrition_facts` | JSON | Nutrition Facts panel (`calories`, `serving`, `rows[{name, amount, dv, indent, bold}]`) |
| `electrolytes` | JSON | electrolyte bars + total (`[{name, mg}]`) |
| `faq` | JSON | product FAQ (`[{q, a}]`) |
| `review_count`, `review_percent` | Integer | reviews stat (leave empty for "Be the first") |

Tags: add `new` to Spicy Mango (shows "Just launched"), `bundle` to the Triple Threat (keeps it off the flavor shelves).

## 3. Templates
- Triple Threat → Theme template **product.bundle**.
- Create pages and assign templates: Our story → **page.story**, Why pickle juice → **page.why**, Recipes → **page.recipes**, FAQ (handle `faq`) → **page.faq**.
- The Journal uses the `pickle-juice` blog with **blog**. Merge the 3 posts from `/blogs/news` into it, then redirect.

## 4. Navigation
- `main-menu`: Shop (/collections/all), Our story, Why pickle juice, Recipes, Journal (/blogs/pickle-juice), FAQ (/pages/faq).
- Footer menus: Menu 1 = shop links (three flavors, Triple Threat, hat); Menu 2 = learn links.
- Theme settings → Store: pick the shop collection and the FAQ page; confirm the free-shipping threshold (4500 = $45).

## 5. Redirects (Online Store → Navigation → URL redirects)
- `/pages/contact` → `/pages/faq`
- `/blogs/news` → `/blogs/pickle-juice` (after merging)

## 6. Apps & sharing
- Subscribe & save: the product form renders the store's selling plans automatically (one-time + each plan).
- Reviews: add the review app's block to the "Product reviews" section.
- Upload the homepage share video (`og/og-video.mp4` from the repo) to Files and paste its URL in Theme settings → Social & sharing; set the share image to `og/og-image.jpg`.

## Notes
- Google Fonts (Fredoka + DM Sans) load from fonts.googleapis.com; Theme Check flags this as a remote asset (warning only).
- Theme Check: 0 errors, 4 warnings (the font links).
