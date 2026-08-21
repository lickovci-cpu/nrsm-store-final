# NŘŠM — FINAL PRODUCTION PASS

You are taking over an EXISTING working NŘŠM streetwear e-commerce project contained in this ZIP.

## GOAL
Finish the store. Do not produce another prototype and do not redesign approved artwork.

## FIRST ACTION
Before editing anything:
1. inspect every project file and `references/` image;
2. run the current website;
3. audit the complete product dataset and rendered mobile/desktop UI;
4. identify root causes, not cosmetic symptoms.

## ABSOLUTE RULE — APPROVED ARTWORK IS LOCKED
Existing correct product artwork is source-of-truth. Treat it as `approved: true`.
Do NOT regenerate or reinterpret it. Do not change lettering, speaker stacks, skulls, slogans, composition, or artwork colors.
You may optimize/crop/position assets, add gallery/front/back metadata, or create missing garment-color mockups while preserving the exact artwork.

## COLOR RULE
BLACK / WHITE / RED / TURQUOISE mean GARMENT FABRIC COLOR only.
The artwork palette stays the same. Do not auto-tint the print to match fabric. Do not use colored overlay blobs.
For white fabric only, make the minimum contrast adjustment needed for white artwork to remain visible.

## ONE DESIGN = ONE PRODUCT
Never create separate cards like `PO SVÝM TEE / COLOR`, `PO SVÝM RED`, etc.
Use one product object with `variants.black`, `variants.white`, `variants.red`, `variants.turquoise`.
Colorways do not count as separate products.

## VISUAL DIRECTION
NŘŠM = dark premium underground streetwear / DnB / neurofunk / techno / freeparty / rave / jungle / reggaetek / sound system.
UI: black/charcoal, white, red CTA, restrained cyan. Purple only for night/psy accents.
Artwork: handstyle/tag/graffiti/marker/xerox/stencil/punk-flyer/halftone/screenprint/speaker schematics/waveform/BPM/technical labels.
Avoid generic AI skulls, random mandalas, fake text, repeated templates, sci-fi clutter.
Every product should look actually manufacturable by screen print / DTF / embroidery.

## PRESERVE THESE APPROVED FAMILIES
CORE/TAGS: NŘŠM TAG, BEZ ŘEČÍ, PO SVÝM, MIMO DOSAH, WANTED, WEMONE, SWAG, FUCK SYSTÉM, BEZ FILTRU.
HARDLINE: HARDLINE, NO MERCY, RAVE OR DIE, TVRDÝ BASY, JBMNT, BREAK THE RULES, WAREHOUSE MODE, SYSTEM FAILURE.
174/DNB: 174 BPM, FULL VOLUME, BASSLINE SOLDIER, SPEAKER KILLER, NEURO PRESSURE, SUB FREQUENCY, SYSTEM OVERLOAD, 174 AFTERDARK, DNB FOREVER, BASS ADDICT.
SOUND/JUNGLE: ONE SOUND ONE VIBE, FREE PARTY UNIT, RAGGA RIOT, JUNGLE PRESSURE, RUDE SOUND, DIGITAL DUB, SOUND SYSTEM, SOUND PRESSURE, FREEPARTY NEVER DIES.
MIMO/NIGHT: NO SIGNAL, NIGHT SHIFT, OFF GRID, LOST CONNECTION, OFFLINE GENERATION, NIGHT FREQUENCY, RAVERS DON'T SLEEP.

## PRODUCT QUALITY / NEXT CATALOG
Do not bulk-generate mediocre placeholders just to reach a count. Keep current products and add only when the new design is genuinely distinct.
Long-term target: 100+ UNIQUE designs.
Preferred future mix:
- 35% heavyweight oversized tees (220–280 GSM)
- 20% hoodies / zip hoodies
- 10% longsleeves with sleeve printing
- 10% women (baby tee, fitted, crop, oversized, cropped hoodie)
- 5% jersey / mesh / reflective special pieces
- 10% accessories
- 10% limited bundles / posters
At least half of new apparel should use small chest print + strong large backprint.

## HOMEPAGE ORDER
1 HEADER
2 LIFESTYLE HERO
3 BENEFITS
4 COLLECTION STRIP
5 BESTSELLERS
6 NEW DROP
7 MAIN SHOP/CATALOG
8 WOMEN
9 ACCESSORIES
10 LOOKBOOK
11 MERCH NA ZAKÁZKU
12 FOOTER
No duplicate hero.

## HERO
Use the approved lifestyle direction from `references/`.
Copy: NŘŠM / BEZ ŘEČÍ. PO SVÝM.
Short supporting text only.
CTA: PROZKOUMAT SHOP
Secondary: NEW DROP

## PRODUCT CARDS
Product image is dominant. Use `object-fit: contain`; never cut sleeves/hood/bottom.
Card: image, badge, name, collection, price, fabric swatches, DETAIL, DO KOŠÍKU.
Mobile: 2 cards/row.

## PRODUCT DETAIL
Large image plus gallery: PŘEDEK / ZÁDA / DETAIL.
Show: name, collection, price, BARVA LÁTKY, SIZE, material, GSM, fit, print method, care, description, related products.
Size and color must persist into cart.

## WOMEN
Same NŘŠM identity. Do not make everything pink.
Garment colors: black/white/red/turquoise.
Magenta/purple/cyan may appear only as intentional artwork accents.

## ACCESSORIES
Current accessory assets must be audited. Replace only low-quality/baked-UI screenshot assets with clean realistic studio mockups. Each image must match the actual type: cap != beanie, bandana != sticker pack, wristband != keychain.

## MERCH NA ZAKÁZKU
Commercially important section. Use `references/zakázkový_merch_v_underground_stylu.png` as direction.
Heading: MERCH NA ZAKÁZKU
Subheading: TVŮJ NÁPAD. NÁŠ DESIGN. TVŮJ DROP.
Categories with real-looking visual mockups: INTERPRETI/DJs, KAPELY, CREWS, LABELY, EVENTY.
Service examples, not normal shop inventory.
Process desktop: 01 NÁPAD → 02 NÁVRH → 03 MOCKUP → 04 VÝROBA → 05 DROP.
Mobile: vertical steps.
CTA: CHCI VLASTNÍ DROP.
Never use real third-party artist/event logos without confirmed rights.

## CART
Variant identity = productId + fabricColor + size.
Support quantity +/- , remove, total.
WANTED/BLACK/M and WANTED/RED/XL must be separate lines.

## MOBILE — CRITICAL
Manually verify 360, 390, 412, 430px.
No page-level horizontal overflow.
Compact sticky header.
Hero first.
No desktop sidebar taking mobile width.
2 product cards/row.
Full garment visible.
Collection/filter chips can scroll horizontally.
Modal/cart/custom-merch must fit the screen.

## ANDROID PREVIEW
Create a separate self-contained HTML preview where every local image is embedded as data URI/base64. It must work when opened from Android `content://downloads/...` without sibling asset folders.

## FINAL AUTOMATED AUDIT
Report:
uniqueProducts, duplicateIds, duplicateNames, separateColorProducts, missingImages, corruptImages, brokenVariants, missingFrontImages, wrongGarmentTypes, productsWithoutSizes, invalidPrices.
Required zeros: duplicateIds, duplicateNames, separateColorProducts, missingImages, corruptImages, brokenVariants, wrongGarmentTypes.

## WORKFLOW
Audit → repair → visual polish → responsive testing → final audit.
Do not ask for approval for obvious technical fixes.
Do not rewrite systems that already work.
Fix root causes instead of stacking CSS patches.

## DELIVER
1. working preview
2. production build
3. deployable project
4. self-contained Android mobile preview
5. audit report
6. short list of genuinely unresolved human decisions

The goal is to FINISH the store.
