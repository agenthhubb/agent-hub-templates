import { createApp, type Component } from 'vue'
import { createRouter, createWebHistory, type RouteLocationNormalized, type RouteRecordRaw } from 'vue-router'
import StorefrontRoot from './components/StorefrontRoot.vue'
import { setStoreKey } from './state'

declare module 'vue-router' {
  interface RouteMeta {
    /** key of the layout that wraps the page (`default` when empty) */
    layout?: string
    /** false for an unknown slug or id: the visitor gets the 404 page at the same address */
    exists?: (to: RouteLocationNormalized) => boolean
  }
}

export interface StorefrontOptions {
  /** prefix of the store's localStorage keys */
  key: string
  /** must hold a catch-all route named `not-found` */
  routes: RouteRecordRaw[]
  layouts: { default: Component } & Record<string, Component>
  transition?: string
}

export function createStorefrontApp({ key, routes, layouts, transition }: StorefrontOptions) {
  setStoreKey(key)

  const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
    scrollBehavior(to, from, saved) {
      if (to.path === from.path && !to.hash) return saved ?? false
      const position = saved ?? (to.hash ? { el: to.hash, behavior: 'smooth' as const } : { top: 0 })
      // wait for the old page to fade out before moving
      return transition ? new Promise((done) => setTimeout(() => done(position), 200)) : position
    },
  })

  router.beforeEach((to) => {
    if (to.meta.exists?.(to) !== false) return true
    return { name: 'not-found', params: { pathMatch: to.path.slice(1).split('/') }, query: to.query, hash: to.hash }
  })

  const app = createApp(StorefrontRoot, { layouts, transition })
  app.use(router)

  return {
    app,
    router,
    mount: (selector = '#app') => router.isReady().then(() => app.mount(selector)),
  }
}
