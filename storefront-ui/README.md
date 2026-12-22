# Storefront UI — nine Nuxt shop designs

Nine complete, RTL Persian online-shop UIs built with **Nuxt 3 + Vue 3 + Tailwind CSS v4**.
They were inspired by the layout ideas of d.acchi.ir but nothing was copied: the code, brand names, products and styling are all original.

| | **UI A — تکانو (Tekano)** | **UI B — زیگ (Zig)** |
|---|---|---|
| Feel | Clean marketplace: white cards, coral-red accent | Editorial and bold: warm off-white, lime accent, big type |
| Home | Stories, hero slider, category showcase, red flash-sale band, rails, promo, mini lists, bestsellers, brands, blog | Bento hero, category index with hover preview, tabbed grid, video reels, deal spotlight, brand marquee, shoppable lookbook, testimonials |
| Search | Header dropdown with live suggestions | ⌘K / Ctrl+K command palette |
| Shop filters | Sidebar (category, brand, price slider, toggles) + mobile bottom sheet, pagination | Sticky pill bar with popovers + side drawer, density toggle, "load more" |
| Product | 3-column: gallery · info · sticky buy box; sticky tabs | Stacked gallery + sticky buy panel with accordions |
| Checkout | Two steps (shipping → payment) | One-page accordion with order summary on the side |
| Account | Sidebar layout | Top tabs |

Three more designs share the same layer:

| | **UI C — پرتو (Porto)** | **UI D — ولت (Volt)** | **UI E — مینو (Mino)** |
|---|---|---|---|
| Feel | Soft glass, pastel gradients, floating pill header | Dark-first tech, electric blue, mono type, spec-heavy | Minimal Swiss, sharp corners, hairlines, orange accent |
| Home | Stories, gradient hero with floating products, deal band, collections, coupon tile | Rotating spec hero, live price drops, flash sale, spec duel (VS), bestseller rows | Editorial hero, numbered category index with hover image, deal block, giant wordmark footer |
| Shop | Category pills, glass filter bar, filter modal, "load more" | Filter sidebar with checkboxes, grid/list views with spec columns, pagination | Text-only filter column, sort select, slide-in filter sheet |
| Product | Gallery + sticky buy card, pill tabs | Spec sheet with scroll-spy section nav, sticky buy bar | Full-width image strip, three-column info, big accordions |
| Checkout | One page, three numbered sections | Four-step wizard with review step | Single long form with validation |

Four more marketplace-style designs:

| | **UI F — نوبار (Nobar)** | **UI G — آرکا (Arka)** | **UI H — پیکو (Piko)** | **UI I — ساتیا (Satia)** |
|---|---|---|---|---|
| Feel | Fresh emerald marketplace | Warm coral, arch shapes, ticket cut-outs | Playful neo-pop: thick outlines, hard shadows, stickers | Quiet premium: navy, gold hairlines |
| Header | Search row + category bar with mega menu | Centered logo, text nav, full-screen search | Outlined search + scrolling ticker strip | Announcement bar, centered logo, category nav with image mega panel |
| Home | Bento hero, icon categories, deal of the day, tabbed showcase, brand grid | Arch hero collage, arch category row, ticket sale, editor's pick, brand arches, testimonials, newsletter | Sticker-collage hero, tilted category stickers, "what do you need?" picker, flash wall, lucky box | Editorial hero, services strip, category mosaic, numbered "The Edit", brand wall, journal |
| Shop | Accordion filter sidebar, grid/list | Category pills + filter drawer | Filter sidebar on the left | Centered heading, pills + filter drawer |
| Product | Gallery + info with built-in buy box, tabbed sections | Arch gallery, accordion sections | Wide gallery, outlined info card, all sections visible | Stacked gallery, sticky details, editorial section rows |

**Pages in every app:** home, shop (filters, sort and search through the URL query), product, cart, checkout, order success, sign-in with a one-time code (demo: any 5 digits work), account dashboard, orders, order detail, addresses, wishlist, profile, compare, categories, blog, blog post, about, contact, FAQ and a 404 page. All have dark mode, a mobile nav and toasts.

## Structure

```
storefront-ui/
  shared/   Nuxt layer: mock catalog (utils/catalog.ts), cart / wishlist / compare / auth / recent composables,
            localStorage persistence, formatting (Persian digits, toman)
  ui-a/     تکانو app (extends ../shared)
  ui-b/     زیگ app  (extends ../shared)
  ui-c/     پرتو app (extends ../shared)
  ui-d/     ولت app  (extends ../shared)
  ui-e/     مینو app (extends ../shared)
  ui-f…i/   نوبار، آرکا، پیکو، ساتیا
```

All business logic lives in `shared/`. Shared helpers like `useShopQuery`, `useCheckoutFlow` and `useOtpLogin` keep pages thin. Each UI only has its own components, pages and CSS. To connect a real backend, replace `shared/utils/catalog.ts` and the composables. The pages don't need to change.

## Run

```bash
npm install
npm run dev:a   # http://localhost:3101
npm run dev:b   # http://localhost:3102
npm run dev:c   # http://localhost:3103
npm run dev:d   # http://localhost:3104
npm run dev:e   # http://localhost:3105
npm run dev:f   # http://localhost:3106  (g 3107, h 3108, i 3109)
```

Build: `npm run build:<a–i>` (or `generate:<a–i>` for static output).

Product photos load from Unsplash. Brands and products are fictional demo data.
