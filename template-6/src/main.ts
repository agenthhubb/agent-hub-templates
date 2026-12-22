import './styles/main.css'
import { createStorefrontApp } from '@templates/storefront'
import BlankLayout from './layouts/blank.vue'
import DefaultLayout from './layouts/default.vue'
import { routes } from './routes'

createStorefrontApp({
  key: 'tekano',
  routes,
  layouts: { default: DefaultLayout, blank: BlankLayout },
  transition: 'page',
}).mount('#app')
