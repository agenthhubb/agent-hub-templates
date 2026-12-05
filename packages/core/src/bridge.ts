import type { Router } from 'vue-router'
import type { SiteContext } from './context'
import type { BlockInstance, BlockSettings, SiteDocument, ThemeSelection } from './types'

/**
 * postMessage bridge between a template running inside the builder's iframe
 * and the builder. Disabled unless the page is framed AND the parent origin
 * is in the allow-list (VITE_BUILDER_ORIGINS, comma separated).
 */
export const BUILDER_CHANNEL = 'template-builder'

export type BuilderInbound =
  | { type: 'site:replace'; site: SiteDocument }
  | { type: 'theme:set'; theme: ThemeSelection }
  | { type: 'block:update'; id: string; props?: Record<string, unknown>; settings?: BlockSettings }
  | { type: 'edit:set'; editing: boolean }
  | { type: 'navigate'; path: string }

export type BuilderOutbound =
  | { type: 'template:ready'; template: SiteContext['template']; blocks: unknown; themes: unknown }
  | { type: 'block:selected'; id: string; blockType: string }
  | { type: 'route:changed'; path: string }

function findBlock(site: SiteDocument, id: string): BlockInstance | undefined {
  const all = [...site.layout.header, ...site.layout.footer, ...site.pages.flatMap((p) => p.blocks)]
  return all.find((b) => b.id === id)
}

export function connectBuilder(ctx: SiteContext, router: Router, origins: string[]): () => void {
  if (typeof window === 'undefined' || window.parent === window || origins.length === 0) return () => {}

  const post = (message: BuilderOutbound) => {
    for (const origin of origins) window.parent.postMessage({ channel: BUILDER_CHANNEL, ...message }, origin)
  }

  const onMessage = (event: MessageEvent) => {
    if (event.source !== window.parent || !origins.includes(event.origin)) return
    const data = event.data as ({ channel?: string } & BuilderInbound) | null
    if (!data || data.channel !== BUILDER_CHANNEL) return
    switch (data.type) {
      case 'site:replace':
        Object.assign(ctx.site, data.site)
        break
      case 'theme:set':
        ctx.setTheme(data.theme)
        break
      case 'block:update': {
        const block = findBlock(ctx.site, data.id)
        if (!block) return
        if (data.props) block.props = { ...block.props, ...data.props }
        if (data.settings) block.settings = { ...block.settings, ...data.settings }
        break
      }
      case 'edit:set':
        ctx.editing.value = data.editing
        break
      case 'navigate':
        router.push(data.path)
        break
    }
  }

  const onClick = (event: MouseEvent) => {
    if (!ctx.editing.value) return
    const frame = (event.target as Element | null)?.closest<HTMLElement>('[data-block-id]')
    event.preventDefault()
    if (frame) post({ type: 'block:selected', id: frame.dataset.blockId!, blockType: frame.dataset.blockType! })
  }

  window.addEventListener('message', onMessage)
  document.addEventListener('click', onClick, true)
  const stopRoute = router.afterEach((to) => post({ type: 'route:changed', path: to.fullPath }))
  post({ type: 'template:ready', template: ctx.template, blocks: ctx.registry.describe(), themes: ctx.themes })

  return () => {
    window.removeEventListener('message', onMessage)
    document.removeEventListener('click', onClick, true)
    stopRoute()
  }
}
