import { getProductById, type Order } from '../data/catalog'
import { useToast } from './useToast'

/** Shared bits for account and blog pages. */
export const orderSteps = ['ثبت سفارش', 'پردازش', 'ارسال', 'تحویل']
export const orderReach = (s: Order['status']) => ({ processing: 1, shipped: 2, delivered: 3, cancelled: -1 })[s]
export function orderLines(o: Order) {
  return o.items.map((it) => ({ ...it, product: getProductById(it.productId)! }))
}
export function useShare() {
  return async (title: string) => {
    try {
      if (navigator.share) await navigator.share({ title, url: location.href })
      else {
        await navigator.clipboard.writeText(location.href)
        useToast().push('لینک کپی شد', 'success')
      }
    } catch {}
  }
}
