# Shanti Spices — Achaar Masala Website (Repository 6)

A responsive, single-page product website for Shanti Spices, established in Jabalpur in 1972.

## Project files

- `index.html` — website content and structure
- `styles.css` — layout, visual styling, responsive behaviour and animation styling
- `script.js` — pack selection, ingredient details, WhatsApp enquiries, pointer interaction, navigation and scroll-led recipe progression
- `assets/shanti-logo.png` — original Shanti logo supplied by the business
- `assets/achaar-masala-front.webp` — original front product photograph supplied by the business
- `assets/achaar-masala-back.webp` — original back-of-pack photograph supplied by the business
- `assets/achaar-packet-isolated.png` — transparent hero cutout prepared from the supplied product photograph
- `IMAGE-CREDITS.html` — notes about the original brand assets

## Repository 6 updates

1. The contact address now links directly to the Google Maps destination supplied by the business.
2. The preparation section is text-led and contains only three recipes: mango pickle, lemon pickle and mixed vegetable pickle. The illustrated vessel, falling particles and recipe-stage graphics have been removed.
3. Recipe chapters and individual steps highlight automatically as visitors scroll. Each recipe chapter uses a coordinated, softly changing colour treatment.
4. The page background uses a continuous scroll-reactive gradient journey in the existing Shanti palette: warm ivory, botanical green, sage, saffron and muted terracotta.
5. The earlier hero, logo, ingredients explorer, product selector, WhatsApp links, wholesale form, navigation and other motion effects are retained.

## Product variants

All pack sizes use the same supplied Achaar Masala product photograph. Selecting a size updates the weight, MRP and WhatsApp enquiry:

- 100g — MRP ₹32
- 200g — MRP ₹60
- 500g — MRP ₹130

## Pickle preparation content

The mango preparation follows the quantities and sequence printed on the supplied product packaging: 1 kg cut mango pieces, 200 g mustard oil, 100 g Shanti Achaar Masala and 50 g salt. The lemon preparation includes the packet's oil-free note and its 10 g ajwain per kg guidance. The mixed vegetable section presents a home-style preparation approach, with seasoning completed in the style preferred by the household.

## Ingredient copy

Ingredient descriptions focus on common culinary roles such as flavour, aroma, colour, seasoning and the character each ingredient brings to a pickle blend. No medical or health claims are made.

## Publishing with GitHub Pages

1. Create a new public repository, for example `shanti-spices-website-6`.
2. Extract this ZIP and upload its contents directly to the repository root. Do not upload the parent folder as a nested directory.
3. Confirm `index.html`, `styles.css`, `script.js`, `.nojekyll`, `README.md`, `IMAGE-CREDITS.html` and the `assets` directory are at the root.
4. Open repository **Settings → Pages**.
5. Set Source to **Deploy from a branch**, branch `main`, folder `/(root)`, then save.
6. Wait for the GitHub Pages deployment to complete and open the published URL.

## Business contact details

- WhatsApp: +91 9630258055
- Email: shantispicesjabalpur@gmail.com
- Phone: 0761 401 2713
- Address: Shahi Naka, Gada, Jabalpur, Madhya Pradesh, India
- Google Maps: https://maps.app.goo.gl/SczPj2pJS7waLkfH8

## Motion and accessibility

GSAP and ScrollTrigger are loaded from a CDN. A native fallback keeps content visible and core interactions usable if the animation library is unavailable. Reduced-motion preferences are respected. A live internet connection is required for CDN-hosted fonts and animation libraries.


## Repository 6 mobile improvements
- Replaced Unicode arrow characters with CSS-drawn arrow marks to prevent emoji-style rendering on mobile.
- Reworked the hero product layout on small screens; the Achaar Masala caption is centred beneath the packet.
- Added safe-area-aware mobile spacing and touch-friendly controls.
- Added session-based scroll-position restoration after mobile tab reloads and configured GSAP ScrollTrigger to ignore mobile browser chrome resize changes.
