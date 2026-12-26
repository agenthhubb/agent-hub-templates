import { useSite, type ThemeSelection } from '@templates/core'
import { computed } from 'vue'
import { showToast } from './useToast'

const KEY = 't17-mode'
const LIGHT = '-light'
/** the selection as it was before switching, so its own colour edits come back with it */
const kept = new Map<string, ThemeSelection>()

/** Dark/light switch between the two halves of a theme pair. */
export function useMode() {
  const { site, themes, theme, setTheme, editing } = useSite()
  const isLight = computed(() => theme.value.id.endsWith(LIGHT))
  const other = computed(() => (isLight.value ? theme.value.id.slice(0, -LIGHT.length) : theme.value.id + LIGHT))
  const canSwitch = computed(() => themes.some((t) => t.id === other.value))

  function flip() {
    const current = site.theme
    const target = other.value
    kept.set(theme.value.id, current)
    // background and text colours chosen for one mode would be unreadable in the other
    const { radius, font, fontFeatures, tint } = current.overrides ?? {}
    setTheme(kept.get(target) ?? { preset: target, overrides: { radius, font, fontFeatures, tint } })
  }
  function toggle() {
    flip()
    showToast(isLight.value ? 'حالت روشن فعال شد' : 'حالت تیره فعال شد')
    try { localStorage.setItem(KEY, isLight.value ? 'light' : 'dark') } catch { /* private mode */ }
  }
  /** Applies the visitor's last choice; the builder always shows the theme it has set. */
  function restore() {
    if (editing.value || window.parent !== window) return
    let saved: string | null = null
    try { saved = localStorage.getItem(KEY) } catch { /* private mode */ }
    if (saved && canSwitch.value && (saved === 'light') !== isLight.value) flip()
  }
  return { isLight, canSwitch, toggle, restore }
}
