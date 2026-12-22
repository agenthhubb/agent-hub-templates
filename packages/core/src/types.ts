import type { Component } from 'vue'

/* ──────────────────────────────────────────────────────────────────────────
 * Block schema
 *
 * A block is one section of a page (hero, product carousel, footer…).
 * Its definition carries everything the builder needs: a label for the
 * palette, the editable fields, and the default (demo) content. The Vue
 * component receives the merged props: `{ ...defaults, ...instance.props }`.
 * ────────────────────────────────────────────────────────────────────────── */

export type FieldType =
  | 'text'
  | 'textarea'
  /** short text where `**word**` renders bold — used by mixed-weight titles */
  | 'richtext'
  | 'number'
  | 'boolean'
  | 'select'
  | 'color'
  | 'image'
  | 'link'
  | 'icon'
  /** repeatable group: `fields` describes one item */
  | 'list'
  /** a product query (see CollectionQuery) */
  | 'collection'

export interface FieldOption {
  label: string
  value: string
}

export interface Field {
  key: string
  label: string
  type: FieldType
  help?: string
  placeholder?: string
  options?: FieldOption[]
  min?: number
  max?: number
  step?: number
  /** item schema for `list` fields */
  fields?: Field[]
  /** label of one list item, e.g. "خدمت" */
  itemLabel?: string
  maxItems?: number
}

export type BlockCategory =
  | 'header'
  | 'footer'
  | 'hero'
  | 'commerce'
  | 'content'
  | 'social'
  | 'cta'
  | 'media'
  | 'layout'

export type BlockSlot = 'page' | 'header' | 'footer'

/** Frame settings every block gets for free (handled by BlockRenderer). */
export interface BlockSettings {
  /** keep the block in the document but do not render it */
  hidden?: boolean
  /** id for in-page links (`#faq`) */
  anchor?: string
  /** vertical room around the block */
  spacing?: 'none' | 'sm' | 'md' | 'lg'
  /**
   * Page surface behind the block. Consecutive `tint` blocks share one
   * continuous background; the template styles the edges where it starts/ends.
   */
  surface?: 'canvas' | 'tint'
}

export interface BlockInstance<P extends object = Record<string, unknown>> {
  /** stable id, unique within the site */
  id: string
  /** BlockDefinition.type */
  type: string
  props?: Partial<P>
  settings?: BlockSettings
}

export interface BlockDefinition<P extends object = any> {
  /** unique within a template, kebab-case: `product-carousel` */
  type: string
  /** palette label shown in the builder */
  label: string
  description?: string
  category: BlockCategory
  component: Component
  fields: Field[]
  /** demo content; also the fallback for every missing prop */
  defaults: P
  /** default frame settings */
  settings?: BlockSettings
  /** where the block may be placed (default: page) */
  slots?: BlockSlot[]
  /** set when the block needs a route param, e.g. product detail needs `:slug` */
  requires?: Array<'product'>
}

/* ──────────────────────────────────────────────────────────────────────────
 * Site document — the JSON the builder edits and the template renders.
 * ────────────────────────────────────────────────────────────────────────── */

export interface PageDocument {
  id: string
  /** vue-router path; may contain params (`/product/:slug`) */
  path: string
  title: string
  description?: string
  blocks: BlockInstance[]
}

export interface SiteMeta {
  name: string
  /** default document title */
  title: string
  description?: string
  lang: string
  dir: 'rtl' | 'ltr'
  logo?: string
  favicon?: string
}

export interface SiteDocument<D extends CatalogData = CatalogData> {
  meta: SiteMeta
  theme: ThemeSelection
  layout: {
    header: BlockInstance[]
    footer: BlockInstance[]
  }
  pages: PageDocument[]
  data: D
}

/* ──────────────────────────────────────────────────────────────────────────
 * Theme
 * ────────────────────────────────────────────────────────────────────────── */

export interface ThemeColors {
  /** brand colour: big panels, primary buttons */
  primary: string
  /** text/icons on primary */
  onPrimary: string
  /** secondary action colour: arrows, links, icon strokes */
  accent: string
  onAccent: string
  /** main text */
  ink: string
  /** secondary text */
  inkMuted: string
  /** page background */
  canvas: string
  /** cards */
  surface: string
  /** decorative 3D objects */
  highlight: string
  /** rating star */
  rating: string
}

export interface ThemeConfig {
  id: string
  label: string
  colors: ThemeColors
  /** multiplies every corner radius of the template; 1 = as designed */
  radius: number
  /** font-family name; the template ships the @font-face */
  font: string
  /** CSS font-feature-settings, e.g. `"ss02"` for Persian digits in IRANYekanX */
  fontFeatures?: string
  /** how strongly primary tints the soft backgrounds, 0–40 (%) */
  tint?: number
}

export type DeepPartial<T> = { [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K] }

export interface ThemeSelection {
  /** ThemeConfig.id of a preset shipped with the template */
  preset: string
  /** user edits on top of the preset */
  overrides?: DeepPartial<Omit<ThemeConfig, 'id' | 'label'>>
}

/* ──────────────────────────────────────────────────────────────────────────
 * Catalog — shared commerce data model, so blocks of any template can read
 * the same store data.
 * ────────────────────────────────────────────────────────────────────────── */

export interface Product {
  id: string
  slug: string
  title: string
  /** in the store currency (toman) */
  price: number
  compareAtPrice?: number
  images: string[]
  categoryId: string
  brandId?: string
  /** free tags used by collections: `bestseller`, `new`… */
  tags?: string[]
  inStock: boolean
  rating?: number
  description?: string
  /** secondary line under the title, e.g. the English model name */
  subtitle?: string
  /** key specifications (product page, compare table, featured offers) */
  specs?: ProductSpec[]
  /** colour options; the cart keeps the chosen colour's name */
  colors?: ProductColor[]
  /** units sold, for "bestsellers" sorting */
  sold?: number
  /** ISO date the product was listed, for "newest" sorting */
  addedAt?: string
  /** units left in stock (sales progress bars, "only N left") */
  stock?: number
  /** ISO date a limited-time offer on this product ends (card timers) */
  offerEndsAt?: string
  /** short selling points listed in the buy box */
  highlights?: string[]
  /** ISO date the stock on sale expires (medicines, cosmetics, food) */
  expiresAt?: string
  /** product-page tabs, rendered by <ProseText>: how to use, warnings, storage */
  usage?: string
  warnings?: string
  storage?: string
  /** the store's own review of the product (ProseText) */
  expertReview?: string
  /** customer questions and the store's answers */
  questions?: ProductQuestion[]
}
export interface ProductQuestion {
  id: string
  author: string
  question: string
  /** empty while the store has not answered yet */
  answer?: string
  /** ISO date */
  date?: string
}

export interface ProductSpec {
  label: string
  value: string
}

export interface ProductColor {
  name: string
  /** swatch colour */
  hex: string
  /** picture of the product in this colour; shown when the colour is chosen */
  image?: string
}

export interface Category {
  id: string
  slug: string
  title: string
  image?: string
  parentId?: string
  /** icon name from the template's icon set (category tabs, menus) */
  icon?: string
}

export interface Post {
  id: string
  slug: string
  title: string
  cover: string
  /** ISO date */
  date: string
  excerpt?: string
  author?: string
  readMinutes?: number
  tags?: string[]
  /**
   * Article text, rendered by <ProseText>: blank line between blocks,
   * `## ` / `### ` headings, `- ` list items, `> ` quote, `**bold**` inline.
   */
  body?: string
}

export interface Review {
  id: string
  author: string
  avatar?: string
  /** subtitle under the name, e.g. "خریدار عینک پورش" */
  role?: string
  text: string
  rating: number
  /** ISO date */
  date?: string
  productId?: string
  /** whether the reviewer recommends the product (undefined = no opinion) */
  recommend?: boolean
  /** per-criterion scores 0–5, e.g. { کیفیت: 4.5, امکانات: 4 } */
  scores?: Record<string, number>
}

export interface Brand {
  id: string
  name: string
  logo?: string
  /** URL segment for brand pages / shop filters */
  slug?: string
}

export interface CatalogData {
  products: Product[]
  categories: Category[]
  posts: Post[]
  reviews: Review[]
  brands: Brand[]
}

export interface CollectionQuery {
  source: 'all' | 'tag' | 'category' | 'ids' | 'related'
  /** tag name, category id, or comma-separated ids */
  value?: string
  limit?: number
}

/* ──────────────────────────────────────────────────────────────────────────
 * Template
 * ────────────────────────────────────────────────────────────────────────── */

export interface TemplateDefinition {
  id: string
  name: string
  blocks: BlockDefinition[]
  themes: ThemeConfig[]
  site: SiteDocument
}
