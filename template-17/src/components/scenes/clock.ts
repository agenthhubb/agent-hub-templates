import { toFaDigits } from '@templates/core'

/** Scenes are pure functions of time, so the player can pause and scrub them. */
const clamp = (n: number) => Math.min(1, Math.max(0, n))
/** 0→1 between two moments, eased */
export const during = (t: number, from: number, to: number) => {
  const k = clamp((t - from) / (to - from))
  return k * k * (3 - 2 * k)
}
/** as much of the text as has been typed by now */
export const typed = (text: string, t: number, from: number, to: number) => text.slice(0, Math.round(text.length * clamp((t - from) / (to - from))))
/** fade up from below, as an inline style */
export const rise = (t: number, at: number, length = 0.45, distance = 14) => {
  const k = during(t, at, at + length)
  return { opacity: k, transform: `translateY(${(1 - k) * distance}px)` }
}
/** pointer position: straight eased moves between [second, x, y] stops */
export function along(t: number, stops: Array<[number, number, number]>) {
  let i = 0
  while (i < stops.length - 1 && t > stops[i + 1]![0]) i++
  const [t0, x0, y0] = stops[i]!
  const [t1, x1, y1] = stops[Math.min(i + 1, stops.length - 1)]!
  const k = t1 > t0 ? during(t, t0, t1) : 1
  return { x: x0 + (x1 - x0) * k, y: y0 + (y1 - y0) * k }
}
export const minutes = (seconds: number) => toFaDigits(`${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`)
