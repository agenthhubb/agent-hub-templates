import { defineTheme } from '@templates/core'

/**
 * Theme presets offered by the builder. `crimson` is the design as delivered.
 * primary = red panels/buttons, accent = deep navy panels, highlight = the teal
 * used by the newsletter, footer and "special sale" card.
 */
export const presets = [
  defineTheme({
    id: 'crimson',
    label: 'زرشکی',
    colors: {
      primary: '#f2344e',
      onPrimary: '#ffffff',
      accent: '#0b2b44',
      onAccent: '#ffffff',
      ink: '#111111',
      inkMuted: '#8a8a8a',
      canvas: '#ffffff',
      surface: '#ffffff',
      highlight: '#2b5f80',
      rating: '#f5a524',
    },
    radius: 1,
    font: 'IRANYekanX',
    fontFeatures: '"ss02"',
    tint: 0,
  }),
  defineTheme({
    id: 'ocean',
    label: 'اقیانوسی',
    colors: {
      primary: '#1f7ae0',
      onPrimary: '#ffffff',
      accent: '#0f1d3a',
      onAccent: '#ffffff',
      ink: '#0f1420',
      inkMuted: '#8790a0',
      canvas: '#ffffff',
      surface: '#ffffff',
      highlight: '#0e9f9a',
      rating: '#f5a524',
    },
    radius: 1,
    font: 'IRANYekanX',
    fontFeatures: '"ss02"',
    tint: 2,
  }),
  defineTheme({
    id: 'emerald',
    label: 'زمردی',
    colors: {
      primary: '#11a36b',
      onPrimary: '#ffffff',
      accent: '#16302a',
      onAccent: '#ffffff',
      ink: '#0f1915',
      inkMuted: '#86928c',
      canvas: '#ffffff',
      surface: '#ffffff',
      highlight: '#b0783a',
      rating: '#f5a524',
    },
    radius: 1.2,
    font: 'IRANYekanX',
    fontFeatures: '"ss02"',
    tint: 2,
  }),
  defineTheme({
    id: 'night',
    label: 'شب',
    colors: {
      primary: '#ff4a62',
      onPrimary: '#ffffff',
      accent: '#13324d',
      onAccent: '#ffffff',
      ink: '#f2f2f4',
      inkMuted: '#9a9ca6',
      canvas: '#111318',
      surface: '#1b1e25',
      highlight: '#3f86b3',
      rating: '#f5a524',
    },
    radius: 1,
    font: 'IRANYekanX',
    fontFeatures: '"ss02"',
    tint: 0,
  }),
]
