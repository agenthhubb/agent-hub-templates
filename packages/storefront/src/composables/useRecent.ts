import { computed } from 'vue'
import { getProductById, type Product } from '../data/catalog'
import { useState } from '../state'

export function useRecent() {
  const ids = useState<number[]>('recent', () => [])
  const items = computed(() => ids.value.map(getProductById).filter(Boolean) as Product[])
  function track(id: number) {
    ids.value = [id, ...ids.value.filter((x) => x !== id)].slice(0, 12)
  }
  return { ids, items, track }
}
