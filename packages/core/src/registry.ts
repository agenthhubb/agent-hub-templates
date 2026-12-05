import type { BlockCategory, BlockDefinition, BlockInstance, BlockSettings } from './types'

export interface BlockRegistry {
  get(type: string): BlockDefinition | undefined
  list(): BlockDefinition[]
  byCategory(category: BlockCategory): BlockDefinition[]
  /** defaults merged with the instance props — what the component receives */
  resolveProps(instance: BlockInstance): Record<string, unknown>
  resolveSettings(instance: BlockInstance): Required<Pick<BlockSettings, 'spacing' | 'surface'>> & BlockSettings
  /** JSON-safe description of every block (no components) for the builder UI */
  describe(): Array<Omit<BlockDefinition, 'component'>>
}

export function createRegistry(blocks: BlockDefinition[]): BlockRegistry {
  const map = new Map(blocks.map((b) => [b.type, b]))
  return {
    get: (type) => map.get(type),
    list: () => [...map.values()],
    byCategory: (category) => [...map.values()].filter((b) => b.category === category),
    resolveProps(instance) {
      const def = map.get(instance.type)
      return { ...(def?.defaults ?? {}), ...(instance.props ?? {}) }
    },
    resolveSettings(instance) {
      const def = map.get(instance.type)
      return { spacing: 'md', surface: 'canvas', ...(def?.settings ?? {}), ...(instance.settings ?? {}) }
    },
    describe: () =>
      [...map.values()].map(({ component: _component, ...rest }) => JSON.parse(JSON.stringify(rest))),
  }
}
