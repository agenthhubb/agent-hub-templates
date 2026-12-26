import { defineTheme } from '@templates/core'

/**
 * Theme presets offered by the builder. `plum` is the design as delivered.
 * primary = titles' coloured half, icons, filled buttons, the robot's ears and eyes;
 * accent = the near-black plum of the «شروع رایگان» button;
 * highlight = the small apricot shape in the hero.
 */
const base = { radius: 1, font: 'IRANYekanX', fontFeatures: '"ss02"', tint: 4 }

export const presets = [
  defineTheme({
    ...base,
    id: 'plum',
    label: 'آلویی',
    colors: {
      primary: '#7a2071',
      onPrimary: '#ffffff',
      accent: '#1d0319',
      onAccent: '#ffffff',
      ink: '#0b0b0d',
      inkMuted: '#71717b',
      canvas: '#ffffff',
      surface: '#ffffff',
      highlight: '#fbd7a5',
      rating: '#f0a020',
    },
  }),
  defineTheme({
    ...base,
    id: 'ocean',
    label: 'اقیانوس',
    colors: {
      primary: '#1457c8',
      onPrimary: '#ffffff',
      accent: '#04122e',
      onAccent: '#ffffff',
      ink: '#0a0d14',
      inkMuted: '#6c7382',
      canvas: '#ffffff',
      surface: '#ffffff',
      highlight: '#a9e4f2',
      rating: '#f0a020',
    },
  }),
  defineTheme({
    ...base,
    id: 'forest',
    label: 'جنگل',
    colors: {
      primary: '#0f7355',
      onPrimary: '#ffffff',
      accent: '#03211a',
      onAccent: '#ffffff',
      ink: '#0a100d',
      inkMuted: '#6b7670',
      canvas: '#ffffff',
      surface: '#ffffff',
      highlight: '#f6d98c',
      rating: '#f0a020',
    },
  }),
  defineTheme({
    ...base,
    id: 'night',
    label: 'شب',
    colors: {
      primary: '#cf6fc2',
      onPrimary: '#1b0518',
      accent: '#f3e6f1',
      onAccent: '#1d0319',
      ink: '#f4f1f5',
      inkMuted: '#a39ca8',
      canvas: '#121015',
      surface: '#1a171e',
      highlight: '#7a5a2c',
      rating: '#f0b040',
    },
  }),
]
