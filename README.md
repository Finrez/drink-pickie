# PiCKiE — homepage redesign proposal

A single-file homepage concept for [drinkpickie.com](https://drinkpickie.com), built from PiCKiE's own copy, label data, products and photos.

**Live preview:** {{URL}}

![OG preview](og/og-preview.gif)

## Concept

**Pick your personality, then read the label.** PiCKiE already sells its three flavors as personalities ("For the serious pickle lover", "For the pickle curious", "For the sweet-heat lover"). The hero turns that into the page itself: the three flavor names are a giant typographic index, and picking one floods the screen in that flavor's color and swaps the bottle card. The rest of the page proves it with PiCKiE's strongest, most buried asset: the real nutrition labels.

### Brand read & positioning
- **Who:** a full 12 oz drinkable pickle juice with all five electrolytes, three flavors, a mascot (Pick), a loud punny voice ("It's okay to be PiCKiE", "Not a shot. A sipper.").
- **Peers:** The Pickle Juice Company (clinical cramp science), Fast Pickle (3 oz shots), Claussen Just the Brine, Brine Brothers. Category default = athletic green + cramp claims + a shot bottle on white.
- **Positioning:** *The pickle drink you pick like a personality, not a remedy you shoot: lead with the three characters and the full 12 oz, then let the real label do the proving.*
- **Right for this brand:** big rounded type, flavor colors that take over the screen, the ink outline + hard shadow device, real numbers, Pick. **Wrong:** clinical whites, cramp claims, stock athletes, neon gradients, countdown banners.
- **Brand tier: Keep.** The wordmark, lime/cream/ink palette and the outlined hard-shadow cards carry over. Type is consolidated from four families (Fredoka, Space Grotesk, DM Sans, Poppins) to two: **Fredoka** (display, matches the rounded wordmark) and **DM Sans** (body).

### Composition
- **Hero archetype:** index as hero. Three oversized flavor names as an accessible tablist; the bottle card (client photo in an ink-outlined, tilted card with a "12 oz / not a shot" sticker) overlaps the line ends. Phones lead with the bottle card, then the list.
- **Page structure:** a long single scroll where every section has a different composition: hero index → full-bleed 12 oz ruler on ink → comparison ledger → offset filmstrip on lemon → single oversized "500+" fact with Pick → speech-bubble reviews on mango → fridge + pack builder → FAQ index.
- **Grid:** 1240px max, asymmetric 7/5 and 5/7 splits, filmstrip bleeding off the right edge.
- Why: the content is three characters + hard numbers, so the page alternates between personality (color, type, Pick) and proof (ruler, ledger, prices).

## Audit summary (live site, Dec 2026)
1. **Link previews show a tiny logo.** Every page shares the same 444×482 logo icon as `og:image`; there's no `og:title`, `og:description` or Twitter card on the homepage, so shared links look broken.
2. **No meta description and no structured data on the homepage.** Google writes its own snippet; no Organization, Product or FAQ markup.
3. **There's no way to contact the brand.** The "FAQS" page lives at `/pages/contact` but has no email, phone or form; `info@drinkpickie.com` only appears inside the privacy and refund policies.
4. **The FAQ is out of date:** "Both PiCKiE flavors" lists ingredients for Dill and Lemonade only; Spicy Mango is missing.
5. **Two blogs:** "Pickle juice, decoded" → `/blogs/news` and "Blog"/"PiCKiE Journal" → `/blogs/pickle-juice`. The "Learn" parent is `href="#"`.
6. **Two H1s** on the homepage (an empty logo H1 plus the hero headline).
7. **Shipping thresholds conflict:** the header says free shipping at $45; a product page banner has shown $35+ with an expired seasonal code (confirm which is current).
8. **Naming drifts:** "Dill Pickle" vs "Original Dill", "Spicy Mango" vs "Spicy Mango Pickle".
9. **Four type families** and generic numbered "01 / FLAVOR FIRST" eyebrow rows.
10. **Proof is buried:** the full label (2,000+ mg electrolytes, exact mg per mineral) and the 39-review / 95% five-star Dill rating never reach the homepage.
11. Minor: the flavor quiz is `noindex,nofollow` (fine if intended), Instagram link ends in `/#`, a "This site has limited support for your browser" notice sits in the DOM, "Powered by Shopify" badge in the footer.
12. Testimonials mention recovery and leg cramps; keep the FDA disclaimer right next to them (the redesign does).

## What's in the redesign
- Flavor index hero with arrow/Home/End keys, color flood and bottle swap; panel height reserved so nothing jumps.
- "Not a shot. A sipper." full-bleed ruler that fills to 12 oz.
- Side-by-side nutrition ledger built from the three real labels, with totals for all five electrolytes (Dill 2,230 mg · Lemonade 2,030 mg · Mango 2,095 mg, summed from the printed label values), plus full ingredient lists.
- Filmstrip of PiCKiE's own lifestyle photos, captioned with their own occasions.
- "500+" story with Pick peeking in and the founders' three beats.
- Reviews as speech bubbles with the real rating breakdowns and the FDA disclaimer beside them.
- Pick on a lime card beside the pack builder (flavor × 6/12/18/24 with real per-bottle prices, ships-free flags, subscribe 13%) that hands off to the existing Shopify product pages; Triple Threat bundle $58.99 → $56.04.
- FAQ rewritten from the site's own answers, now covering all three flavors, with the contact email.
- Mobile: own phone composition, sticky quick-links tab bar (Flavors / Label / Reviews + Shop) that rises in after load, scroll-spy states.

## Pick, the mascot
Pick is a rubber-hose-style illustration supplied by Sean (backwards "2026" cap, earbuds, fanny pack, red running shorts, sneakers, a Dill Pickle bottle and a peace sign), self-hosted in `img/` as WebP at 400 and 800 px. He appears waist-up, peeking in at the bottom of the "500+" story, and full-length on a tilted lime card beside the pack builder, where he bobs gently (off with reduced motion). He also stars in the OG video. Confirm PiCKiE is happy to adopt this version of their mascot before launch.

## Site pages (Dec 18 update)
The redesign is now a multi-page static site sharing one stylesheet (`site.css`), one script (`site.js`) and one header/footer, generated by the build scripts:

| Path | Replaces | Notes |
|---|---|---|
| `/` | homepage | flavor-index hero, label ledger, pack builder |
| `/shop/` | `/collections/all` | three flavor "shelves", Triple Threat band, PiCKLES hat |
| `/products/dill-pickle/`, `/products/pickle-lemonade/`, `/products/spicy-mango/` | product pages | photo gallery, case-size + subscribe picker, full Nutrition Facts panel, electrolyte bars, reviews stat, product FAQ, cross-sell |
| `/products/triple-threat/` | Triple Threat bundle | what's in the case, bundle FAQ |
| `/our-story/` | Our story | team photo hero, three chapters, Pick |
| `/why-pickle-juice/` | Why pickle juice | jar brine vs PiCKiE, side-by-side label ledger |
| `/recipes/` | Recipes | the four "ways" as a pinned-photo collage |
| `/journal/` | both blogs (`/blogs/pickle-juice` + `/blogs/news`) | one index; articles still open on drinkpickie.com |
| `/faq/` | FAQs at `/pages/contact` | grouped Q&A (now covering all three flavors and shipping) plus a real contact block |

Navigation: Shop · Our story · Why pickle juice · Recipes · Journal · FAQ, plus the cart. Below 1120px the burger opens a full-height menu that wipes down under the header, staggers the links in, morphs the burger into an X, locks page scroll, traps focus and closes on Escape. It also carries flavor chips and the flavor-quiz link. Checkout, cart, account, the quiz and individual articles still hand off to PiCKiE's Shopify store until the theme is installed.

## Images
All other imagery is PiCKiE's own (bottle shots, lifestyle photos), hotlinked from their Shopify CDN with width transforms and `srcset`. Move them to the new host at launch. No generated imagery was used: the brand's agency illustrations already do this job, and this build environment could not download FLORA output files.

## Pattern references (Mobbin)
- MANA Yerba Maté — color-block flavor sections; borrowed the idea of a flavor owning the whole screen color (here driven by the index instead of a grid).
- Dollar Shave Club product page — size tiles + subscribe toggle; borrowed for the pack builder.
- MANA ingredients/daily value table — a plain, legible nutrition table; pushed further into a three-flavor comparison.
- Impossible Foods FAQ — large, grouped accordion questions.
Category default to avoid: equal color-block product grid with a giant "FLAVORS" headline.

## Spacing, type & performance
Tokens on `:root` (8/12/16/24/32/48/64 + fluid section padding), body 1.65 line height, display 1.0–1.04, labels ≤ .1em tracking, 16px minimum body on phones. One rAF scroll handler drives reveals, counters, the ledger bars and tab bar scroll-spy. Animations only touch transform/opacity; reduced motion shows everything in its final state; no-JS shows everything. axe-core (WCAG 2.2 AA + best practice): 0 violations at 1440 and 390.

## Notes before launch
- Logo is traced from the live site's PNG; swap in PiCKiE's master vector.
- Confirm the free-shipping threshold ($45 vs $35) and that subscribe & save is 13% on every flavor.
- Electrolyte totals are sums of the label values; confirm the brand is comfortable showing them.
- Review stats are from the product pages (Dill 39 reviews / 95% five-star; Lemonade 25 / 84%); Spicy Mango has none yet.
- The pack builder links to product pages; wire it to Shopify variant IDs / cart permalinks in the theme.

## Files
`index.html` + page folders · `site.css` · `site.js` · `img/` (Pick artwork) · `logo.svg` · `favicon.svg` · `apple-touch-icon.png` · `icon-192.png` · `icon-512.png` · `site.webmanifest` · `og/og-video.mp4` · `og/og-image.jpg` · `og/og-preview.gif` · `og/og-video.html` (deterministic `render(t)` source).

## Social preview & metadata
`og:url` and the canonical point at **{{URL}}** until launch so Facebook/LinkedIn scrape this preview (with the 8-second 60 fps video) instead of the old site. At launch, find-and-replace `{{URL}}` with `https://drinkpickie.com` and re-run the URL through the Facebook Sharing Debugger.

## Shopify theme
`shopify-theme/` is the same design rebuilt as an Online Store 2.0 theme: 37 sections (every homepage and inner-page block is editable in the theme editor), JSON templates for home, product, the Triple Threat bundle, collection, story/why/recipes/FAQ pages, the journal blog, articles, cart, search, 404 and password, plus real cart behavior (variant + selling-plan form, AJAX add to cart with a live cart count, a cart page with a free-shipping nudge). Product nutrition, electrolytes, highlights, FAQs and flavor colors come from product metafields; `shopify-setup/metafields-seed.json` holds the values from the current labels. Setup steps are in `shopify-setup/README.md`. Theme Check: 0 errors, 4 warnings (Google Fonts links).
