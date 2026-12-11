# Design System: Beton555.com
**Source URL:** https://beton555.com/
**Extracted:** 2026-12-10

## 1. Visual Theme & Atmosphere

Beton555 reads like a **well-organised industrial trade counter**: a white sales floor, a graphite service bar across the top and one confident signal red that marks every place where money changes hands. The mood is **practical, dense and catalogue-driven**. Product cards sit in tight rows, prices are stated twice (net and gross) and almost every machine wears a small dark badge. Photography of heavy machines on polished concrete floors carries the emotional weight; the interface around it stays matter-of-fact.

The page has no H1 and six H2s, which gives the homepage a **cataloged rather than editorial rhythm**: a rotating promo hero, a strip of four service promises, an icon tile grid of categories, then product carousels and a long "solutions" link list.

**Key Characteristics:**
- Bright white canvas with graphite bands (top bar, main navigation, footer)
- A single signal red used for every primary action and for sale prices
- Pill-shaped buttons and inputs; softly rounded, hairline-bordered cards
- Line-art category icons on white tiles (drawn, not photographic)
- One typeface (Montserrat) for everything, in a narrow band of small sizes
- Information-dense product cards with category label, name, SKU, net and gross price

## 2. Color Palette & Roles

### Primary Foundation
- **Shop-Floor White** (#FFFFFF) - Page background, cards, category tiles, inputs.
- **Pale Concrete Gray** (#F1F2F4) - Secondary surfaces: toolbar above product grids, cart summary panel, advisor box on product pages.

### Accent & Interactive
- **Signal Red** (#AB1313) - The only accent. Primary buttons ("Do koszyka", "Szukaj", "Produkty", "więcej..."), section-title tick marks, links such as "Wszystkie kategorie", sale prices.
- **Brighter Signal Red** (#BD1A1A) - Hover state of the primary button.
- **Graphite Navigation Slate** (#545C66) - Main navigation bar behind white menu links.
- **Deep Workshop Charcoal** (#2B3138) - Top contact bar and the "START 50%" product badge.

### Typography & Text Hierarchy
- **Ink Black** (#000000) and **Soft Ink** (#1F2328) - Headings, product names, prices.
- **Slate Gray** (#5F6874) - Secondary copy, category labels on cards, brand "primary" variable.
- **Cool Mid Gray** (#6B7280) - Metadata such as SKU ("Indeks") and gross price.
- **Hairline Gray** (#E3E5E8) - Card and tile borders; **Field Border Gray** (#CFD4DA) - input outlines.

### Functional States
- **Stock Green** (#1E7B34 approx., rendered as green text) - "Dostępny od ręki" availability label.
- **Checkout Lime** (#8DB92E approx.) - Selected option border and check bubble in checkout (platform default, off-brand).
- **Sale Red** (#DF3737) - Legacy sale variable; on screen sale prices use Signal Red.

## 3. Typography Rules

**Primary Font Family:** Montserrat (Google Fonts)
**Character:** A wide, geometric sans with even strokes and generous letter shapes. In bold it feels sturdy and signage-like, which suits machinery; in regular at 12-13 px it becomes a compact catalogue face.

### Hierarchy & Weights
- **H1:** Not present on the homepage. Product pages use a bold ~32 px title.
- **Section headers (H2):** Bold (700), 28 px, Soft Ink. "Kategorie produktów".
- **Carousel titles (H3):** Regular (400), ~22 px, Ink Black, with a short Signal Red vertical bar on the left.
- **Product names:** Bold (700), 15 px, 2-3 lines.
- **Prices:** Bold (700), 17 px net; regular 12-13 px gross underneath.
- **Body:** Regular (400), 13-15 px, line height 1.5.
- **Navigation:** Semi-bold (600), 14 px, white on graphite.
- **Badges:** Bold (700), 11 px, uppercase-looking label text.

## 4. Component Stylings

### Buttons
- **Primary (pill):** Signal Red fill, white bold 15 px label, fully rounded ends (pill), 40-48 px tall, ~20-24 px side padding, often with a small cart icon. Hover: shifts to Brighter Signal Red. Focus: no visible custom ring detected.
- **Secondary (outline pill, product page):** White fill, 2 px near-black outline, black label ("Do koszyka" next to the quantity stepper). Hover: not separately styled.
- **Search button:** Signal Red, attached to the right end of the search field, rounded only on the outer side so the two form one pill.

### Cards (product)
- White, hairline gray border (1 px), gently rounded corners (12 px), no shadow, 14 px inner padding, ~330 px wide in a 4-column row. Photo on white, then category label (slate, small), name (bold), SKU, price block, full-width red pill button. Hover: no lift or shadow detected.

### Category tiles
- White, hairline border, 12 px rounded corners, line-art icon left and bold 14 px label right, ~116 px tall, 4 per row. Hover: not detected.

### Badges
- Deep Workshop Charcoal rectangle with softly rounded corners (6 px), white bold 11 px text, pinned top-left on product photos.

### Inputs
- Search: 48 px tall, white, 1 px Field Border Gray outline, pill-rounded on the left. Checkout fields: pill-shaped, placeholder text instead of labels. Focus: browser default.

### Navigation
- Top bar (Deep Workshop Charcoal): phone, e-mail, social icons, login and language.
- Logo row (white, ~85 px): logo, large search, icon buttons (Konto, Porównaj, Ulubione, Koszyk with red count bubble).
- Menu bar (Graphite Navigation Slate, 56 px): red pill "Produkty" mega-menu trigger, then white text links with small chevrons.

## 5. Layout Principles

- **Container:** max width 1430 px with 15 px side padding (content ~1400 px). Recommended for the prototype: 1320 px on a 1440 px frame.
- **Grid:** 4 columns for product cards and category tiles, ~16-24 px gutters.
- **Spacing:** base around 8 px; card padding 14-18 px; section gaps 60-150 px and uneven (large empty band under the category grid).
- **Breakpoints (Bootstrap-based):** 576, 768, 992, 1200 px.
- **Page length:** homepage ~4 700 px at 1534 px viewport.

## 6. Depth & Elevation

Mostly flat: cards and tiles rely on hairline borders, not shadows. Shadows appear only on overlays: a deep diffused drop under modals (0 32 px 68 px, 30% black), a faint halo on dropdowns (0 1 px 10 px, very light slate) and a long soft shadow under the mega-menu. The visual rule: **things on the page are outlined, things above the page cast shadows.**

## 7. Motion & Animation

Restrained. Buttons change color over about 0.15 s. The hero is an auto-rotating slider with arrow controls; product rows are carousels. No scroll reveal or parallax.

## 9. Do's and Don'ts

### Do
- Use Signal Red only for actions and sale prices, so the eye goes to "Do koszyka" and "Szukaj".
- Keep pills for buttons and search; keep 12 px rounded, hairline-bordered cards and tiles.
- Show net price first and gross underneath, the way the catalogue already does.
- Keep the graphite navigation band and the red "Produkty" trigger as the brand frame.
- Use Montserrat in bold for anything that should feel like signage (titles, prices, buttons).

### Don't
- Don't introduce a second accent color; the checkout lime is a platform leftover.
- Don't put the "START 50%" badge on everything; it stops meaning anything.
- Don't mix in system fonts (product descriptions currently fall back to a different face).
- Don't rely on placeholders instead of labels in forms.
- Don't add shadows to cards; elevation is reserved for overlays.

## 10. Responsive Behavior

- Below ~992 px the menu collapses into a hamburger; the header becomes one row: menu, logo, search icon, account, cart, language.
- Category tiles go to 2 columns with icon above label; product rows become swipe carousels.
- Service promises stack vertically on mobile (they currently fill the first screen).
- Product page: gallery, title, specs, price, advisor box and buttons stack in one column; add-to-cart is not sticky.

## 11. Agent Prompt Guide

### Color Quick Reference
| Name | Hex | Role |
|------|-----|------|
| Shop-Floor White | #FFFFFF | Background, cards |
| Pale Concrete Gray | #F1F2F4 | Secondary panels |
| Signal Red | #AB1313 | Primary actions, sale price |
| Brighter Signal Red | #BD1A1A | Primary hover |
| Graphite Navigation Slate | #545C66 | Main menu bar |
| Deep Workshop Charcoal | #2B3138 | Top bar, badges |
| Soft Ink | #1F2328 | Headings, names |
| Slate Gray | #5F6874 | Secondary text |
| Cool Mid Gray | #6B7280 | SKU, gross price |
| Hairline Gray | #E3E5E8 | Borders |

### Ready-to-paste prompts
- **Product card:** "White card with a 1 px hairline gray border and 12 px rounded corners, no shadow. Product photo on white, a small charcoal 'START 50%' badge top-left. Below: slate category label (12 px), bold Montserrat product name (15 px), gray SKU line, bold net price (17 px) with a small 'netto' suffix, gross price in gray underneath, and a full-width Signal Red pill button 'Do koszyka' with a cart icon."
- **Header:** "Three bands: a thin Deep Workshop Charcoal contact bar, a white row with the logo, a wide pill search field joined to a Signal Red 'Szukaj' button and four small icon links, then a 56 px Graphite Navigation Slate menu bar starting with a Signal Red pill 'Produkty' button followed by white semi-bold links."
- **Category tile:** "White tile with hairline border and 12 px corners, black line-art machine icon on the left, bold 14 px Montserrat label on the right, arranged 4 per row in a 1320 px container."
- **Section title:** "Regular-weight 22 px Montserrat title with a short Signal Red vertical bar on its left, thin gray rule underneath and a small Signal Red pill 'więcej...' button on the right."
