<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import type { FaqTabsProps } from '.'

const props = defineProps<FaqTabsProps>()
const uid = useId()
const group = ref(props.initialGroup)
const open = ref<number | null>(null)

const tabs = computed(() => [...props.groups.map((g) => ({ id: g.id, label: g.label, icon: g.icon as string })), { id: '', label: props.allLabel, icon: 'dots' }])
const items = computed(() => (group.value ? props.items.filter((i) => i.group === group.value) : props.items))
watch(group, () => (open.value = null))

/* /faq#faq-<group> (footer links) opens that topic */
const root = ref<HTMLElement | null>(null)
async function fromHash() {
  const id = window.location.hash.match(/^#faq-(.+)$/)?.[1]
  if (!id || !props.groups.some((g) => g.id === id)) return
  group.value = id
  await nextTick()
  root.value?.scrollIntoView({ block: 'start' })
}
onMounted(() => {
  window.addEventListener('hashchange', fromHash)
  fromHash()
})
onBeforeUnmount(() => window.removeEventListener('hashchange', fromHash))
</script>

<template>
  <section ref="root" class="page-container scroll-mt-6">
    <div class="mx-auto max-w-[830px] text-center">
      <SectionTitle :title="title" size="md" class="mx-auto w-fit text-start" />
      <p class="mx-auto mt-3 max-w-lg text-[13px] leading-[2] text-ink/70 md:text-[14px]">{{ text }}</p>

      <div class="mt-7 flex justify-center gap-3 md:gap-4" role="group" aria-label="موضوع پرسش‌ها">
        <button
          v-for="t in tabs"
          :key="t.id || 'all'"
          type="button"
          class="flex size-[74px] flex-col items-center justify-center gap-1.5 rounded-[18px] text-[12px] font-bold transition md:size-[84px]"
          :class="group === t.id ? 'bg-primary text-on-primary shadow-[0_14px_30px_-14px_var(--color-primary)]' : 'bg-surface text-ink shadow-soft hover:-translate-y-0.5'"
          :aria-pressed="group === t.id"
          @click="group = t.id"
        >
          <AppIcon :name="t.icon as any" :size="24" :class="group === t.id ? '' : 'text-ink/60'" />
          {{ t.label }}
        </button>
      </div>

      <ul class="mt-8 space-y-3 text-start md:mt-10 md:space-y-4">
        <li v-for="(item, i) in items" :key="item.question" class="rounded-control bg-surface shadow-[0_6px_24px_-16px_rgb(0_0_0/0.15)]">
          <h3>
            <button
              :id="`${uid}-q${i}`"
              type="button"
              class="flex w-full items-center justify-between gap-4 px-5 py-5 text-start md:px-8"
              :aria-expanded="open === i"
              :aria-controls="`${uid}-a${i}`"
              @click="open = open === i ? null : i"
            >
              <span class="text-[14px] font-medium md:text-[16px]">{{ item.question }}</span>
              <AppIcon name="chevron-down" :size="18" class="shrink-0 transition-transform duration-300" :class="open === i && 'rotate-180'" />
            </button>
          </h3>
          <div :id="`${uid}-a${i}`" role="region" :aria-labelledby="`${uid}-q${i}`" class="grid transition-[grid-template-rows] duration-300 ease-out" :class="open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'">
            <p class="overflow-hidden px-5 text-[13px] leading-[2.1] text-ink/70 md:px-8 md:text-[14px]" :class="open === i && 'pb-5'">{{ item.answer }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
