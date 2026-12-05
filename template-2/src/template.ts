import { defineTemplate, type PageDocument } from '@templates/core'
import { blocks } from './blocks'
import { site } from './content/site'
import { presets } from './theme/presets'

/** /blocks — every page block with its defaults; the builder's palette preview. */
const showcase: PageDocument = {
  id: 'blocks',
  path: '/blocks',
  title: 'همه بلوک‌ها',
  blocks: blocks
    .filter((b) => !b.slots || b.slots.includes('page'))
    .map((b) => ({ id: `showcase-${b.type}`, type: b.type, settings: { anchor: b.type } })),
}

export default defineTemplate({
  id: 'template-2',
  name: 'موبایل‌مارکت — فروشگاه موبایل و لوازم دیجیتال',
  blocks,
  themes: presets,
  site: { ...site, pages: [...site.pages, showcase] },
})
