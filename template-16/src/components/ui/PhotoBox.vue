<script setup lang="ts">
import { ref, watch } from 'vue'
/** A photo that leaves a calm tinted panel, not a broken-image icon, when it cannot load. */
const props = withDefaults(defineProps<{ src: string; alt?: string; eager?: boolean }>(), { alt: '', eager: false })
const failed = ref(false)
watch(() => props.src, () => (failed.value = false))
</script>

<template>
  <div class="overflow-hidden bg-mist"><img v-if="src && !failed" :src="src" :alt="alt" class="size-full object-cover" :loading="eager ? 'eager' : 'lazy'" decoding="async" @error="failed = true" /></div>
</template>
