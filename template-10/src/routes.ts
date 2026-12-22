import { getPost, getProduct, orders } from '@templates/storefront'
import type { RouteRecordRaw } from 'vue-router'

/** `exists: false` shows the 404 page at the same address */
export const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: () => import('./pages/index.vue') },
  { path: '/shop', name: 'shop', component: () => import('./pages/shop.vue') },
  { path: '/categories', name: 'categories', component: () => import('./pages/categories.vue') },
  { path: '/product/:slug', name: 'product', component: () => import('./pages/product/[slug].vue'), meta: { exists: (to) => !!getProduct(String(to.params.slug)) } },
  { path: '/compare', name: 'compare', component: () => import('./pages/compare.vue') },
  { path: '/cart', name: 'cart', component: () => import('./pages/cart.vue') },
  { path: '/checkout', name: 'checkout', component: () => import('./pages/checkout/index.vue'), meta: { layout: 'blank' } },
  { path: '/checkout/success', name: 'checkout-success', component: () => import('./pages/checkout/success.vue') },
  { path: '/auth', name: 'auth', component: () => import('./pages/auth.vue'), meta: { layout: 'blank' } },
  { path: '/account', name: 'account', component: () => import('./pages/account/index.vue') },
  { path: '/account/orders', name: 'orders', component: () => import('./pages/account/orders/index.vue') },
  { path: '/account/orders/:id', name: 'order', component: () => import('./pages/account/orders/[id].vue'), meta: { exists: (to) => orders.some((o) => o.id === to.params.id) } },
  { path: '/account/addresses', name: 'addresses', component: () => import('./pages/account/addresses.vue') },
  { path: '/account/wishlist', name: 'wishlist', component: () => import('./pages/account/wishlist.vue') },
  { path: '/account/profile', name: 'profile', component: () => import('./pages/account/profile.vue') },
  { path: '/blog', name: 'blog', component: () => import('./pages/blog/index.vue') },
  { path: '/blog/:slug', name: 'post', component: () => import('./pages/blog/[slug].vue'), meta: { exists: (to) => !!getPost(String(to.params.slug)) } },
  { path: '/about', name: 'about', component: () => import('./pages/about.vue') },
  { path: '/contact', name: 'contact', component: () => import('./pages/contact.vue') },
  { path: '/faq', name: 'faq', component: () => import('./pages/faq.vue') },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('./pages/not-found.vue') },
]
