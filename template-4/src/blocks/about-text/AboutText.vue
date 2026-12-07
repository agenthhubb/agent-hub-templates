<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import type { AboutTextProps } from '.'

const props = defineProps<AboutTextProps>()
const uid = useId()
const expanded = ref(false)
const paragraphs = computed(() => props.text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean))
</script>

<template>
  <section class="page-container">
    <SectionTitle :title="title" size="md" />
    <div
      :id="`${uid}-text`"
      class="about mt-4 space-y-4 text-justify text-[14px] leading-[2.15] text-ink-muted md:mt-6 md:text-[16px] xl:text-[17px]"
      :class="!expanded && 'clamped'"
      :style="{ '--lines': mobileLines }"
    >
      <p v-for="(p, i) in paragraphs" :key="i">{{ p }}</p>
    </div>
    <button type="button" class="mt-3 text-[13px] font-bold text-heading md:hidden" :aria-expanded="expanded" :aria-controls="`${uid}-text`" @click="expanded = !expanded">
      {{ expanded ? 'بستن' : 'ادامهٔ مطلب' }}
    </button>
  </section>
</template>

<style scoped>
@media (width < 48rem) {
  .clamped {
    max-height: calc(var(--lines) * 2.15em);
    overflow: hidden;
    mask-image: linear-gradient(to bottom, #000 60%, transparent);
  }
}
</style>
