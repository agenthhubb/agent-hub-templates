/** bun scripts/generate-avatars.ts → public/media/avatars/a1..a6.svg (demo customer avatars) */
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

interface A { id: string; bg: string; skin: string; hair: string; style: 'short' | 'long' | 'curly' | 'side'; beard?: boolean; shirt: string; glasses?: boolean }

const avatars: A[] = [
  { id: 'a1', bg: '#ffd27a', skin: '#e0a98a', hair: '#3b2a20', style: 'short', beard: true, shirt: '#f2a93b' },
  { id: 'a2', bg: '#8fd3ff', skin: '#c98e6c', hair: '#1d1a18', style: 'side', shirt: '#2f7fd6', glasses: true },
  { id: 'a3', bg: '#f7c6d0', skin: '#f1c7a8', hair: '#c88a4a', style: 'long', shirt: '#ffffff' },
  { id: 'a4', bg: '#b9e6cf', skin: '#d9a07c', hair: '#2b211b', style: 'curly', shirt: '#4f9d74' },
  { id: 'a5', bg: '#d6d3ff', skin: '#efc3a2', hair: '#5a3a26', style: 'short', shirt: '#6e6af0', glasses: true },
  { id: 'a6', bg: '#ffe0b8', skin: '#b97b58', hair: '#151312', style: 'side', beard: true, shirt: '#d6463c' },
]

function hairBack(a: A) {
  if (a.style === 'long') return `<path d="M17 31C16 16 24 10 32 10C41 10 48 16 47 31L49 54C44 56 40 53 40 48H24C24 53 20 56 15 54Z" fill="${a.hair}"/>`
  if (a.style === 'curly') return `<g fill="${a.hair}"><circle cx="20" cy="22" r="7"/><circle cx="27" cy="15" r="7"/><circle cx="37" cy="15" r="7"/><circle cx="44" cy="22" r="7"/><circle cx="19" cy="31" r="5"/><circle cx="45" cy="31" r="5"/></g>`
  return ''
}

function hairFront(a: A) {
  switch (a.style) {
    case 'short': return `<path d="M19.5 29C19 17 25 12.5 32.5 12.5C40.5 12.5 45.5 18 44.5 29C42.5 23 38 20 32 20C26.5 20 22 23 19.5 29Z" fill="${a.hair}"/>`
    case 'side': return `<path d="M19.5 28C18.5 16 26 11.5 33 11.5C41 11.5 46 17 45 27C40 21 33 21 26 24C23 25 21 26 19.5 28Z" fill="${a.hair}"/>`
    case 'long': return `<path d="M20 27C20 17 26 13 32 13C39 13 44 17 44 26C38 22 30 20 24 25Z" fill="${a.hair}"/>`
    default: return ''
  }
}

function avatar(a: A) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><clipPath id="c"><circle cx="32" cy="32" r="32"/></clipPath></defs><g clip-path="url(#c)">
<rect width="64" height="64" fill="${a.bg}"/>
${hairBack(a)}
<path d="M27 38H37V49H27Z" fill="${a.skin}" opacity=".85"/>
<path d="M6 66C8 52 20 46 32 46C44 46 56 52 58 66Z" fill="${a.shirt}"/>
<path d="M26 46.5C28 50 36 50 38 46.5" stroke="#000" stroke-opacity=".12" stroke-width="2" fill="none"/>
<ellipse cx="32" cy="29" rx="12" ry="14" fill="${a.skin}"/>
<ellipse cx="20" cy="30" rx="2.4" ry="3.5" fill="${a.skin}"/><ellipse cx="44" cy="30" rx="2.4" ry="3.5" fill="${a.skin}"/>
${a.beard ? `<path d="M20.5 30C21 39 26 43.5 32 43.5C38 43.5 43 39 43.5 30C41 35 37 36.5 32 36.5C27 36.5 23 35 20.5 30Z" fill="${a.hair}"/>` : ''}
<circle cx="27.5" cy="29" r="1.4" fill="#2a1d16"/><circle cx="36.5" cy="29" r="1.4" fill="#2a1d16"/>
${a.glasses ? `<g fill="none" stroke="#1b1b1b" stroke-width="1.3"><rect x="23.5" y="26" width="7.5" height="6" rx="2"/><rect x="33" y="26" width="7.5" height="6" rx="2"/><path d="M31 28.5h2"/></g>` : ''}
<path d="M28.5 36C30.5 38 33.5 38 35.5 36" stroke="#7a3b2e" stroke-width="1.4" stroke-linecap="round" fill="none"/>
${hairFront(a)}
</g></svg>\n`
}

const out = join(import.meta.dir, '../public/media/avatars')
await mkdir(out, { recursive: true })
for (const a of avatars) await writeFile(join(out, `${a.id}.svg`), avatar(a))
console.log(`✓ ${avatars.length} avatars → public/media/avatars`)
