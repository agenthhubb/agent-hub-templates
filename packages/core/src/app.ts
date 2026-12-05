import { computed, createApp, reactive, ref, watchEffect } from 'vue'
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { connectBuilder } from './bridge'
import PageView from './components/PageView.vue'
import SiteRoot from './components/SiteRoot.vue'
import { SITE_CONTEXT, type SiteContext } from './context'
import { createRegistry } from './registry'
import { applyTheme, resolveTheme } from './theme'
import type { SiteDocument, TemplateDefinition } from './types'

export interface TemplateAppOptions {
  /** parent origins allowed to drive the template (defaults to VITE_BUILDER_ORIGINS) */
  builderOrigins?: string[]
}

function envOrigins(): string[] {
  const raw = (import.meta.env.VITE_BUILDER_ORIGINS as string | undefined) ?? ''
  return raw.split(',').map((s) => s.trim()).filter(Boolean)
}

export function createTemplateApp(template: TemplateDefinition, options: TemplateAppOptions = {}) {
  const site = reactive(structuredClone(template.site)) as SiteDocument
  const registry = createRegistry(template.blocks)
  const theme = computed(() => resolveTheme(template.themes, site.theme))
  const editing = ref(new URLSearchParams(window.location.search).has('edit'))

  const context: SiteContext = {
    template: { id: template.id, name: template.name },
    site,
    registry,
    themes: template.themes,
    theme,
    editing,
    setTheme: (selection) => {
      site.theme = selection
    },
  }

  const routes: RouteRecordRaw[] = site.pages.map((page) => ({
    path: page.path,
    name: page.id,
    component: PageView,
    props: { pageId: page.id },
  }))
  routes.push({ path: '/:pathMatch(.*)*', name: '__catch-all', component: PageView, props: { pageId: 'not-found' } })

  const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
    scrollBehavior(to, _from, saved) {
      if (saved) return saved
      if (to.hash) return { el: to.hash, behavior: 'smooth', top: 96 }
      return { top: 0 }
    },
  })

  router.afterEach((to) => {
    const page = site.pages.find((p) => p.id === to.name)
    document.title = page && page.title !== site.meta.title ? `${page.title} | ${site.meta.name}` : site.meta.title
    const description = page?.description ?? site.meta.description
    if (description) {
      let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]')
      if (!tag) {
        tag = document.createElement('meta')
        tag.name = 'description'
        document.head.append(tag)
      }
      tag.content = description
    }
  })

  watchEffect(() => applyTheme(theme.value))
  watchEffect(() => {
    document.documentElement.lang = site.meta.lang
    document.documentElement.dir = site.meta.dir
  })

  const app = createApp(SiteRoot)
  app.provide(SITE_CONTEXT, context)
  app.use(router)
  connectBuilder(context, router, options.builderOrigins ?? envOrigins())

  return {
    app,
    router,
    context,
    mount: (selector = '#app') => router.isReady().then(() => app.mount(selector)),
  }
}
