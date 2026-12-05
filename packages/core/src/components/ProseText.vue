<script setup lang="ts">
import { computed } from 'vue'
import RichText from './RichText.vue'

/**
 * Long-form text from a plain string (post bodies, policy pages), with no HTML injection.
 * Blocks are separated by a blank line:
 *   `## Heading` / `### Sub-heading`, lines starting with `- ` form a list,
 *   `> ` is a quote, anything else is a paragraph. `**bold**` works inline.
 * Elements are unstyled; the template styles them under its own wrapper class.
 */
const props = defineProps<{ text: string }>()

type Node =
  | { kind: 'h2' | 'h3' | 'p' | 'quote'; text: string }
  | { kind: 'list'; items: string[] }

const nodes = computed<Node[]>(() =>
  (props.text ?? '')
    .trim()
    .split(/\n\s*\n/)
    .map((chunk): Node => {
      const block = chunk.trim()
      if (block.startsWith('### ')) return { kind: 'h3', text: block.slice(4) }
      if (block.startsWith('## ')) return { kind: 'h2', text: block.slice(3) }
      if (block.startsWith('> ')) return { kind: 'quote', text: block.replace(/^>\s?/gm, '') }
      const lines = block.split('\n')
      if (lines.every((l) => l.trim().startsWith('- '))) return { kind: 'list', items: lines.map((l) => l.trim().slice(2)) }
      return { kind: 'p', text: block.replace(/\n/g, ' ') }
    }),
)
</script>

<template>
  <div>
    <template v-for="(node, i) in nodes" :key="i">
      <ul v-if="node.kind === 'list'">
        <li v-for="(item, j) in node.items" :key="j"><RichText :text="item" /></li>
      </ul>
      <RichText v-else-if="node.kind === 'quote'" as="blockquote" :text="node.text" />
      <RichText v-else :as="node.kind" :text="node.text" />
    </template>
  </div>
</template>
