import type { ThemeConfig, ThemeSelection } from './types'

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v)
}

function deepMerge<T>(base: T, patch: unknown): T {
  if (!isObject(patch)) return base
  const out: Record<string, unknown> = { ...(base as Record<string, unknown>) }
  for (const [key, value] of Object.entries(patch)) {
    if (value === undefined) continue
    out[key] = isObject(value) && isObject(out[key]) ? deepMerge(out[key], value) : value
  }
  return out as T
}

/** Preset + user overrides → the theme to apply. Unknown preset falls back to the first one. */
export function resolveTheme(presets: ThemeConfig[], selection: ThemeSelection): ThemeConfig {
  const preset = presets.find((p) => p.id === selection.preset) ?? presets[0]
  if (!preset) throw new Error('[theme] template has no theme presets')
  return deepMerge(preset, selection.overrides)
}

/** Every theme value as a CSS custom property. Derived tints live in core.css. */
export function themeToCssVars(theme: ThemeConfig): Record<string, string> {
  const c = theme.colors
  return {
    '--theme-primary': c.primary,
    '--theme-on-primary': c.onPrimary,
    '--theme-accent': c.accent,
    '--theme-on-accent': c.onAccent,
    '--theme-ink': c.ink,
    '--theme-ink-muted': c.inkMuted,
    '--theme-canvas': c.canvas,
    '--theme-surface': c.surface,
    '--theme-highlight': c.highlight,
    '--theme-rating': c.rating,
    '--theme-radius-scale': String(theme.radius),
    '--theme-font': `"${theme.font}"`,
    '--theme-font-features': theme.fontFeatures ?? 'normal',
    '--theme-tint-amount': `${theme.tint ?? 19}%`,
  }
}

export function applyTheme(theme: ThemeConfig, target: HTMLElement = document.documentElement) {
  for (const [key, value] of Object.entries(themeToCssVars(theme))) target.style.setProperty(key, value)
  target.dataset.theme = theme.id
}
