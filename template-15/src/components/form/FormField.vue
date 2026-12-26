<script setup lang="ts">
/** Label + control (slot) + error line. Pass the control's id as `fieldId`. */
defineProps<{ label: string; fieldId: string; error?: string; optional?: boolean }>()
</script>

<template>
  <div>
    <label :for="fieldId" class="mb-2 block text-sm font-bold">{{ label }}<span v-if="optional" class="ms-1 font-normal text-ink-muted">(اختیاری)</span></label>
    <slot />
    <p v-if="error" :id="`${fieldId}-error`" class="mt-1.5 text-xs font-medium text-danger">{{ error }}</p>
  </div>
</template>
