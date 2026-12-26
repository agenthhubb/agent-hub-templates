import { defineTheme, type ThemeColors } from '@templates/core'

/**
 * Themes come in pairs: `x` (dark, as designed) and `x-light`. The sun/moon button in the header
 * switches between the two halves of whichever pair the site uses (see useMode.ts).
 * primary = filled buttons and tiles; accent = the same hue for text, outlines and lit threads (darker in the light half);
 * highlight = the band behind stats and list rows.
 */
const make = (id: string, label: string, colors: ThemeColors) =>
  defineTheme({ id, label, colors, radius: 1, font: 'IRANYekanX', fontFeatures: '"ss02"', tint: 8 })

export const presets = [
  make('saffron', 'زعفرانی، شب', { primary: '#ffb21a', onPrimary: '#221a02', accent: '#ffb21a', onAccent: '#221a02', ink: '#eef1e2', inkMuted: '#a7ae90', canvas: '#12140c', surface: '#1d2113', highlight: '#171a0f', rating: '#ffb21a' }),
  make('saffron-light', 'زعفرانی، روز', { primary: '#ffb21a', onPrimary: '#221a02', accent: '#8a5800', onAccent: '#ffffff', ink: '#1d2210', inkMuted: '#5f6648', canvas: '#f3f4e9', surface: '#fbfcf3', highlight: '#eceeda', rating: '#b87700' }),
  make('indigo', 'نیلی، شب', { primary: '#7fb2ff', onPrimary: '#06152e', accent: '#7fb2ff', onAccent: '#06152e', ink: '#e8eefb', inkMuted: '#95a3bf', canvas: '#0c111c', surface: '#161e30', highlight: '#111828', rating: '#ffc75a' }),
  make('indigo-light', 'نیلی، روز', { primary: '#2f62c9', onPrimary: '#ffffff', accent: '#234c9f', onAccent: '#ffffff', ink: '#131c30', inkMuted: '#56637d', canvas: '#f1f4fa', surface: '#fbfcff', highlight: '#e6ebf6', rating: '#b87700' }),
  make('madder', 'روناسی، شب', { primary: '#ff8a66', onPrimary: '#2b0d04', accent: '#ff8a66', onAccent: '#2b0d04', ink: '#f6ebe6', inkMuted: '#b8a097', canvas: '#17100e', surface: '#261a17', highlight: '#1e1512', rating: '#ffc75a' }),
  make('madder-light', 'روناسی، روز', { primary: '#b8442a', onPrimary: '#ffffff', accent: '#8f321d', onAccent: '#ffffff', ink: '#2b1813', inkMuted: '#755f57', canvas: '#f8f1ed', surface: '#fffbf9', highlight: '#f1e5df', rating: '#b87700' }),
]
