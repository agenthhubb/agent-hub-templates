import { defineTemplate } from '@templates/core'
import { blocks } from './blocks'
import { site } from './content/site'
import { presets } from './theme/presets'

export default defineTemplate({
  id: 'starter',
  name: 'Starter',
  blocks,
  themes: presets,
  site,
})
