<script setup lang="ts">
import AppIcon from './AppIcon.vue'

/** Round arrow button face of the banners and the "مشاهده" pills. Decorative: the link around it carries the label. */
withDefaults(defineProps<{ size?: number; icon?: 'arrow-left' | 'arrow-up-left'; iconSize?: number }>(), { size: 48, icon: 'arrow-left', iconSize: 22 })
</script>

<template>
  <span class="grid shrink-0 place-items-center rounded-full" :style="{ width: `${size}px`, height: `${size}px` }" aria-hidden="true">
    <AppIcon :name="icon" :size="iconSize" />
  </span>
</template>
