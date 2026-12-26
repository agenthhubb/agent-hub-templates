# Website-builder templates

Each premade template is its own Vite + Vue 3 + **Tailwind CSS v4** app. All templates share one Bun workspace and one `node_modules`, so adding a template needs no new install or setup.

```
templates/
├─ packages/core/     @templates/core: block engine, theming, builder bridge, fonts, helpers
├─ packages/storefront/  @templates/storefront: shared catalog, cart, account and checkout for templates 6–14
├─ _starter/          the blank template that `bun run new` copies
├─ template-1/        آی شاپ (eyewear store)
├─ template-2/        موبایل‌مارکت (phone & electronics store)
├─ template-3/        همه‌کالا (red multi-category store)
├─ template-4/        کاج‌تک (green & orange computer, gaming and network store)
├─ template-5/        داروخانه نارون (mint online pharmacy)
├─ template-6…14/     nine page-based storefronts (see “Templates 6–14”)
├─ template-15/       نوگپ (online chat / SaaS landing site with a 3D robot)
├─ template-16/       گذر (immigration consultancy: country guides, assessment, booking)
├─ template-17/       تاروپود (product page for a site theme, with 16 live mini sites)
└─ scripts/           new-template.ts, run.ts
```

## Commands (run from `templates/`)

| Command | What it does |
| --- | --- |
| `bun install` | One-time install for the whole workspace (hoisted, single `node_modules`). |
| `bun run new` | Copies `_starter` to the next free `template-N`, renames it and links it (about 1 s). Pass a number to choose it: `bun run new 7`. |
| `bun run dev 1` | Dev server for `template-1` on 127.0.0.1. Use `starter` for the blank one. |
| `bun run build` | Type-checks (`vue-tsc`) and builds every template plus the starter. Pass a number to build only that template. |
| `bun run preview 1` / `bun run typecheck 1` | Same pattern as above. |

## How a template is put together

- **`src/content/site.ts`** is the whole site as JSON (`SiteDocument`): meta, theme selection, header/footer layout, pages (route, title, list of block instances) and the data catalog (products, categories, posts, reviews, brands). The builder edits exactly this document.
- **`src/blocks/<type>/`** holds one block per folder:
  - `index.ts` exports the props interface and a `defineBlock({ type, label, category, component, fields, defaults })` definition.
  - `fields` describes the builder's settings form: text, textarea, richtext, number, boolean, select, color, image, link, icon, list, collection.
  - `defaults` makes the block render correctly as soon as it is dropped in.
- **`src/blocks/index.ts`** lists the blocks in palette order.
- **`src/template.ts`** ties together the blocks, theme presets and site through `defineTemplate`.

Every block instance also gets frame settings, handled by the renderer rather than the block:
- `hidden`
- `anchor` (an id for `#links`)
- `spacing` (`none | sm | md | lg`)
- `surface` (`canvas | tint`)

In template-1, switching a section to `tint` draws the soft wave automatically.

Rich text uses `**word**` to mark the emphasised word in headings (e.g. `**جدید** ترین ها`).

### Core helpers for blocks (`@templates/core`)

| Helper | Use |
| --- | --- |
| `useCatalog()`, `useProducts(query)` | Store data and product queries (`all`, `tag`, `category`, `ids`, `related`). |
| `useCurrentProduct()` / `useCurrentPost()` | The item addressed by the page's `:slug` param. Falls back to the first item, so blocks also preview in the builder. |
| `useDocumentTitle(() => title)` | Names the browser tab after the block's content (product, article). |
| `useCarousel(track)` | Scroll-snap carousel state, RTL-aware. |
| `<RichText>`, `<ProseText>`, `<SmartLink>` | `**bold**` titles; long text (`##` headings, `- ` lists, `> ` quotes) without HTML injection; one link component for internal, external and `#anchor` links. |
| `formatPrice`, `formatDate`, `formatDayMonth`, `formatRelative`, `toFaDigits` | Persian digits and the Jalali calendar via `Intl`. |
| `isIranMobile`, `toLatinDigits` | Form validation that also accepts Persian or Arabic digits and `+98`. |
| Catalog fields (optional) | `Product.stock` (units left), `Product.offerEndsAt` (card timers), `ProductColor.image` (photo shown for that colour), `Review.recommend` and `Review.scores` (per-criterion 0–5). |
| `createShopStore({ key, seed })` | Cart, wishlist and compare list saved in `localStorage`. It returns `useShop()` and `useCart()`. Cart keys are `id` or `id\|variant` (e.g. a colour), built with `cartKey()`. |
| `shippingFor(total, fee, freeOver)` | Shipping fee, free above a threshold. |
| `useCountdown(() => endsAt, { cycleHours })` | Live countdown. With no end date it restarts every N hours, so demo offers never reach zero. |
| `useElementSize(ref)`, `roundedPath(points)` | Draw panels CSS can't: notches, slanted edges and steps, as an SVG path recomputed when the element resizes. Rounded corners at any width. |
| `iranProvinces` | The 31 provinces, for address forms. |

## template-1 (آی شاپ)

**Pages:**
- home
- shop: `/shop/:category?`, with search via `?q=`
- product: `/product/:slug`
- cart
- checkout
- wishlist
- login
- blog
- article: `/blog/:slug`
- about
- contact
- eye-exam, with booking at `#book`
- 404
- `/blocks`, a gallery of every section with its defaults

**Store flows** work end to end in the demo. The cart and wishlist are kept in `localStorage` through `useShop`. Order totals include discounts and free shipping above a threshold. Checkout validation offers cash on delivery only for local delivery.

The demo stops where a real backend takes over. Each place that needs a store API has a comment saying so:
- placing an order and redirecting to the payment gateway
- sending and checking the SMS login code
- saving bookings
- submitting the contact and newsletter forms

**Its 29 blocks, by category:**
- **Header and footer:** `site-header`, `site-footer`
- **Hero:** `hero-showcase`
- **Layout:** `page-header`, `divider`
- **Commerce:**
  - shopping: `product-carousel`, `product-grid`, `product-detail`, `category-showcase`, `special-offer`
  - checkout: `cart-view`, `checkout-form`, `wishlist-grid`, `auth-form`
- **Content:** `services-strip`, `post-carousel`, `post-grid`, `post-article`, `image-text`, `rich-text`, `contact-info`, `about-trust`, `brand-strip`, `faq-accordion`
- **Calls to action and social:** `cta-banner`, `booking-form`, `contact-form`, `newsletter`, `testimonial-carousel`

## template-2 (موبایل‌مارکت)

A red and navy phone and electronics store, built from the 8 reference images. Run it with `bun run dev 2`.

**Pages:**
- home
- shop: `/shop/:category?`, with filters in the URL (`?q=`, `brand=`, `price=`, `stock=1`, `off=1`, `sort=`, `page=`)
- product: `/product/:slug`
- cart
- checkout
- wishlist
- compare (up to 4 products)
- login
- blog
- article: `/blog/:slug`
- about
- contact
- faq
- terms
- 404
- `/blocks`, a gallery of every section

**Store flows:**
- **Header:**
  - search suggests products as you type, and understands Persian spellings of model names (e.g. «ردمی» finds Redmi)
  - category mega-menu and brand dropdown
  - notifications panel
  - live counts for cart, wishlist and compare
- **Stories:** a full-screen viewer that advances on its own; it can be paused, and works with the keyboard and with taps.
- **Product page:**
  - colour choice (each colour is its own cart line)
  - quantity, wishlist, compare (max 4) and share
  - offer countdown on discounted products
  - tabs for specs, reviews (with a working review form) and Q&A
  - "tell me when it's back" for sold-out products
- **Shop:** sidebar filters (a bottom sheet on phones), sort, removable filter chips and pagination.
- **Checkout:** same rules as template-1. Each shipping method decides whether cash on delivery is allowed.

**Its 34 blocks, by category:**
- **Header and footer:** `site-header`, `site-footer`
- **Hero and media:** `story-strip`, `hero-slider`, `page-header`
- **Merchandising:** `discount-carousel`, `category-grid`, `product-grid`, `product-tabs`, `product-carousel`, `special-sale`, `brand-carousel`
- **Store pages:** `shop-listing`, `product-detail`, `product-info`, `cart-view`, `checkout-form`, `wishlist-grid`, `compare-table`, `auth-form`
- **Content:** `services-strip`, `post-showcase`, `post-grid`, `post-article`, `faq-tabs`, `about-intro`, `about-text`, `contact-details`, `rich-text`
- **Calls to action:** `promo-banners`, `app-download`, `stock-notify`, `contact-cta`, `newsletter`

The hero, discount panel and app-download panel draw their shapes (notch, slanted tail, step) as SVG paths sized from the element. They keep their rounded corners at every width and follow the theme colours.

**Themes:** `crimson` (the design), `ocean`, `emerald`, `night` (dark).
- `primary`: the red
- `accent`: the navy panels
- `highlight`: the teal used by the newsletter, footer and the "special sale" card
- derived in `main.css`: the near-black maroon of the "view more" buttons, and the light grey

## template-3 (همه‌کالا)

A red multi-category store (digital, fashion, home and kitchen, beauty), built from the 7 reference images (palette `E80645 · 8D8D8D · FCFCFC`). Run it with `bun run dev 3`. It started as a copy of template-2, so the store pages and flows are the same; the home page, header, footer and product page are new.

**Pages:** the same as template-2: home, shop, product, cart, checkout, wishlist, compare, login, blog, article, about, contact, faq, terms, 404 and `/blocks`.

**What is new in this design:**
- **Header:** the logo sits in the space the design leaves at the start of the top row (`showLogo` turns it off). The account circle opens a menu with wishlist, compare and cart counts, since the design has no separate icons for them.
- **Hero:** a pink slider whose bottom edge has a notch for the pager, next to the «شگفت انگیز» offer card and a «فرصت خرید ویژه» countdown with one red box per digit.
- **Category strip:** line icons with dividers; a red bar slides under the hovered category.
- **Product cards:**
  - offer timer (days : hours : minutes : seconds) and colour dots
  - a basket button that adds the first colour
  - a «تعداد فروش / باقیمانده» bar from the new `sold` and `stock` fields
- **Product page:**
  - gallery with zoom; picking a colour shows that colour's photo
  - spec tiles and stock lines
  - buy box with the «پیشنهاد شگفت انگیز» countdown and colour circles
- **Reviews tab:** each review has a recommend / don't-recommend pill and per-criterion score bars. The review form has recommend options, score sliders, stars, name, phone and text.
- **Footer:** a grey support strip with a "back to top" button sitting in a notch, a red panel of link columns with trust seals, the logo pill and the about text. Links such as `/faq#faq-payment` open that FAQ topic.

**Its 30 blocks, by category:**
- **Header and footer:** `site-header`, `site-footer`
- **Hero:** `hero-deals`, `page-header`
- **Merchandising:** `category-strip`, `product-panel` (red panel: `full`, `top` or `none`), `bestseller-showcase`, `product-grid`
- **Store pages:** `shop-listing`, `product-detail`, `product-info`, `cart-view`, `checkout-form`, `wishlist-grid`, `compare-table`, `auth-form`
- **Content:** `testimonials`, `services-strip`, `post-showcase`, `post-grid`, `post-article`, `faq-tabs`, `about-intro`, `about-text`, `contact-details`, `rich-text`
- **Calls to action:** `promo-banners` (two banners, or one wide banner), `stock-notify`, `contact-cta`, `newsletter`

**Themes:** `ruby` (the design), `violet`, `teal`, `night` (dark).
- `primary`: the red of panels, buttons and prices
- `accent`: the softer pink of the hero banner
- `inkMuted`: the design's grey
- derived in `main.css`: the pale pink and grey banners, light grey bars, success green

**Latin model names:** the theme font draws all digits in Persian. `<MixedText>` keeps Latin runs such as «mbn112» or «EOS 2000D» in Latin digits, as the design shows them.

## template-4 (کاج‌تک)

A green and orange computer, gaming and network store, built from the 7 reference images. Run it with `bun run dev 4`. The store pages and flows come from template-3; the home page, header, footer and every merchandising block are new.

**Pages:**
- the same as template-3: home, shop, product, cart, checkout, wishlist, compare, login, blog, article, about, contact, faq, terms, 404 and `/blocks`
- **services** (`/services`): the four service cards as a grid, each with its own anchor (`/services#voip`). Their buttons lead to the consultation form at `#consult`.

**What is new in this design:**
- **Header:**
  - a white top row: logo, live search and an account circle, plus an orange cart circle showing the cart total
  - a green nav pill: a «دسته بندی محصولات» button that opens a three-column category menu, the page links, and two phone numbers
- **Hero:** a green slider whose bottom edge rises into a bump that holds the pager. Beside it are a «دنیای گیمینگ» card and a «فرصت خرید ویژه» countdown.
- **Category strip:** an «دسترسی فوری به همه دسته بندی ها» bar of icon tiles with arrow buttons; the selected tile is green.
- **Discount panel (`deal-panel`):** an orange panel of horizontal deal cards. Each card has a «فروش ویژه» timer (days : hours : minutes : seconds) and a red bar.
- **Product panels (`product-panel`):**
  - `tone`: `sand`, `dark` or `none`
  - optional category tabs
  - a pager of pills
  - product cards with sold/left bars, a heart (wishlist) and a green basket button that adds the first colour
- **Category showcase:** an orange feature card with the logo badge in a corner notch, next to a carousel of that category.
- **Banners (`promo-banners`):**
  - `trio`: three banners with a round arrow sitting in a notch on one side
  - `duo`: two wide banners with the arrow in a notch on the top edge
- **Brands:** wordmark circles that open `/shop?brand=`.
- **Services (`services-section`):** coloured service cards (network design, VoIP, VPN, servers) with an icon badge in a top notch. `layout` is a carousel beside an intro text, or a grid.
- **Footer:** a green panel with an orange social tab, link columns, trust seals and a white card holding the logo, about text, address, phones and email.
- **Shop URL:** `?tag=` narrows the shop to a merchandising tag (e.g. `/shop?tag=stock` from the «محصولات استوک» panel). Search understands common computer spellings (موس/ماوس, گرافیک/RTX, رم/DDR5, مودم/روتر, لپ تاپ/لپ‌تاپ).

**Its 33 blocks, by category:**
- **Header and footer:** `site-header`, `site-footer`
- **Hero and layout:** `hero-split`, `page-header`
- **Merchandising:** `category-strip`, `deal-panel`, `product-panel`, `category-showcase`, `brand-strip`, `product-grid`
- **Store pages:** `shop-listing`, `product-detail`, `product-info`, `cart-view`, `checkout-form`, `wishlist-grid`, `compare-table`, `auth-form`
- **Content:** `services-section`, `services-strip`, `post-showcase`, `post-grid`, `post-article`, `testimonials`, `faq-tabs`, `about-intro`, `about-text`, `contact-details`, `rich-text`
- **Calls to action:** `promo-banners`, `stock-notify`, `contact-cta`, `newsletter`

The hero bump, the banner and service-card notches, the logo badge's corner notch and the footer's social tab are SVG paths sized from the element (`composables/notch.ts`). They keep their shape at every width and follow the theme colours.

**Themes:** `forest` (the design), `ocean`, `plum`, `night` (dark).
- `primary`: the deep green of the nav bar, hero, basket buttons and footer
- `accent`: the orange of bars, badges, the cart and the discount panel
- `highlight`: the sand of the newest-products panel, the gaming card and the page headers
- derived in `main.css`: the brighter nav green, the lighter orange panel, the salmon and pale tints, grey-green bars and the deal timers' red

Where the browser supports relative colours (`lab(from …)`), the gaming card, the brand circles and the timer red follow the canvas lightness. This keeps them readable on dark themes; older browsers fall back to plain `color-mix`.

## Theming

The theme lives in `src/theme/presets.ts`, each preset created with `defineTheme`. A preset sets:
- colors (primary, onPrimary, accent, onAccent, ink, inkMuted, canvas, surface, highlight, rating)
- a `radius` scale
- a `tint` strength
- the font

The site stores `{ preset, overrides }`. Core turns the result into `--theme-*` CSS variables. Tailwind reads them through `@theme inline`, so `bg-primary`, `text-ink`, `bg-tint` and so on follow the theme. Every tint is derived with `color-mix`, so changing one primary color re-tints the whole template.

In dev, the round button at the bottom-left opens a theme panel: presets, colors, radius and tint, plus "copy JSON". In a production build, add `?theme` to the URL to show it.

## Builder bridge

When the template runs inside the builder's iframe, it talks over `postMessage` on channel `template-builder`. Allowed origins come from `VITE_BUILDER_ORIGINS`, comma-separated.

- Inbound messages:
  - `site:replace`
  - `theme:set`
  - `block:update`
  - `edit:set` (turns on selection outlines)
  - `navigate`
- Outbound messages:
  - `template:ready` (includes every block's field schema)
  - `block:selected`
  - `route:changed`

## Layout and responsiveness

- Designed desktop-first at 1440 and checked at 375 / 768 / 1024 / 1280 / 1920 / 2560.
- `page-container` gives fluid gutters up to 96rem (1536px). Above that, content is held in a centered 80rem container while background bands (waves, tint) still run full width.
  - template-4 overrides this with a fixed 83rem container. Content is 1328px wide at 1440, as in its design, and stays that wide on larger screens.
- `bleed-x` lets carousels scroll to the screen edge.

## Adding the next template

1. `bun run new`, which creates `template-N`.
2. Build that design's blocks in `template-N/src/blocks`, its presets and its `site.ts`. Anything generic belongs in `packages/core` so later templates get it too.
3. `bun run dev N`, then `bun run build N`.

## Notes

- **Font:** IRANYekanX (weights 100–900, Persian digits via `ss02`) is bundled from our frontend. Check that its license covers serving it on customer domains before going live.
- **Images:** all imagery in template-1 is original SVG made for this template (products, hero, categories, blog, avatars, logo). Each one is an `image` field the customer can replace.
- **Trust seals:** these are generic placeholders. Real eNamad/Samandehi seals must be the official embed code issued to each store.
- **template-2 images:** all product, hero, blog, telephone and app art is original SVG, drawn for this template.
  - The brand "logos" are plain text wordmarks, not the brands' official logos. Swap in artwork the store is licensed to use.
  - The QR code in `app-download` is decorative. Replace it with a real QR code for the store's app link.
  - Product names and prices are demo data.
- **template-3 images:** all product, hero, banner, blog, service-icon and trust-seal art is original SVG drawn for this template. Product names, prices, reviews and the contact details (`info@shop.example`, phone numbers, address) are demo data.
  - The store name «همه‌کالا» is a placeholder: the design only says «لوگو».
  - The «۱ روز گذشته» price-update line is a block setting (`priceNote`), not live data. Connect it to the store's real price history or clear it.
- **template-4 images:** all product, hero, banner, category, service, blog and trust-seal art is original SVG drawn for this template.
  - The store name «کاج‌تک» and its pine logo are placeholders made for this template. Each one is a setting.
  - The brand circles are plain text wordmarks, not the brands' official logos.
  - Product names, prices, stock counts and reviews are demo data. So are the contact details (`info@kajtech.example`, phone numbers, address).
  - Template-4 keeps the product page's «زمان بروزرسانی قیمت» line from template-3, so the `priceNote` note under template-3 applies here too.

## Templates 6–14 (page-based storefronts)

Nine RTL digital-goods stores by one design family. They run and build like every other template (`bun run dev 6`), but are made of **pages and components instead of builder blocks**: there is no `site.ts`, so the builder cannot edit them yet.

| Run | Brand | Look |
| --- | --- | --- |
| `bun run dev 6` | تکانو (Tekano) | Clean marketplace: white cards, coral-red accent |
| `bun run dev 7` | زیگ (Zig) | Editorial and bold: warm off-white, lime, big type, ⌘K search |
| `bun run dev 8` | پرتو (Porto) | Soft glass, pastel gradients, floating pill header |
| `bun run dev 9` | ولت (Volt) | Dark-first tech, electric blue, spec-heavy |
| `bun run dev 10` | مینو (Mino) | Minimal Swiss: sharp corners, hairlines, orange accent |
| `bun run dev 11` | نوبار (Nobar) | Fresh emerald marketplace with a mega menu |
| `bun run dev 12` | آرکا (Arka) | Warm coral, arches, ticket cut-outs |
| `bun run dev 13` | پیکو (Piko) | Playful neo-pop: thick outlines, hard shadows, stickers |
| `bun run dev 14` | ساتیا (Satia) | Quiet premium: navy and gold hairlines |

**Pages in each:** home, shop (filters, sort and search in the URL), categories, product, compare, cart, checkout and success, sign-in with a one-time code (demo: any 5 digits), account (orders, order, addresses, wishlist, profile), blog and post, about, contact, FAQ, 404. All have dark mode and a mobile nav.

```
template-6/src/
├─ main.ts        store key, layouts, page transition
├─ routes.ts      every page and its address
├─ pages/  layouts/  components/  composables/
└─ styles/main.css   colours and component classes
```

The shared logic is in `packages/storefront`: a change there reaches all nine. To connect a real backend, replace `src/data/catalog.ts` and the composables; the pages stay as they are. Cart, wishlist, compare list and account are kept in `localStorage` under each store's own key. Product photos load from Unsplash and the Vazirmatn font from Google Fonts.

## template-15 (نوگپ)

A plum and white landing site for an online-chat product, laid out after raychat.io. Run it with `bun run dev 15`. It is block-based like templates 1–5, so the builder can edit all of it. It has no shop.

**Pages:** home, features, pricing (monthly/yearly switch), contact, faq, terms, login, signup, 404 and `/blocks`.

**What is special in this design:**
- **Rails:** every section sits between two vertical hairlines (`rail` in `main.css`), with dotted (`paper-dots`) and squared (`paper-squares`) papers.
- **3D robot (`components/robot/robot.ts`):** modelled in code with three.js, so there is no model file. It turns to the pointer, opens its eyes when the pointer is near, and hops when clicked. three.js is its own chunk (about 146 kB gzipped), loaded after the page. A flat drawing (`RobotFace.vue`) stands in until then, or when WebGL is missing. It stops rendering off screen and stays still under `prefers-reduced-motion`.
- **Header:** sticky, with four mega menus (hover, click or keyboard), a playing chat demo in the product menu, a language menu, and a sheet menu on phones. Leave a menu's label empty to hide it.
- **Tablet (`tablet-showcase`):** tilts flat as the page scrolls. Its three screens are HTML drawn at 1000×638 and scaled to fit; set a tab's `image` to use a screenshot.
- **Feature tour (`feature-tour`):** a sticky list with reading progress beside five animated SVG scenes. An item's `image` replaces its scene.
- **Chart, reviews and characters:** bars grow on screen, quotes appear word by word, and three drawn characters take turns asking the robot.

**Its 17 blocks, by category:**
- **Header and footer:** `site-header`, `site-footer`
- **Hero and layout:** `hero-robot`, `page-header`
- **Media:** `tablet-showcase`, `persona-chat`
- **Content:** `benefits-grid`, `feature-tour`, `compare-table`, `stats-chart`, `faq-accordion`, `rich-text`
- **Commerce and social:** `pricing-plans`, `logo-marquee`, `testimonials`
- **Calls to action:** `contact-form`, `auth-form`

Mega menus, footer columns and FAQ sections are flat lists in the builder: items with the same `group` form a column. Comparison rows separate their cells with `|`; «بله» and «خیر» become icons.

**Themes:** `plum` (the design), `ocean`, `forest`, `night` (dark). `primary` also colours the robot, the scenes and the tablet screens; `accent` is the near-black «شروع رایگان» button.

**Placeholders to replace:** the brand, logo, texts, prices, customers, reviews, chart figures, seals and contact details are all invented for the demo. Nothing was copied from raychat.io's files. The contact and sign-in forms check their input but send nothing; the comments in `ContactForm.vue` and `AuthForm.vue` mark where to call an API. The language links are placeholders too.

## template-16 (گذر)

A gold and slate site for an immigration consultancy, laid out after go2tr.com. Run it with `bun run dev 16`. It is block-based like templates 1–5 and 15, so the builder can edit its pages. It has no shop.

**Pages:** home, countries (filter by goal or region), a guide per country for study, work and investment (`/countries/:slug/:path?`), offers, cases, magazine and articles, about, contact, booking, assessment, login, terms, 404 and `/blocks`.

**What is special in this design:**
- **White column:** each block's frame is itself the white column with hairlines at both sides (`.block-frame` in `main.css`). A block that needs the full width, like the header, carries the class `t16-full`.
- **Header:** a sticky bar with a six-tab mega menu, site search (it also matches Arabic «ي» and «ك») and a full-screen menu on phones.
- **Promo strip:** rotating seasonal messages in four colour tones, each with its own drawn flowers. It pauses under the pointer.
- **Hero video (`hero-video`):** set a video link to play it. Until then the button plays a short photo story from `content/story.ts`.
- **Assessment (`assessment-form`):** eight questions, one at a time, with the answers collected on a sheet beside them. The questions change with the goal. It then lists three countries with the reasons for each. The questions and rules are in `questions.ts`, and any answer can be reopened from the sheet.
- **Booking (`booking-form`):** session type, day and hour. If the visitor has done the assessment, its sheet can go with the request.
- **Artwork:** the service objects, sample visas, certificates and dotted world map are SVG drawn in `components/art`.

**Its 33 blocks, by purpose:**
- **Header and footer:** `site-header`, `promo-strip`, `site-footer`
- **Hero and layout:** `hero-video`, `cases-hero`, `page-intro`, `not-found`
- **Countries and services:** `service-cards`, `country-grid`, `country-directory`, `country-hero`, `country-guide`, `offer-list`
- **Trust:** `case-cards`, `review-cards`, `reason-panel`, `licence-wall`, `value-cards`, `milestone-curve`, `office-tabs`, `about-story`
- **Content:** `article-cards`, `article-view`, `faq-accordion`, `rich-text`
- **Calls to action:** `cta-panel`, `installment-panel`, `social-panel`, `app-strip`
- **Forms:** `assessment-form`, `booking-form`, `contact-form`, `auth-form`

Countries, cases, offers and articles are data, not block settings: edit them in `src/content`. `guide.ts` builds every country guide from the figures in `countries.ts`.

**Themes:** `gold` (the design), `lagoon`, `brick`, `night` (dark).

**Placeholders to replace:** the brand, logo, texts, cases, reviews, licences, offices, prices and contact details are invented. The country figures (tuition, living costs, salaries, processing times) are rough samples, not advice; replace them before the site goes live, because the guides and the assessment both use them. Photos load from Unsplash. Nothing was copied from go2tr.com's files. The booking, contact and sign-in forms check their input but send nothing.

## template-17 (تاروپود)

A dark, amber product page for a website theme, laid out after the sales page of the نادر WordPress theme (rtlr.ir/248410). Run it with `bun run dev 17`. It is block-based like templates 1–5, 15 and 16, so the builder can edit its pages. It has no shop.

**Pages:** home, full-size preview of each ready-made site (`/demos/:slug`), buy (`/buy`), terms, 404 and `/blocks`.

**What is special in this design:**
- **Threads (`components/art/WaveField.vue`):** the lines behind the hero are drawn on a canvas and part around the pointer. Without a pointer the gap wanders by itself.
- **Backdrop (`LoomBackdrop.vue`):** four vertical threads with sliding squares, and small weaving tools that tip in 3D as the page scrolls. It belongs to the header block and can be switched off there. The middle of it fades below the hero, so nothing sits behind the text.
- **Mini sites (`components/demo`):** the sixteen sites are drawn by code from `content/demos.ts`, not screenshots. The same component fills the gallery cards, the preview page and the buy page. It uses container queries, so it adapts to the width of its own box.
- **Gallery (`demo-gallery`):** a card scrolls through its site under the pointer, or in the middle of the screen on phones. A card can also take a tall screenshot (`image`) and its own link (`href`).
- **Preview (`demo-preview`):** shows a site at desktop, tablet or phone width, with next, previous and buy buttons. It hides the header and footer while it is open.
- **Video playlist (`video-playlist`):** give an item a video file or an Aparat or YouTube link to play it. Until then it plays an animated scene from `components/scenes`, with working play, scrub and full-screen controls.
- **Feature index (`feature-index`):** the numbering runs through all groups, and the side menu follows the scroll.

**Its 12 blocks, by purpose:**
- **Header and footer:** `site-header`, `site-footer`
- **Hero and layout:** `hero-waves`, `not-found`
- **Showing the product:** `demo-gallery`, `demo-preview`, `video-playlist`
- **Content:** `stat-band`, `feature-index`, `faq-list`, `rich-text`
- **Buying:** `licence-form`

**Themes:** three pairs, `saffron` (the design), `indigo` and `madder`, each with a `-light` half. The button in the header switches between the halves.

**Placeholders to replace:** the brand, logo, texts, features, licence prices and support terms are invented, and so are the businesses in the mini sites. Photos load from Unsplash. Nothing was copied from the original's files. The buy form checks its input but sends nothing.
