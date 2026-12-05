import { defineTheme } from '@templates/core'

/**
 * Theme presets offered by the builder. `ruby` is the design as delivered
 * (palette E80645 · 8D8D8D · FCFCFC). primary = red panels, buttons and prices;
 * accent = the softer pink of the hero banner; highlight = near-black secondary
 * emphasis; inkMuted = the design's grey.
 */
export const presets = [
  defineTheme({
    id: 'ruby',
    label: 'قرمز یاقوتی',
    colors: {
      primary: '#e80645',
      onPrimary: '#ffffff',
      accent: '#ec3a6e',
      onAccent: '#ffffff',
      ink: '#222222',
      inkMuted: '#8d8d8d',
      canvas: '#fcfcfc',
      surface: '#ffffff',
      highlight: '#2b2b2b',
      rating: '#f8c51c',
    },
    radius: 1,
    font: 'IRANYekanX',
    fontFeatures: '"ss02"',
    tint: 0,
  }),
  defineTheme({
    id: 'violet',
    label: 'بنفش',
    colors: {
      primary: '#6d3fe0',
      onPrimary: '#ffffff',
      accent: '#8b64f0',
      onAccent: '#ffffff',
      ink: '#1e1b2b',
      inkMuted: '#8a879a',
      canvas: '#fcfcfe',
      surface: '#ffffff',
      highlight: '#2a2540',
      rating: '#f8c51c',
    },
    radius: 1,
    font: 'IRANYekanX',
    fontFeatures: '"ss02"',
    tint: 2,
  }),
  defineTheme({
    id: 'teal',
    label: 'سبزآبی',
    colors: {
      primary: '#0b8f7f',
      onPrimary: '#ffffff',
      accent: '#18a896',
      onAccent: '#ffffff',
      ink: '#14201e',
      inkMuted: '#86928f',
      canvas: '#fbfcfc',
      surface: '#ffffff',
      highlight: '#1d2b29',
      rating: '#f8c51c',
    },
    radius: 1.15,
    font: 'IRANYekanX',
    fontFeatures: '"ss02"',
    tint: 2,
  }),
  defineTheme({
    id: 'night',
    label: 'شب',
    colors: {
      primary: '#ff2d63',
      onPrimary: '#ffffff',
      accent: '#c2234f',
      onAccent: '#ffffff',
      ink: '#f1f1f3',
      inkMuted: '#9a9ca6',
      canvas: '#121317',
      surface: '#1c1d23',
      highlight: '#e9e9ee',
      rating: '#f8c51c',
    },
    radius: 1,
    font: 'IRANYekanX',
    fontFeatures: '"ss02"',
    tint: 0,
  }),
]
