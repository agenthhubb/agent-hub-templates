const faNumber = new Intl.NumberFormat('fa-IR')

/** 12500000 → «۱۲٬۵۰۰٬۰۰۰» */
export function fa(n: number | string): string {
  if (typeof n === 'string') return n.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)])
  return faNumber.format(n)
}

/** Price with the toman unit. */
export function toman(n: number): string {
  return `${fa(n)} تومان`
}

export function discountPercent(price: number, oldPrice?: number): number {
  if (!oldPrice || oldPrice <= price) return 0
  return Math.round(((oldPrice - price) / oldPrice) * 100)
}

export function truncate(text: string, max = 60): string {
  return text.length > max ? `${text.slice(0, max).trim()}…` : text
}
