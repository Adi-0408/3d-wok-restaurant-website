# The Wok — Chinese Kitchen by the Sea

An interactive 3D-inspired coastal Chinese kitchen & cocktail bar restaurant website built with semantic HTML5, modern CSS3, and vanilla JavaScript — zero frameworks, zero build steps.

---

## Previews

### Interactive Rotating Table & Left-Arc Ingredient Callouts
![Hero Rotating Table](screenshots/01-hero-rotating-table.png)

### Open The Book — Scroll-Driven 3D Menu
![3D Menu Book](screenshots/02-menu-book.png)

### Book A Table — Live Reservation Pass & Synced Pre-Order
![Book A Table](screenshots/03-booking-table.png)

### Wildly Delicious — Pinned Horizontal Cocktail Reel & Jelly Ribbon
![Cocktail Reel](screenshots/04-cocktail-reel.png)

### 3D-Flipping Specials Slider
![Specials Banner](screenshots/05-specials-banner.png)

---

## Signature Dishes & Assets

All food flat-lays, kitchen scenes, linen textures, and ingredient callout sprites live in [`assets/images/`](assets/images):

| Truffle Xiao Long Bao | Red Oil Wontons | Kung Pao Prawns | Chilli Garlic Greens |
| :---: | :---: | :---: | :---: |
| <img src="assets/images/dish-xlb-sm.webp" width="160" alt="Truffle Xiao Long Bao"/> | <img src="assets/images/dish-wontons-sm.webp" width="160" alt="Red Oil Wontons"/> | <img src="assets/images/dish-kungpao-sm.webp" width="160" alt="Kung Pao Prawns"/> | <img src="assets/images/dish-greens-sm.webp" width="160" alt="Chilli Garlic Greens"/> |

| Peking Roast Duck | Dan Dan Noodles | XO Fried Rice | Mango Pomelo Sago |
| :---: | :---: | :---: | :---: |
| <img src="assets/images/dish-duck-sm.webp" width="160" alt="Peking Roast Duck"/> | <img src="assets/images/dish-dandan-sm.webp" width="160" alt="Dan Dan Noodles"/> | <img src="assets/images/dish-friedrice-sm.webp" width="160" alt="XO Fried Rice"/> | <img src="assets/images/dish-mango.svg" width="160" alt="Mango Pomelo Sago"/> |

---

## Key Interactive Features

1. **Multi-Stage Fiery Preloader & Circular Iris Wipe (`initPreloader`)**
   - 4-stage choreographed reveal with glowing ember sparks (`THE WOK` + animated wok pan flames), followed by a circular iris reveal into the crimson hero stage.
2. **Interactive Rotating Hero Table (`initHeroTable`)**
   - 8 signature dishes positioned around a linen-textured Lazy Susan turntable.
   - Click any dish outside the active slot to spin the turntable via shortest-path angular interpolation (`680ms` cubic-out), drag the table directly with inertia/snap, or use the prev/next arrows and dot track.
   - Click the active dish inside the highlight ring (or **VIEW THE DISH →**) to smoothly slide the table and burst out dashed SVG callouts with ingredient props (`assets/images/props/prop-01..16.webp`) along a left-side arc.
3. **Set Your Own Table — Pre-Order Builder (`initSetTable`)**
   - Tap dishes on the wooden tray (or docked bar) to launch FLIP parabolic arc animations from the tray onto 3D table plates, plus `−` / `+` quantity controls with reverse return-arc animation back to the tray when removing items.
   - Live paper receipt bill calculates subtotal, item count, and syncs directly to the Reservation Pass in the booking section.
4. **The Kitchen & Group Feasts (`initKitchen`)**
   - Full-bleed wok flame hero (`kitchen-hero.webp`) overlaid with viewport-gated Canvas 2D rising ember particles and 4 chef combo cards (`DIM SUM PARTY BOX`, `ROAST DUCK FEAST`, `WOK & SPRITZ FOR TWO`, `SUNSET TABLE FOR SIX`).
5. **Dining at The Wok (`initDiningStrips`)**
   - 9 expandable accordion photo strips (`ROAST DUCK`, `DIM SUM`, `WOK STATION`, `HAND-PULLED NOODLES`, `OOLONG SERVICE`, `SICHUAN PANTRY`, `DUMPLING BAR`, `THE BAR`, `LONG TABLES`) with hover expansion on desktop and scroll + tap-lock behavior on mobile.
6. **Scroll-Driven 3D Menu Book (`initMenuBook`)**
   - Pinned sticky stage with `菜单` background watermark, demand-driven `requestAnimationFrame` page-turn interpolation across `Dim Sum`, `From the Wok`, `Roast`, `Noodles & Rice`, `Bar & Tea`, and `Tasting`, plus chapter quick-jump pills.
7. **Book A Table + Interactive 3D Floor Plan Modal (`initBooking`, `initModals`)**
   - Dark split-layout reservation card with live open/closed status detection (`12:00 – 23:30`), day/time selectors, 4 seat zone previews (`Bar Counter`, `Terrace`, `Lounge`, `Sunset Deck`), guest stepper, live Reservation Pass ticket, and an isometric 3D venue selector modal (`BOOK IN 3D`).
8. **Cocktail Horizontal Reel & Jelly Ribbon (`initCocktails`)**
   - Pinned horizontal scroll strip of 8 signature cocktails (`01 SICHUAN RITA` through `08 CHAMPAGNE RAIN`) with scroll-velocity card tilt, dynamic `WILDLY / SERIOUSLY / DELICIOUSLY` headline typing, and pointer-reactive SVG wavy ribbon marquee.
9. **3D-Flipping Specials Slider & Moods Marquee (`initOffers`, `initMoodCards`)**
   - Interactive 3D flip transitions for weekly dining offers and an infinite dual-cloned cocktail & bar-night marquee (`EVERY NIGHT HAS A MOOD.`) that pauses and expands details on click.

---

## Performance & Optimization Highlights

- **Demand-Driven Animation Loops**: Scroll-linked engines (`initMenuBook`, `initCocktails`) wake on `scroll`/`resize` events and automatically stop scheduling `requestAnimationFrame` callbacks once settled.
- **Viewport-Gated Effects**: Ember canvas particles (`initKitchen`), headline typing intervals, and wavy SVG ribbon updates pause automatically via `IntersectionObserver` when scrolled off-screen.
- **GPU-Composited Transforms**: Table rotation, dish arc flights, card wobbles, and callout reveals animate exclusively on compositor properties (`transform`, `opacity`) and respect `@media (prefers-reduced-motion: reduce)`.

---

## Project Structure

```text
├── index.html                  # Semantic single-page structure & preloader
├── css/
│   └── styles.css              # Layout, 3D book/table CSS, responsive rules
├── js/
│   ├── data.js                 # Menu, dishes, cocktails, combos, hours data
│   └── main.js                 # Interactive engines & animation controllers
├── assets/
│   └── images/                 # Dish photography (sm/lg .webp & .svg), linen, wok hero
│       └── props/              # Ingredient callout sprites (prop-01..16.webp)
└── screenshots/                # Desktop section previews for documentation
```

---

## Running Locally

Because no bundler or build step is required, serve the folder with any static HTTP server:

```bash
# Python 3
python -m http.server 8765
```

Then open [[http://localhost:8765](https://3d-wok-restaurant-website.vercel.app/)](https://3d-wok-restaurant-website.vercel.app/) in your browser.
