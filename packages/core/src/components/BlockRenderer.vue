<script setup lang="ts">
import { computed } from 'vue'
import { useSite } from '../context'
import type { BlockInstance, BlockSettings } from '../types'

const props = withDefaults(
  defineProps<{
    blocks: BlockInstance[]
    /** surface of whatever sits above the first block */
    initialSurface?: BlockSettings['surface']
  }>(),
  { initialSurface: undefined },
)

const { registry, editing } = useSite()
const isDev = import.meta.env.DEV

const items = computed(() => {
  const resolved = props.blocks
    .map((instance) => ({
      instance,
      def: registry.get(instance.type),
      settings: registry.resolveSettings(instance),
      props: registry.resolveProps(instance),
    }))
    .filter((item) => !item.settings.hidden)

  return resolved.map((item, i) => {
    const before = i === 0 ? (props.initialSurface ?? item.settings.surface) : resolved[i - 1]!.settings.surface
    const after = resolved[i + 1]?.settings.surface
    return {
      ...item,
      classes: [
        `block-frame--space-${item.settings.spacing}`,
        `block-frame--surface-${item.settings.surface}`,
        {
          'block-frame--surface-start': before !== item.settings.surface,
          'block-frame--surface-end': after !== undefined && after !== item.settings.surface,
          'block-frame--editing': editing.value,
        },
      ],
    }
  })
})
</script>

<template>
  <template v-for="item in items" :key="item.instance.id">
    <div
      v-if="item.def"
      :id="item.settings.anchor || undefined"
      class="block-frame"
      :class="item.classes"
      :data-block-id="item.instance.id"
      :data-block-type="item.instance.type"
    >
      <component :is="item.def.component" v-bind="item.props" />
    </div>
    <div
      v-else-if="isDev"
      class="mx-auto my-4 max-w-xl rounded-xl border border-dashed border-red-400 p-4 text-center text-sm text-red-600"
    >
      بلوک ناشناخته: <code dir="ltr">{{ item.instance.type }}</code>
    </div>
  </template>
</template>
