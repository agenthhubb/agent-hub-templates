import { defineTheme } from '@templates/core'

/**
 * Theme presets offered by the builder. `gold` is the design as delivered.
 * primary = the gold of buttons, stars and small accents;
 * accent = the slate of dark buttons and banners;
 * highlight = the cream behind the mega menu's tabs, notes and the assessment sheet.
 */
const base = { radius: 1, font: 'IRANYekanX', fontFeatures: '"ss02"', tint: 8 }

export const presets = [
  defineTheme({
    ...base,
    id: 'gold',
    label: 'طلایی',
    colors: { primary: '#dfb048', onPrimary: '#2c3a41', accent: '#37474f', onAccent: '#ffffff', ink: '#37474f', inkMuted: '#66757d', canvas: '#fcfcfb', surface: '#ffffff', highlight: '#fdf7ea', rating: '#f5c945' },
  }),
  defineTheme({
    ...base,
    id: 'lagoon',
    label: 'فیروزه‌ای',
    colors: { primary: '#3fb3a6', onPrimary: '#0b2b2f', accent: '#17414a', onAccent: '#ffffff', ink: '#1d3c44', inkMuted: '#5d747a', canvas: '#fbfcfc', surface: '#ffffff', highlight: '#ecf7f5', rating: '#f5c945' },
  }),
  defineTheme({
    ...base,
    id: 'brick',
    label: 'آجری',
    colors: { primary: '#dd7d55', onPrimary: '#33180d', accent: '#4b2f2b', onAccent: '#ffffff', ink: '#43302c', inkMuted: '#7a6863', canvas: '#fdfcfb', surface: '#ffffff', highlight: '#fcf1eb', rating: '#f0b43c' },
  }),
  defineTheme({
    ...base,
    id: 'night',
    label: 'شب',
    colors: { primary: '#e2b856', onPrimary: '#20282c', accent: '#2f3d44', onAccent: '#ffffff', ink: '#eceff0', inkMuted: '#a2afb5', canvas: '#12181b', surface: '#182024', highlight: '#262a26', rating: '#f5c945' },
  }),
]
