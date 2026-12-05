<script setup lang="ts">
/** Label + control (slot) + error line. Pass the control's id as `fieldId`. */
defineProps<{ label: string; fieldId: string; error?: string; optional?: boolean }>()
</script>

<template>
  <div>
    <label :for="fieldId" class="mb-2 block text-[13px] font-semibold md:text-[14px]">
      {{ label }}
      <span v-if="optional" class="font-normal text-ink-muted">(اختیاری)</span>
    </label>
    <slot />
    <p v-if="error" :id="`${fieldId}-error`" class="mt-1.5 text-[12px] font-medium text-[#d93a40]">{{ error }}</p>
  </div>
</template>
