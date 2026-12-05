/**
 * SVG path for a polygon with rounded corners — for panels whose outline CSS
 * can't draw (notches, slanted edges), recomputed from the element's size.
 * Each point is `[x, y, radius]`; concave corners round just as well.
 */
export type ShapePoint = readonly [x: number, y: number, radius?: number]

const K = 0.5523 // cubic approximation of a quarter circle

export function roundedPath(points: readonly ShapePoint[]): string {
  const n = points.length
  if (n < 3) return ''
  const r = (v: number) => Math.round(v * 10) / 10
  const corners = points.map((p, i) => {
    const prev = points[(i - 1 + n) % n]!
    const next = points[(i + 1) % n]!
    const [x, y, radius = 0] = p
    const lenPrev = Math.hypot(prev[0] - x, prev[1] - y) || 1
    const lenNext = Math.hypot(next[0] - x, next[1] - y) || 1
    const d = Math.max(0, Math.min(radius, lenPrev / 2, lenNext / 2))
    const a = [x + ((prev[0] - x) / lenPrev) * d, y + ((prev[1] - y) / lenPrev) * d] as const
    const b = [x + ((next[0] - x) / lenNext) * d, y + ((next[1] - y) / lenNext) * d] as const
    return { a, b, x, y }
  })
  let path = `M${r(corners[0]!.b[0])} ${r(corners[0]!.b[1])}`
  for (let i = 1; i <= n; i++) {
    const c = corners[i % n]!
    path += `L${r(c.a[0])} ${r(c.a[1])}`
    const c1 = [c.a[0] + (c.x - c.a[0]) * K, c.a[1] + (c.y - c.a[1]) * K]
    const c2 = [c.b[0] + (c.x - c.b[0]) * K, c.b[1] + (c.y - c.b[1]) * K]
    path += `C${r(c1[0]!)} ${r(c1[1]!)} ${r(c2[0]!)} ${r(c2[1]!)} ${r(c.b[0])} ${r(c.b[1])}`
  }
  return `${path}Z`
}
