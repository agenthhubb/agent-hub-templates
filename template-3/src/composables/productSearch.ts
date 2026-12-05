import type { CatalogData, Product } from '@templates/core'

/** Lower-case, unify Arabic/Persian letters and digits, collapse spaces and half-spaces. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/[‌\s]+/g, ' ')
    .trim()
}

/** Persian spellings shoppers type for Latin model names (and back). */
const aliases: Array<[string, string]> = [
  ['ردمی', 'redmi'],
  ['گلکسی', 'galaxy'],
  ['آیفون', 'iphone'],
  ['ایفون', 'iphone'],
  ['مک بوک', 'macbook'],
  ['مکبوک', 'macbook'],
  ['ویوو بوک', 'vivobook'],
  ['ایرپاد', 'buds'],
  ['ایربادز', 'buds'],
  ['پاوربانک', 'power'],
  ['کنون', 'canon'],
  ['کانن', 'canon'],
  ['پالس', 'pulse'],
  ['اسپرسو', 'espresso'],
  ['ایرفرایر', 'airfryer'],
  ['هودی', 'hoodie'],
  ['سویشرت', 'hoodie'],
  ['کتونی', 'sneakers'],
  ['کتانی', 'sneakers'],
  ['عطر', 'parfum'],
]

function variants(query: string): string[] {
  const q = normalize(query)
  const out = new Set([q])
  for (const [fa, en] of aliases) {
    if (q.includes(fa)) out.add(q.replace(fa, en))
    if (q.includes(en)) out.add(q.replace(en, fa))
  }
  return [...out]
}

/** Products whose title, subtitle, brand or category matches every word of the query. */
export function searchProducts(data: CatalogData, query: string): Product[] {
  const qs = variants(query)
  if (!qs[0]) return data.products
  return data.products.filter((p) => {
    const brand = data.brands.find((b) => b.id === p.brandId)
    const category = data.categories.find((c) => c.id === p.categoryId)
    const hay = normalize(`${p.title} ${p.subtitle ?? ''} ${brand?.name ?? ''} ${brand?.slug ?? ''} ${category?.title ?? ''}`)
    return qs.some((q) => q.split(' ').every((word) => hay.includes(word)))
  })
}
