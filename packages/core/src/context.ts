import { computed, inject, onBeforeUnmount, watchEffect, type ComputedRef, type InjectionKey, type Ref } from 'vue'
import { useRoute } from 'vue-router'
import { findPost, findProduct, queryProducts } from './catalog'
import type { BlockRegistry } from './registry'
import type { CollectionQuery, SiteDocument, ThemeConfig, ThemeSelection } from './types'

export interface SiteContext {
  template: { id: string; name: string }
  /** reactive site document — the builder may replace parts of it at runtime */
  site: SiteDocument
  registry: BlockRegistry
  themes: ThemeConfig[]
  theme: ComputedRef<ThemeConfig>
  /** true inside the builder canvas (`?edit`): links are inert, blocks are selectable */
  editing: Ref<boolean>
  setTheme(selection: ThemeSelection): void
}

export const SITE_CONTEXT: InjectionKey<SiteContext> = Symbol('site-context')

export function useSite(): SiteContext {
  const ctx = inject(SITE_CONTEXT)
  if (!ctx) throw new Error('[template] useSite() called outside createTemplateApp()')
  return ctx
}

export function useCatalog() {
  const { site } = useSite()
  return computed(() => site.data)
}

/** Product addressed by the `:slug` route param (first product when there is none — handy in the builder). */
export function useCurrentProduct() {
  const { site } = useSite()
  const route = useRoute()
  return computed(() => findProduct(site.data, route.params.slug as string | undefined))
}

export function useProducts(query: () => CollectionQuery) {
  const { site } = useSite()
  const current = useCurrentProduct()
  return computed(() => queryProducts(site.data, query(), current.value))
}

/** Post addressed by the `:slug` route param (first post when there is none). */
export function useCurrentPost() {
  const { site } = useSite()
  const route = useRoute()
  return computed(() => findPost(site.data, route.params.slug as string | undefined))
}

/**
 * Lets a block name the document after its content (product, article…).
 * Pass a getter; `null` keeps the page title. Restored when the block unmounts,
 * unless the router has already named the next page.
 */
export function useDocumentTitle(title: () => string | null | undefined) {
  const { site } = useSite()
  let previous: string | null = null
  let own = ''
  watchEffect(() => {
    const value = title()
    if (!value) return
    previous ??= document.title
    own = `${value} | ${site.meta.name}`
    document.title = own
  })
  onBeforeUnmount(() => {
    if (previous && document.title === own) document.title = previous
  })
}
