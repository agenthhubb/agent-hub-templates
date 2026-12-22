import { defineTheme } from '@templates/core'

/**
 * Theme presets offered by the builder. `mint` is the design as delivered.
 * primary = the pharmacy green (buttons, active links, prices' accents, stars);
 * accent = the charcoal of the button tails, «خرید» pills and the dark heart button;
 * highlight = the mint of the hero, chips, discount badges and the product tabs bar.
 */
export const presets = [
  defineTheme({
    id: 'mint',
    label: 'نعنایی',
    colors: {
      primary: '#1fa65b',
      onPrimary: '#ffffff',
      accent: '#353836',
      onAccent: '#ffffff',
      ink: '#121a16',
      inkMuted: '#8b8f8d',
      canvas: '#ffffff',
      surface: '#ffffff',
      highlight: '#d1edde',
      rating: '#1fa65b',
    },
    radius: 1,
    font: 'IRANYekanX',
    fontFeatures: '"ss02"',
    tint: 0,
  }),
  defineTheme({
    id: 'ocean',
    label: 'آبی دریایی',
    colors: {
      primary: '#1c74c9',
      onPrimary: '#ffffff',
      accent: '#22303f',
      onAccent: '#ffffff',
      ink: '#121a24',
      inkMuted: '#878e98',
      canvas: '#ffffff',
      surface: '#ffffff',
      highlight: '#d8e9fa',
      rating: '#1c74c9',
    },
    radius: 1,
    font: 'IRANYekanX',
    fontFeatures: '"ss02"',
    tint: 0,
  }),
  defineTheme({
    id: 'rose',
    label: 'گلبهی',
    colors: {
      primary: '#d4487a',
      onPrimary: '#ffffff',
      accent: '#3b2731',
      onAccent: '#ffffff',
      ink: '#1f1419',
      inkMuted: '#958a8f',
      canvas: '#ffffff',
      surface: '#ffffff',
      highlight: '#fae0e9',
      rating: '#d4487a',
    },
    radius: 1.1,
    font: 'IRANYekanX',
    fontFeatures: '"ss02"',
    tint: 0,
  }),
  defineTheme({
    id: 'night',
    label: 'شب',
    colors: {
      primary: '#2fbf72',
      onPrimary: '#06140c',
      accent: '#e7efea',
      onAccent: '#101714',
      ink: '#e9f0ec',
      inkMuted: '#97a39d',
      canvas: '#0f1513',
      surface: '#18201c',
      highlight: '#1f3a2c',
      rating: '#2fbf72',
    },
    radius: 1,
    font: 'IRANYekanX',
    fontFeatures: '"ss02"',
    tint: 0,
  }),
]
