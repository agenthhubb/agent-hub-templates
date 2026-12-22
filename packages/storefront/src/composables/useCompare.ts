import { computed } from 'vue'
import { getProductById, type Product } from '../data/catalog'
import { useState } from '../state'
import { fa } from '../utils/format'
import { useToast } from './useToast'

export const COMPARE_LIMIT = 4

export function useCompare() {
  const ids = useState<number[]>('compare', () => [])
  const items = computed(() => ids.value.map(getProductById).filter(Boolean) as Product[])
  const has = (id: number) => ids.value.includes(id)
  function toggle(id: number) {
    if (has(id)) return void (ids.value = ids.value.filter((x) => x !== id))
    if (ids.value.length >= COMPARE_LIMIT) return useToast().push(`حداکثر ${fa(COMPARE_LIMIT)} کالا قابل مقایسه است`, 'error')
    ids.value = [...ids.value, id]
    useToast().push('به لیست مقایسه اضافه شد', 'success')
  }
  const clear = () => (ids.value = [])
  return { ids, items, has, toggle, clear }
}
