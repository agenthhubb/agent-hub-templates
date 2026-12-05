/**
 * Inline icon set (24×24). Static markup only — never user content.
 * Duotone service icons paint their fill with --icon-fill and their stroke with currentColor.
 */
const S = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"'

export const icons = {
  search: `<circle cx="10.5" cy="10.5" r="6.5" fill="currentColor"/><path d="M15.5 15.5 20 20" ${S} stroke-width="3"/>`,
  cart: `<path d="M2.5 3.5h2.2c.6 0 1.1.4 1.2 1l1.6 9.2c.2 1 1 1.8 2.1 1.8h7.8c1 0 1.8-.7 2-1.6l1.3-6.3c.2-.9-.5-1.6-1.4-1.6H6.2" ${S} stroke-width="2"/><path d="M6.4 5.9h13.1c.9 0 1.6.8 1.4 1.6L19.6 14c-.2.9-1 1.5-1.9 1.5H9.6c-1 0-1.9-.7-2.1-1.8Z" fill="currentColor"/><circle cx="9.5" cy="19.5" r="1.7" fill="currentColor"/><circle cx="17" cy="19.5" r="1.7" fill="currentColor"/>`,
  'cart-outline': `<path d="M2.5 3.5h2.2c.6 0 1.1.4 1.2 1l1.6 9.2c.2 1 1 1.8 2.1 1.8h7.8c1 0 1.8-.7 2-1.6l1.3-6.3c.2-.9-.5-1.6-1.4-1.6H6.2" ${S} stroke-width="1.6"/><circle cx="9.5" cy="19.5" r="1.4" ${S} stroke-width="1.6"/><circle cx="17" cy="19.5" r="1.4" ${S} stroke-width="1.6"/>`,
  heart: `<path d="M12 20.3c-.3 0-.6-.1-.8-.3C6.4 16 3 13 3 9.1 3 6.3 5.1 4 7.8 4c1.7 0 3.2.9 4.2 2.2C13 4.9 14.5 4 16.2 4 18.9 4 21 6.3 21 9.1c0 3.9-3.4 6.9-8.2 10.9-.2.2-.5.3-.8.3Z" fill="currentColor"/>`,
  'heart-outline': `<path d="M12 20.3c-.3 0-.6-.1-.8-.3C6.4 16 3 13 3 9.1 3 6.3 5.1 4 7.8 4c1.7 0 3.2.9 4.2 2.2C13 4.9 14.5 4 16.2 4 18.9 4 21 6.3 21 9.1c0 3.9-3.4 6.9-8.2 10.9-.2.2-.5.3-.8.3Z" ${S} stroke-width="1.5"/>`,
  'arrow-left': `<path d="M20 12H4m0 0 5-5m-5 5 5 5" ${S} stroke-width="1.8"/>`,
  'arrow-right': `<path d="M4 12h16m0 0-5-5m5 5-5 5" ${S} stroke-width="1.8"/>`,
  'chevron-left': `<path d="m14.5 6-6 6 6 6" ${S} stroke-width="2"/>`,
  'chevron-right': `<path d="m9.5 6 6 6-6 6" ${S} stroke-width="2"/>`,
  'chevron-down': `<path d="m6 9.5 6 6 6-6" ${S} stroke-width="2"/>`,
  menu: `<path d="M4 7h16M4 12h16M10 17h10" ${S} stroke-width="2"/>`,
  close: `<path d="M6 6l12 12M18 6 6 18" ${S} stroke-width="2"/>`,
  plus: `<path d="M12 5v14M5 12h14" ${S} stroke-width="2"/>`,
  minus: `<path d="M5 12h14" ${S} stroke-width="2"/>`,
  check: `<path d="m5 12.5 4.5 4.5L19 7.5" ${S} stroke-width="2.2"/>`,
  user: `<circle cx="12" cy="8" r="4" ${S} stroke-width="1.8"/><path d="M4.5 20c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5" ${S} stroke-width="1.8"/>`,
  flower: `<path d="M12 3.2c1.7 0 2.9 1.5 2.6 3.2 1.4-1 3.4-.6 4.1 1 .8 1.6-.1 3.4-1.8 3.8 1.6.6 2.3 2.5 1.4 4-.9 1.5-2.8 1.8-4.2.8.1 1.7-1.2 3.2-2.9 3.2s-3-1.5-2.9-3.2c-1.4 1-3.3.7-4.2-.8-.9-1.5-.2-3.4 1.4-4C3.8 10.8 2.9 9 3.7 7.4c.7-1.6 2.7-2 4.1-1C7.5 4.7 8.7 3.2 12 3.2Z" fill="currentColor"/><circle cx="12" cy="11.6" r="2.2" fill="#fff" opacity=".55"/>`,
  phone: `<path d="M5 4.5h3l1.5 4-2 1.3a10.5 10.5 0 0 0 6.7 6.7l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3 6.7 2 2 0 0 1 5 4.5Z" ${S} stroke-width="1.7"/>`,
  'map-pin': `<path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11Z" ${S} stroke-width="1.7"/><circle cx="12" cy="10" r="2.4" ${S} stroke-width="1.7"/>`,
  mail: `<rect x="3.5" y="5.5" width="17" height="13" rx="3" ${S} stroke-width="1.7"/><path d="m4.5 7.5 7.5 5.5 7.5-5.5" ${S} stroke-width="1.7"/>`,
  clock: `<circle cx="12" cy="12" r="8.5" ${S} stroke-width="1.7"/><path d="M12 7.5V12l3 2" ${S} stroke-width="1.7"/>`,
  calendar: `<rect x="3.5" y="5" width="17" height="15" rx="3" ${S} stroke-width="1.7"/><path d="M3.5 10h17M8 3v4M16 3v4" ${S} stroke-width="1.7"/>`,
  instagram: `<rect x="3.5" y="3.5" width="17" height="17" rx="5" ${S} stroke-width="1.8"/><circle cx="12" cy="12" r="4" ${S} stroke-width="1.8"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor"/>`,
  telegram: `<path d="M20.5 4.5 3.6 11.1c-.8.3-.8 1.4 0 1.7l4.1 1.4 1.6 5c.2.7 1.1.9 1.6.3l2.3-2.5 4.3 3.1c.6.4 1.4.1 1.6-.6l2.7-12.8c.2-.9-.6-1.6-1.3-1.2Z" ${S} stroke-width="1.7"/><path d="m7.7 14.2 9-6.2-6.8 7.6" ${S} stroke-width="1.7"/>`,
  whatsapp: `<path d="M4 20l1.2-3.9A8.5 8.5 0 1 1 8 19Z" ${S} stroke-width="1.7"/><path d="M9 8.5c0 3.6 2.9 6.5 6.5 6.5l1-1.8-2.2-1-1 1a4.6 4.6 0 0 1-2.5-2.5l1-1-1-2.2Z" fill="currentColor"/>`,
  eye: `<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" ${S} stroke-width="1.7"/><circle cx="12" cy="12" r="3" ${S} stroke-width="1.7"/>`,
  headset: `<path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2" ${S} stroke-width="1.7"/><rect x="3.5" y="13" width="4" height="6" rx="2" ${S} stroke-width="1.7"/><rect x="16.5" y="13" width="4" height="6" rx="2" ${S} stroke-width="1.7"/><path d="M18.5 19c0 1.5-1.5 2.5-4 2.5" ${S} stroke-width="1.7"/>`,
  sparkle: `<path d="M12 2.5c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7Z" fill="currentColor"/>`,

  trash: `<path d="M4.5 7h15M10 4h4M6.5 7l.9 11.2c.1 1 1 1.8 2 1.8h5.2c1 0 1.9-.8 2-1.8L17.5 7M10 11v5M14 11v5" ${S} stroke-width="1.7"/>`,
  wallet: `<rect x="3.5" y="6" width="17" height="13" rx="3.5" ${S} stroke-width="1.7"/><path d="M6.5 6 14.8 3.6c1-.3 2 .4 2 1.5V6M15.5 12.5h2" ${S} stroke-width="1.7"/>`,
  card: `<rect x="3" y="5.5" width="18" height="13" rx="3" ${S} stroke-width="1.7"/><path d="M3 10h18M7 14.5h4" ${S} stroke-width="1.7"/>`,
  store: `<path d="M4.5 10v8.5c0 .8.7 1.5 1.5 1.5h12c.8 0 1.5-.7 1.5-1.5V10M3.5 8.2 5 4.5h14l1.5 3.7c.4 1.4-.7 2.8-2.2 2.8-1.2 0-2.1-.9-2.3-2-.2 1.1-1.2 2-2.4 2h-1.2c-1.2 0-2.2-.9-2.4-2-.2 1.1-1.1 2-2.3 2-1.5 0-2.6-1.4-2.2-2.8ZM10 20v-4.5h4V20" ${S} stroke-width="1.6"/>`,
  truck: `<path d="M3 6.5h10.5V16H3zM13.5 9.5h3.8l3.2 3.4V16h-7" ${S} stroke-width="1.7"/><circle cx="7" cy="17.5" r="1.8" fill="var(--theme-canvas, #fff)" ${S} stroke-width="1.7"/><circle cx="17" cy="17.5" r="1.8" fill="var(--theme-canvas, #fff)" ${S} stroke-width="1.7"/>`,
  link: `<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" ${S} stroke-width="1.8"/>`,
  message: `<path d="M5 18.5 3.5 21l.6-4.3A8 8 0 1 1 7 19.4Z" ${S} stroke-width="1.7"/><path d="M8.5 10.5h7M8.5 13.5h4.5" ${S} stroke-width="1.7"/>`,
  key: `<circle cx="8" cy="15" r="4.5" ${S} stroke-width="1.7"/><path d="m11.2 11.8 8.3-8.3M16.5 6.5l2.5 2.5M14 9l2 2" ${S} stroke-width="1.7"/>`,
  logout: `<path d="M14 4.5h3.5c1.1 0 2 .9 2 2v11c0 1.1-.9 2-2 2H14M10 16l-4-4 4-4M6 12h9.5" ${S} stroke-width="1.7"/>`,
  edit: `<path d="m14.5 5.5 4 4M4.5 19.5l1-4.5 10.2-10.2a1.8 1.8 0 0 1 2.6 0l1.4 1.4a1.8 1.8 0 0 1 0 2.6L9.5 19l-5 .5Z" ${S} stroke-width="1.7"/>`,
  tag: `<path d="M3.5 12.3V5c0-.8.7-1.5 1.5-1.5h7.3c.4 0 .8.2 1.1.4l7.2 7.2c.6.6.6 1.5 0 2.1l-7.3 7.3c-.6.6-1.5.6-2.1 0l-7.2-7.2c-.3-.3-.5-.6-.5-1Z" ${S} stroke-width="1.7"/><circle cx="8" cy="8" r="1.5" fill="currentColor"/>`,
  gift: `<rect x="4" y="9" width="16" height="11" rx="2" ${S} stroke-width="1.7"/><path d="M3 9h18M12 9v11M12 9c-1-3-5-4.5-5.5-2S10 9 12 9Zm0 0c1-3 5-4.5 5.5-2S14 9 12 9Z" ${S} stroke-width="1.7"/>`,
  info: `<circle cx="12" cy="12" r="8.5" ${S} stroke-width="1.7"/><path d="M12 11v5M12 8h.01" ${S} stroke-width="2"/>`,

  /* duotone service icons */
  award: `<circle cx="12" cy="9.5" r="6" fill="var(--icon-fill)" ${S} stroke-width="1.6"/><path d="M8.8 14.6 7.5 20.5l4.5-2 4.5 2-1.3-5.9" fill="var(--icon-fill)" ${S} stroke-width="1.6"/><circle cx="12" cy="9.5" r="2.6" ${S} stroke-width="1.6"/>`,
  lock: `<rect x="4.5" y="10" width="15" height="11" rx="5" fill="var(--icon-fill)" ${S} stroke-width="1.6"/><path d="M8 10V8a4 4 0 0 1 8 0v2" ${S} stroke-width="1.6"/><path d="M12 14v2.5" ${S} stroke-width="1.8"/>`,
  refund: `<rect x="3.5" y="3.5" width="17" height="17" rx="7" fill="var(--icon-fill)" ${S} stroke-width="1.6"/><path d="M14.6 9.2c-.4-.9-1.4-1.5-2.6-1.5-1.5 0-2.6.8-2.6 2 0 2.6 5.3 1.4 5.3 4.2 0 1.2-1.2 2.1-2.7 2.1-1.3 0-2.4-.6-2.8-1.6M12 6.2v1.5M12 16v1.6" ${S} stroke-width="1.6"/>`,
  delivery: `<path d="M9 6.2c0-1 1.1-1.6 2-1.1l8.7 5.4c.8.5.8 1.7 0 2.2l-8.7 5.4c-.9.5-2-.1-2-1.1Z" fill="var(--icon-fill)" ${S} stroke-width="1.6"/><path d="M2.5 9h3M3.5 12h2.5M2.5 15h3" ${S} stroke-width="1.6"/>`,
  support: `<circle cx="12" cy="12" r="8.5" fill="var(--icon-fill)" ${S} stroke-width="1.6"/><path d="M8.5 13.5c.8 1.4 2 2 3.5 2s2.7-.6 3.5-2" ${S} stroke-width="1.6"/><path d="M9 9.5h.01M15 9.5h.01" ${S} stroke-width="2.4"/>`,
  shield: `<path d="M12 3 19 6v5.5c0 4.4-2.9 7.9-7 9.5-4.1-1.6-7-5.1-7-9.5V6Z" fill="var(--icon-fill)" ${S} stroke-width="1.6"/><path d="m9 12 2 2 4-4" ${S} stroke-width="1.6"/>`,
} as const

export type IconName = keyof typeof icons
