/**
 * Outlines of the design's notched panels: a rounded rectangle with a round bite
 * taken out where a circle button or badge sits, blended in with small fillets.
 * Coordinates are physical (x grows to the right) because the drawing is an SVG.
 *
 * - `edge: 'left'`   circle centred on the left edge at y = `at` (promo banners)
 * - `edge: 'top'`    circle centred on the top edge at x = `at` (wide banners, service cards)
 * - `edge: 'corner'` circle centred at (`at`, `at2`) near the top-left corner (logo badge)
 * - `edge: 'bottom'` a smooth bump rising into the bottom edge, centred at x = `at`,
 *   `radius` wide on each side and `depth` tall (the side card's pager seat)
 * - `edge: 'top-dip'` the same smooth dip in the top edge (the footer's back-to-top seat)
 */
export interface Notch {
  edge: 'left' | 'top' | 'corner' | 'bottom' | 'top-dip'
  at: number
  at2?: number
  /** radius of the bite (button radius + the gap around it) */
  radius: number
  /** radius of the fillets where the bite meets the edge */
  fillet?: number
  /** `bottom` only: how far the bump rises into the panel */
  depth?: number
}

const f = (v: number) => Math.round(v * 10) / 10

/** clockwise arc from the current point to (x, y) */
const arc = (radius: number, x: number, y: number, sweep: 0 | 1, large: 0 | 1 = 0) => `A${f(radius)} ${f(radius)} 0 ${large} ${sweep} ${f(x)} ${f(y)}`

export function notchedPath(W: number, H: number, R: number, notch?: Notch | null): string {
  if (!W || !H) return ''
  const r = Math.max(0, Math.min(R, W / 2, H / 2))
  if (!notch) return `M${f(r)} 0H${f(W - r)}${arc(r, W, r, 1)}V${f(H - r)}${arc(r, W - r, H, 1)}H${f(r)}${arc(r, 0, H - r, 1)}V${f(r)}${arc(r, r, 0, 1)}Z`

  const n = notch.radius
  const s = notch.fillet ?? 10

  if (notch.edge === 'left') {
    const c = notch.at
    const d = Math.sqrt((n + s) ** 2 - s ** 2)
    const k = n / (n + s)
    return (
      `M${f(r)} 0H${f(W - r)}${arc(r, W, r, 1)}V${f(H - r)}${arc(r, W - r, H, 1)}H${f(r)}${arc(r, 0, H - r, 1)}` +
      `V${f(c + d)}${arc(s, s * k, c + d * k, 1)}${arc(n, s * k, c - d * k, 0)}${arc(s, 0, c - d, 1)}` +
      `V${f(r)}${arc(r, r, 0, 1)}Z`
    )
  }

  if (notch.edge === 'bottom') {
    const c = notch.at
    const w = notch.radius
    const h = notch.depth ?? 28
    const y = H - h
    return (
      `M${f(r)} 0H${f(W - r)}${arc(r, W, r, 1)}V${f(H - r)}${arc(r, W - r, H, 1)}` +
      `H${f(c + w)}C${f(c + w * 0.55)} ${f(H)} ${f(c + w * 0.62)} ${f(y)} ${f(c)} ${f(y)}C${f(c - w * 0.62)} ${f(y)} ${f(c - w * 0.55)} ${f(H)} ${f(c - w)} ${f(H)}` +
      `H${f(r)}${arc(r, 0, H - r, 1)}V${f(r)}${arc(r, r, 0, 1)}Z`
    )
  }

  if (notch.edge === 'top-dip') {
    const c = notch.at
    const w = notch.radius
    const h = notch.depth ?? 28
    return (
      `M${f(r)} 0H${f(c - w)}C${f(c - w * 0.55)} 0 ${f(c - w * 0.62)} ${f(h)} ${f(c)} ${f(h)}C${f(c + w * 0.62)} ${f(h)} ${f(c + w * 0.55)} 0 ${f(c + w)} 0` +
      `H${f(W - r)}${arc(r, W, r, 1)}V${f(H - r)}${arc(r, W - r, H, 1)}H${f(r)}${arc(r, 0, H - r, 1)}V${f(r)}${arc(r, r, 0, 1)}Z`
    )
  }

  if (notch.edge === 'top') {
    const c = notch.at
    const d = Math.sqrt((n + s) ** 2 - s ** 2)
    const k = n / (n + s)
    return (
      `M${f(r)} 0H${f(c - d)}${arc(s, c - d * k, s * k, 1)}${arc(n, c + d * k, s * k, 0)}${arc(s, c + d, 0, 1)}` +
      `H${f(W - r)}${arc(r, W, r, 1)}V${f(H - r)}${arc(r, W - r, H, 1)}H${f(r)}${arc(r, 0, H - r, 1)}V${f(r)}${arc(r, r, 0, 1)}Z`
    )
  }

  // corner: the bite replaces the top-left corner
  const a = notch.at
  const b = notch.at2 ?? notch.at
  const k = n / (n + s)
  const fx = a + Math.sqrt(Math.max(0, (n + s) ** 2 - (s - b) ** 2)) // fillet centre on the top edge
  const fy = b + Math.sqrt(Math.max(0, (n + s) ** 2 - (s - a) ** 2)) // fillet centre on the left edge
  const tTop = [a + (fx - a) * k, b + (s - b) * k] as const
  const tLeft = [a + (s - a) * k, b + (fy - b) * k] as const
  const span = Math.atan2(tLeft[1] - b, tLeft[0] - a) - Math.atan2(tTop[1] - b, tTop[0] - a)
  const large = ((span + Math.PI * 2) % (Math.PI * 2)) > Math.PI ? 1 : 0
  return (
    `M${f(fx)} 0H${f(W - r)}${arc(r, W, r, 1)}V${f(H - r)}${arc(r, W - r, H, 1)}H${f(r)}${arc(r, 0, H - r, 1)}` +
    `V${f(fy)}${arc(s, tLeft[0], tLeft[1], 1)}${arc(n, tTop[0], tTop[1], 0, large as 0 | 1)}${arc(s, fx, 0, 1)}Z`
  )
}
