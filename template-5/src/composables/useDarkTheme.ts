import { useSite } from '@templates/core'
import { computed } from 'vue'

/** Relative luminance of a #rrggbb colour (0 = black, 1 = white). */
function luminance(hex: string) {
  const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex.trim())
  if (!m) return 1
  const [r, g, b] = m.slice(1).map((h) => {
    const c = Number.parseInt(h, 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
}

/** True when the active theme paints a dark page (the night preset or a custom dark one). */
export function useDarkTheme() {
  const { theme } = useSite()
  return computed(() => luminance(theme.value.colors.canvas) < 0.2)
}
