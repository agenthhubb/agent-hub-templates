import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

/** One filter kept in the address (`?tag=…`), so a filtered list can be linked to and survives Back. */
export function useQueryFilter(key: string) {
  const route = useRoute()
  const router = useRouter()
  return computed<string>({
    get: () => String(route.query[key] ?? ''),
    set: (value) => void router.replace({ query: { ...route.query, [key]: value || undefined } }),
  })
}

/** Drops every filter in one go; one `replace` per filter would keep only the last. */
export function useClearQuery() {
  const router = useRouter()
  return () => void router.replace({ query: {} })
}
