<script setup lang="ts">
import { computed, ref } from 'vue'
import { faqs, useHead } from '@templates/storefront'
import VCrumbs from '@/components/VCrumbs.vue'

useHead({ title: 'سوالات متداول | ولت' })
const q = ref('')
const list = computed(() => faqs.filter((f) => !q.value || f.q.includes(q.value) || f.a.includes(q.value)))
</script>

<template>
  <div class="shell">
    <div class="mx-auto max-w-3xl">
      <VCrumbs :items="[{ label: 'faq' }]" />
      <p class="kicker">// docs.faq</p>
      <h1 class="mt-1 text-3xl font-black">سوالات متداول</h1>
      <input v-model="q" class="v-input mt-6 h-12" placeholder="جستجو در سوالات…" aria-label="جستجو">
      <div class="mt-4 space-y-2">
        <details v-for="(f, i) in list" :key="f.q" class="panel group" :open="i === 0">
          <summary class="flex cursor-pointer list-none items-center gap-3 p-5 font-bold"><span class="mono text-xs text-volt">{{ String(i + 1).padStart(2, '0') }}</span>{{ f.q }}<span class="mono ms-auto text-dim transition group-open:rotate-45">+</span></summary>
          <p class="border-t border-edge px-5 py-4 leading-8 text-dim">{{ f.a }}</p>
        </details>
        <p v-if="!list.length" class="mono py-8 text-center text-sm text-dim">NO MATCH</p>
      </div>
    </div>
  </div>
</template>
