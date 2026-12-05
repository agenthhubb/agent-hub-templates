/**
 * Generates the demo product illustrations (transparent SVG, front / angle / side views).
 *   bun scripts/generate-products.ts
 * Re-run after changing a palette below; output goes to public/media/products.
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

type Shape = 'wayfarer' | 'aviator' | 'clubmaster' | 'cateye' | 'round' | 'rect'

interface Spec {
  id: string
  shape: Shape
  frame: [string, string] // top → bottom gradient
  lens: [string, string, string] // top, middle, bottom
  /** tortoise blotches on the frame */
  tortoise?: boolean
  /** palm-tree reflection inside the lens */
  palms?: boolean
  /** clear optical lens */
  clear?: boolean
  /** metal wire colour (aviator / round / clubmaster rim) */
  wire?: string
}

const specs: Spec[] = [
  { id: 'p1', shape: 'wayfarer', frame: ['#3a3a3d', '#111113'], lens: ['#3b3b3e', '#1d1d20', '#0b0b0c'] },
  { id: 'p2', shape: 'aviator', frame: ['#eef0f3', '#9ea3ab'], wire: '#b9bdc4', lens: ['#0b3c8c', '#1d8fe6', '#7fd3ff'], palms: true },
  { id: 'p3', shape: 'clubmaster', frame: ['#6b3a1c', '#2e150a'], tortoise: true, wire: '#c9a24c', lens: ['#1aa3dc', '#5fcff4', '#d4f5ff'] },
  { id: 'p4', shape: 'wayfarer', frame: ['#5cc8f5', '#239fd8'], lens: ['#3a3a3a', '#1a1a1a', '#060606'] },
  { id: 'p5', shape: 'cateye', frame: ['#e04a5a', '#a51c2d'], lens: ['#4a2a22', '#2a1712', '#120806'] },
  { id: 'p6', shape: 'round', frame: ['#f1d58c', '#b88a2f'], wire: '#c99b3f', lens: ['#1f5a41', '#3f8f68', '#9fdcb9'] },
  { id: 'p7', shape: 'aviator', frame: ['#f5dc94', '#b88a2f'], wire: '#c99b3f', lens: ['#4b2a10', '#99602c', '#e2b07a'] },
  { id: 'p8', shape: 'wayfarer', frame: ['#f9c9d6', '#e98fa9'], lens: ['#c2477a', '#e47aa3', '#f7c3d6'] },
  { id: 'p9', shape: 'round', frame: ['#3a3a3d', '#111113'], wire: '#1b1b1d', lens: ['#ffffff', '#f3f7fb', '#ffffff'], clear: true },
  { id: 'p10', shape: 'rect', frame: ['#7a4521', '#33180a'], tortoise: true, lens: ['#ffffff', '#f3f7fb', '#ffffff'], clear: true },
]

/* left-lens geometry (viewer's left); the right lens is mirrored around x = 160 */
const LENS: Record<Shape, string> = {
  wayfarer:
    'M27 29C27 25.5 29 24 33 24H135C140.5 24 143 27 142 32.5L137 72C134 93 122 103 102 103H68C48 103 36.5 93 31.5 77Z',
  aviator:
    'M34 26C62 18 118 18 142 27C149 30 150 41 146 56C139 90 117 110 87 110C55 110 31 93 25 65C21 45 23 31 34 26Z',
  clubmaster: 'M32 50C32 33 54 26 90 26C126 26 146 35 146 54C146 86 122 108 90 108C56 108 32 86 32 50Z',
  cateye:
    'M18 26C44 33 104 30 140 29C148 29 151 34 149 44C143 84 122 104 90 104C56 104 34 86 26 58C23 46 20 36 18 26Z',
  round: 'M40 64C40 37 61 18 90 18C119 18 140 37 140 64C140 91 119 110 90 110C61 110 40 91 40 64Z',
  rect: 'M30 34C30 28 34 25 40 25H136C142 25 145 28 145 34V82C145 96 136 104 122 104H52C38 104 30 96 30 82Z',
}

const FRAME: Partial<Record<Shape, string>> = {
  wayfarer:
    'M13 27C13 18 19 13 30 13H139C150 13 155 20 153.5 31L147.5 74C144 100 128 114 103 114H67C42 114 27 101 21.5 81Z',
  cateye:
    'M4 14C36 21 98 19 141 18C155 18 162 27 159.5 42C153 90 128 115 90 115C50 115 23 93 15 61C11 43 8 28 4 14Z',
  clubmaster: 'M19 46C19 23 46 14 90 14C134 14 159 25 159 46L156 50C150 40 128 33 90 33C54 33 32 39 23 52Z',
  rect: 'M19 33C19 21 27 15 40 15H136C150 15 156 22 156 34V83C156 103 143 115 123 115H52C32 115 19 103 19 84Z',
}

const BRIDGE: Record<Shape, string> = {
  wayfarer: 'M150 22C156 17.5 164 17.5 170 22V35C164 31 156 31 150 35Z',
  cateye: 'M152 26C157 22 163 22 168 26V38C163 34.5 157 34.5 152 38Z',
  clubmaster: 'M150 28C156 23 164 23 170 28V40C164 35 156 35 150 40Z',
  rect: 'M149 27C155 22 165 22 171 27V39C165 34.5 155 34.5 149 39Z',
  aviator: '',
  round: '',
}

function mirrorGroup(content: string) {
  return `<g>${content}</g><g transform="matrix(-1 0 0 1 320 0)">${content}</g>`
}

function tortoise(id: string) {
  const spots = [
    [28, 20, 9, 5], [55, 24, 12, 6], [86, 18, 8, 4], [112, 26, 13, 5], [138, 19, 7, 4],
    [40, 40, 7, 4], [128, 42, 9, 4], [20, 70, 6, 9], [150, 60, 5, 8], [70, 108, 10, 4], [110, 108, 9, 4],
  ]
  return `<pattern id="${id}" width="160" height="130" patternUnits="userSpaceOnUse">${spots
    .map(([x, y, rx, ry], i) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${i % 3 === 0 ? '#c27a32' : '#1c0b04'}" opacity="${i % 3 === 0 ? 0.55 : 0.6}" transform="rotate(${(i * 37) % 60 - 30} ${x} ${y})"/>`)
    .join('')}</pattern>`
}

function palms(clip: string) {
  // two palm silhouettes and a horizon line reflected in the lens
  const palm = (x: number, s: number) =>
    `<g transform="translate(${x} 112) scale(${s})" fill="#062a5c"><path d="M-2 0C-1-14 1-30 6-44L9-43C4-30 3-14 3 0Z"/><path d="M7-44C-6-50-18-46-24-38C-12-44-2-44 6-41Z"/><path d="M7-44C-2-58-16-60-24-56C-12-56-2-52 6-42Z"/><path d="M8-44C14-58 28-60 36-54C24-55 15-51 9-42Z"/><path d="M8-44C22-48 34-42 38-33C27-40 17-41 9-41Z"/><path d="M7-45C8-56 6-64 0-70C8-64 11-56 9-45Z"/></g>`
  return `<g clip-path="url(#${clip})"><rect x="0" y="86" width="320" height="40" fill="#0a3f86" opacity=".55"/>${palm(58, 1)}${palm(98, 0.8)}${palm(122, 0.6)}${palm(212, 0.9)}${palm(250, 0.65)}</g>`
}

function glasses(s: Spec, uid: string) {
  const lensPath = LENS[s.shape]
  const framePath = FRAME[s.shape]
  const defs = [
    `<linearGradient id="${uid}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.frame[0]}"/><stop offset="1" stop-color="${s.frame[1]}"/></linearGradient>`,
    `<linearGradient id="${uid}l" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="${s.lens[0]}"/><stop offset=".55" stop-color="${s.lens[1]}"/><stop offset="1" stop-color="${s.lens[2]}"/></linearGradient>`,
    `<clipPath id="${uid}c"><path d="${lensPath}"/><path d="${lensPath}" transform="matrix(-1 0 0 1 320 0)"/></clipPath>`,
    s.tortoise ? tortoise(`${uid}t`) : '',
  ].join('')

  const lensOpacity = s.clear ? 0.35 : 1
  const lens = `<path d="${lensPath}" fill="url(#${uid}l)" opacity="${lensOpacity}"/>`
  const reflections = `<g clip-path="url(#${uid}c)" opacity="${s.clear ? 0.5 : 1}"><path d="M20 120L95 0H125L50 120Z" fill="#fff" opacity="${s.clear ? 0.35 : 0.13}"/><path d="M60 120L120 0H130L70 120Z" fill="#fff" opacity="${s.clear ? 0.3 : 0.08}"/><path d="M180 120L255 0H285L210 120Z" fill="#fff" opacity="${s.clear ? 0.35 : 0.13}"/></g>`
  const clearEdge = s.clear ? mirrorGroup(`<path d="${lensPath}" fill="none" stroke="#9fb3c4" stroke-opacity=".5" stroke-width="1.5"/>`) : ''

  let frame = ''
  if (s.shape === 'aviator' || s.shape === 'round') {
    const wire = s.wire ?? s.frame[1]
    frame =
      mirrorGroup(`<path d="${lensPath}" fill="none" stroke="url(#${uid}f)" stroke-width="${s.clear ? 7 : 4.5}"/><path d="${lensPath}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1" transform="translate(0 -1.5)"/>`) +
      (s.shape === 'aviator'
        ? `<path d="M140 23C152 18.5 168 18.5 180 23" fill="none" stroke="${wire}" stroke-width="4" stroke-linecap="round"/><path d="M148 42C154 35 166 35 172 42" fill="none" stroke="${wire}" stroke-width="3.2" stroke-linecap="round"/><path d="M24 34L6 30M296 34L314 30" stroke="${wire}" stroke-width="4" stroke-linecap="round"/>`
        : `<path d="M138 56C146 46 174 46 182 56" fill="none" stroke="${s.clear ? s.frame[1] : wire}" stroke-width="${s.clear ? 6 : 4}" stroke-linecap="round"/><path d="M42 52L18 46M278 52L302 46" stroke="${s.clear ? s.frame[1] : wire}" stroke-width="${s.clear ? 6 : 4}" stroke-linecap="round"/>`)
  } else {
    const fill = `url(#${uid}f)`
    const cut = s.shape === 'clubmaster' ? framePath : `${framePath}${lensPath}`
    const pattern = s.tortoise ? `<path d="${cut}" fill-rule="evenodd" fill="url(#${uid}t)"/>` : ''
    const shine = `<path d="${framePath}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.2" transform="translate(0 1)"/>`
    const rim =
      s.shape === 'clubmaster'
        ? `<path d="${lensPath}" fill="none" stroke="${s.wire}" stroke-width="3.5"/>`
        : ''
    frame =
      mirrorGroup(`<path d="${cut}" fill-rule="evenodd" fill="${fill}"/>${pattern}${shine}${rim}`) +
      `<path d="${BRIDGE[s.shape]}" fill="url(#${uid}f)"/>${s.tortoise ? `<path d="${BRIDGE[s.shape]}" fill="url(#${uid}t)"/>` : ''}` +
      `<path d="M14 24L3 21.5C1 21 0 23 0 25V29C0 31 1 32 3 32L14 34Z" fill="url(#${uid}f)"/><path d="M306 24L317 21.5C319 21 320 23 320 25V29C320 31 319 32 317 32L306 34Z" fill="url(#${uid}f)"/>`
  }

  // the frame is cut where the lens sits (lens drawn on top)
  const lenses = mirrorGroup(lens) + (s.palms ? palms(`${uid}c`) : '') + reflections + clearEdge
  const order = s.shape === 'aviator' || s.shape === 'round' ? lenses + frame : frame + lenses
  const browOverlay =
    s.shape === 'clubmaster'
      ? mirrorGroup(`<path d="${framePath}" fill="url(#${uid}f)"/><path d="${framePath}" fill="url(#${uid}t)"/>`) +
        `<path d="${BRIDGE.clubmaster}" fill="url(#${uid}f)"/>`
      : ''
  return { defs, body: order + browOverlay }
}

function svg(viewBox: string, defs: string, body: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" fill="none"><defs>${defs}</defs>${body}</svg>\n`
}

function front(s: Spec) {
  const { defs, body } = glasses(s, `${s.id}a`)
  return svg('0 0 320 130', defs, body)
}

function angle(s: Spec) {
  const { defs, body } = glasses(s, `${s.id}b`)
  const arm = s.frame[1]
  return svg(
    '0 0 320 150',
    defs,
    `<path d="M262 40L314 52C318 53 319 58 316 62L300 96" stroke="${arm}" stroke-width="7" stroke-linecap="round"/>` +
      `<g transform="matrix(.8 -.07 0 1 18 30)">${body}</g>`,
  )
}

function side(s: Spec) {
  const uid = `${s.id}s`
  const defs = `<linearGradient id="${uid}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.frame[0]}"/><stop offset="1" stop-color="${s.frame[1]}"/></linearGradient><linearGradient id="${uid}l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${s.lens[0]}"/><stop offset="1" stop-color="${s.lens[2]}"/></linearGradient>`
  const thick = s.shape === 'aviator' || s.shape === 'round' ? 5 : 9
  return svg(
    '0 0 320 130',
    defs,
    `<path d="M44 34L270 40C292 41 302 52 306 76" stroke="url(#${uid}f)" stroke-width="${thick}" stroke-linecap="round"/>` +
      `<ellipse cx="40" cy="66" rx="13" ry="44" fill="url(#${uid}l)" opacity="${s.clear ? 0.35 : 1}"/>` +
      `<ellipse cx="40" cy="66" rx="13" ry="44" stroke="url(#${uid}f)" stroke-width="${thick - 2}"/>` +
      `<path d="M34 28C38 46 38 86 34 104" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>`,
  )
}

const out = join(import.meta.dir, '../public/media/products')
await mkdir(out, { recursive: true })
for (const s of specs) {
  await writeFile(join(out, `${s.id}-front.svg`), front(s))
  await writeFile(join(out, `${s.id}-angle.svg`), angle(s))
  await writeFile(join(out, `${s.id}-side.svg`), side(s))
}
console.log(`✓ ${specs.length * 3} product illustrations → public/media/products`)
