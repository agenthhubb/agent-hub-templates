import { computed } from 'vue'
import { getProductById, type Product } from '../data/catalog'
import { useState } from '../state'
import { useToast } from './useToast'

export function useWishlist() {
  const ids = useState<number[]>('wishlist', () => [])
  const items = computed(() => ids.value.map(getProductById).filter(Boolean) as Product[])
  const has = (id: number) => ids.value.includes(id)
  function toggle(id: number) {
    if (has(id)) {
      ids.value = ids.value.filter((x) => x !== id)
      useToast().push('از علاقه‌مندی‌ها حذف شد')
    } else {
      ids.value = [...ids.value, id]
      useToast().push('به علاقه‌مندی‌ها اضافه شد', 'success')
    }
  }
  return { ids, items, has, toggle }
}
