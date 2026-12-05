import type { BlockDefinition, TemplateDefinition, ThemeConfig } from './types'

/** Identity helpers: they only exist to type-check definitions. */
export function defineBlock<P extends object>(definition: BlockDefinition<P>): BlockDefinition<P> {
  return definition
}

export function defineTheme(theme: ThemeConfig): ThemeConfig {
  return theme
}

export function defineTemplate(template: TemplateDefinition): TemplateDefinition {
  const types = new Set<string>()
  for (const block of template.blocks) {
    if (types.has(block.type)) throw new Error(`[template] duplicate block type "${block.type}"`)
    types.add(block.type)
  }
  return template
}
