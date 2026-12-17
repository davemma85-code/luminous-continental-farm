# Luminous Continental Farm Ltd — Website

A responsive multi-page website concept for Luminous Continental Farm Ltd, built with plain HTML, CSS and JavaScript.

## Pages
- `index.html` — Home / overview
- `about.html` — About the farm, story and operating principles
- `livestock.html` — Broilers, layers, turkeys, pigs, rabbits and cattle
- `aquaculture.html` — Catfish ponds, hatchery and nursery
- `crops.html` — Plantain, banana and cassava
- `infrastructure.html` — Facilities and indicative capacity overview
- `contact.html` — Contact information placeholders and enquiry form

## Open in VS Code
1. Extract the ZIP.
2. Open the `luminous-continental-farm` folder in VS Code.
3. Open `index.html` in a browser, or use the **Live Server** extension.
4. Shared styling is in `css/style.css`; shared interactions are in `js/main.js`.
5. The supplied SVG logo is preserved in `assets/logo.svg`.

## Before publishing — important
The website is a polished first design pass, not a verified company profile. Replace all placeholders and verify every factual claim with the farm owner:
- Add the official phone number, WhatsApp number, email address and exact farm location.
- Confirm the capacity figures and whether they refer to designed facility capacity or current stock.
- Add real farm photography, including actual ponds, hatchery, poultry houses, layer cages, piggery, rabbitry, cattle and crop fields.
- Confirm the preferred business enquiries and any products/services the farm wants to promote.
- Connect the enquiry form to a real backend or add the farm's email address in `js/main.js`. The current form uses a `mailto:` hand-off and is not a database-backed form.
- Add privacy policy, terms, social links and any required regulatory/company details before launch.

## Image replacement guide
The current design uses remote Unsplash image URLs as temporary visual placeholders. Replace them with approved farm photos for the most authentic result. Search for the image URLs in `css/style.css` and replace each with a local path such as `url("../assets/images/ponds.jpg")`.

### Suggested Google AI / image-generation prompts
Use these as starting prompts for authentic, realistic supporting visuals. Keep the farm's actual facilities and animal breeds consistent with real photographs where possible.

1. **Homepage hero / aerial farm:** "Photorealistic cinematic aerial wide-angle photograph of a large modern integrated agricultural farm in southwestern Nigeria, expansive green tropical farmland, poultry farm buildings, aquaculture ponds, plantain and banana cultivation visible in the landscape, warm late-afternoon natural light, premium corporate agricultural annual-report photography, realistic, no text, no logos, 16:9."
2. **Poultry:** "Photorealistic professional documentary photograph inside a clean, spacious, well-ventilated commercial broiler poultry house in Nigeria, healthy white broiler chickens on clean litter, visible feeders and drinkers, natural balanced lighting, hygienic and orderly, no people posing, no text, 4:3."
3. **Layer cage system:** "Photorealistic close wide shot of a well-maintained commercial layer housing system with engineered feed and water lines and egg collection arrangement, healthy laying hens, clean farm environment, accurate practical agricultural equipment, no text, 4:3."
4. **Turkey:** "Photorealistic group of healthy farm-raised turkeys in a spacious clean covered poultry pen, natural daylight, documentary agricultural photography, realistic proportions, no text, 4:3."
5. **Catfish ponds:** "Photorealistic wide view of several large deep in-ground rectangular earthen aquaculture ponds on a professionally managed Nigerian catfish farm, pond banks, water surface, practical farm infrastructure, tropical greenery, bright natural daylight, no text, 16:9."
6. **Hatchery / nursery:** "Photorealistic working African catfish hatchery and fingerling nursery, rows of clean water tanks, aeration lines and practical aquaculture equipment, clear water, professional agricultural documentary photography, no text, 4:3."
7. **Piggery:** "Photorealistic clean modern piggery facility with healthy pigs in spacious well-managed pens, proper flooring and feeding equipment, hygienic natural environment, documentary farm photography, no text, 4:3."
8. **Rabbitry:** "Photorealistic well-organised rabbitry with healthy rabbits in clean purpose-built cages, practical feed and water containers, good ventilation and natural lighting, no text, 4:3."
9. **Cattle:** "Photorealistic healthy cattle and rams on a well-managed tropical farm paddock in Nigeria, green pasture, natural light, realistic breeds and proportions, no text, 4:3."
10. **Crops:** "Photorealistic tropical Nigerian farm plantation with rows of healthy plantain and banana plants, broad green leaves, rich soil, warm natural daylight, professional agricultural editorial photography, no text, 16:9."
11. **Cassava:** "Photorealistic cassava cultivation field in southwestern Nigeria, healthy cassava plants in neat rows, rich red-brown soil, natural daylight, documentary agriculture photography, no text, 16:9."
12. **Infrastructure detail:** "Photorealistic close wide photograph of a large agricultural facility with practical water storage, feed storage and farm utility infrastructure, clean organised grounds, tropical Nigerian setting, premium corporate documentary photography, no text, 16:9."

## Brand direction
- Deep forest green: `#10291f`
- Secondary green: `#183b2b`
- Warm harvest gold: `#e8a317`
- Soft cream: `#f4f2e9`
- Typography: Barlow Condensed for display headings, DM Sans for body, Manrope for supporting headings.
- The supplied SVG logo contains its own sun-rise animation. It is used directly in the header and footer; keep the SVG intact for the animation to remain.

## Notes
- Google Fonts and the temporary Unsplash images require an internet connection.
- The website respects `prefers-reduced-motion` for visitors who have requested reduced animation.
- This is a front-end static website. It does not include a CMS, inventory system, database or admin dashboard.


## Expanded business pathways
- `products.html` is an enquiry catalogue covering the farm's stated production categories. It does not claim live inventory, pricing or immediate availability.
- `partnerships.html` supports buyer, distributor, institutional, supplier, strategic-collaboration and investor enquiries. Investor wording is introductory and is not a public investment offer.
- Product and partnership enquiry links prefill the contact form's enquiry category.

## Before launch
Replace illustrative imagery with approved farm photographs; confirm product availability, prices, delivery coverage and order quantities; add official phone, WhatsApp, email and address details; and connect the enquiry form to a real backend or verified email endpoint. The current form prepares an email in the visitor's email app once the official address is configured in `js/main.js`.

## Recent maintenance updates

- The home-page hero copy is visible on initial load; it no longer depends on a reveal class that was not being activated.
- The footer uses `assets/logo-footer.svg`, a dedicated light wordmark that keeps the original green-and-gold emblem intact.
- The sunrise and ray animations in the logo now use a slower, smoother easing curve and respect reduced-motion preferences.
- HTML pages and the shared stylesheet have been reformatted with consistent indentation and readable section structure.

## Main code locations

- `index.html` — home page content and layout.
- Other `.html` files — individual pages for the farm, operations, produce, facilities, partnerships and contact.
- `css/style.css` — shared colours, typography, layout, responsive rules and animations.
- `js/main.js` — mobile navigation, reveal effects, capacity counters and contact-form behaviour.
- `assets/logo.svg` — primary header logo.
- `assets/logo-footer.svg` — footer-specific logo variant for the dark background.


## Version 4 layout and motion refinements

- Tightened the editorial grids used by the story and operation-introduction sections so their small section labels sit closer to the main content.
- Standardised vertical spacing across content sections and adjusted the tablet/mobile layouts to stack cleanly.
- Replaced the broken About-page vision image reference with a valid agricultural landscape image.
- Changed scroll reveals to animate individual content blocks with a more noticeable, smoother lift-and-focus effect instead of hiding entire sections.
- Added reduced-motion support for visitors who prefer less animation.


## Responsive and browser zoom update

Version 5 adds fluid, content-led hero heights and typography, earlier tablet navigation, and safeguards for narrow browser viewports caused by zooming. The layouts are designed to reflow without clipping hero descriptions or buttons.
