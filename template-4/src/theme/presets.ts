import { defineTheme } from '@templates/core'

/**
 * Theme presets offered by the builder. `forest` is the design as delivered.
 * primary = deep green (nav bar, hero, basket buttons, footer, titles);
 * accent = vivid orange (bars, badges, cart, the discount panel);
 * highlight = warm sand (newest-products panel, gaming card, category bar).
 */
export const presets = [
  defineTheme({
    id: 'forest',
    label: 'سبز جنگلی',
    colors: {
      primary: '#023a2d',
      onPrimary: '#ffffff',
      accent: '#fa4e02',
      onAccent: '#ffffff',
      ink: '#222222',
      inkMuted: '#8a8a8a',
      canvas: '#fcfcfc',
      surface: '#ffffff',
      highlight: '#f7e2c5',
      rating: '#f8b81c',
    },
    radius: 1,
    font: 'IRANYekanX',
    fontFeatures: '"ss02"',
    tint: 0,
  }),
  defineTheme({
    id: 'ocean',
    label: 'سرمه‌ای',
    colors: {
      primary: '#12305f',
      onPrimary: '#ffffff',
      accent: '#f59e0b',
      onAccent: '#1b1404',
      ink: '#1d2230',
      inkMuted: '#858b99',
      canvas: '#fbfcfe',
      surface: '#ffffff',
      highlight: '#dfe8f6',
      rating: '#f8b81c',
    },
    radius: 1,
    font: 'IRANYekanX',
    fontFeatures: '"ss02"',
    tint: 0,
  }),
  defineTheme({
    id: 'plum',
    label: 'آلبالویی',
    colors: {
      primary: '#4a1636',
      onPrimary: '#ffffff',
      accent: '#ff3d6e',
      onAccent: '#ffffff',
      ink: '#24181f',
      inkMuted: '#8f8790',
      canvas: '#fdfbfc',
      surface: '#ffffff',
      highlight: '#f6e0e6',
      rating: '#f8b81c',
    },
    radius: 1.15,
    font: 'IRANYekanX',
    fontFeatures: '"ss02"',
    tint: 0,
  }),
  defineTheme({
    id: 'night',
    label: 'شب',
    colors: {
      primary: '#0f6b52',
      onPrimary: '#ffffff',
      accent: '#ff6a2a',
      onAccent: '#ffffff',
      ink: '#eef1f0',
      inkMuted: '#97a09d',
      canvas: '#111614',
      surface: '#1a201e',
      highlight: '#2d2a24',
      rating: '#f8c51c',
    },
    radius: 1,
    font: 'IRANYekanX',
    fontFeatures: '"ss02"',
    tint: 0,
  }),
]
