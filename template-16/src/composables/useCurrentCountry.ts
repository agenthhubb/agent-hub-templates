import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { countries, findCountry, paths, type PathId } from '@/content/countries'

/** Country and path addressed by `/countries/:slug/:path?`; without a param, the block's own choice (handy in the builder). */
export function useCurrentCountry(fallback: () => string) {
  const route = useRoute()
  const country = computed(() => (route.params.slug ? (findCountry(route.params.slug) ?? null) : (findCountry(fallback()) ?? countries[0]!)))
  const path = computed<PathId>(() => paths.find((p) => p.id === route.params.path)?.id ?? 'study')
  const known = computed(() => !route.params.path || paths.some((p) => p.id === route.params.path))
  return { country: computed(() => (known.value ? country.value : null)), path }
}
