import { defineTheme } from '@templates/core'

export const presets = [
  defineTheme({
    id: 'default',
    label: 'پیش‌فرض',
    colors: {
      primary: '#2f6bff',
      onPrimary: '#ffffff',
      accent: '#ff8a3d',
      onAccent: '#ffffff',
      ink: '#14161a',
      inkMuted: '#7c828d',
      canvas: '#ffffff',
      surface: '#ffffff',
      highlight: '#9ca0fc',
      rating: '#fb7687',
    },
    radius: 1,
    font: 'IRANYekanX',
    fontFeatures: '"ss02"',
    tint: 8,
  }),
]
