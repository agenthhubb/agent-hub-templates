<script setup lang="ts">
import { RichText } from '@templates/core'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionBadge from '@/components/ui/SectionBadge.vue'
import type { CompareTableProps } from '.'

defineProps<CompareTableProps>()
const cellsOf = (cells: string, n: number) => Array.from({ length: n }, (_, i) => cells.split('|')[i]?.trim() ?? '')
</script>

<template>
  <section class="border-b border-line">
    <div class="rail">
      <div class="flex flex-col items-center gap-6 border-b border-line px-4 py-10 text-center md:py-16">
        <SectionBadge :label="badge" icon="flow" />
        <h2 class="text-balance max-w-3xl text-[1.75rem] leading-[1.45] font-extrabold md:text-[2.25rem]"><RichText :text="title" /></h2>
      </div>
      <div class="relative overflow-x-auto" tabindex="0" role="region" aria-label="جدول مقایسه">
        <table class="w-full min-w-[800px] border-collapse text-sm">
          <thead class="bg-mist">
            <tr class="border-b border-line">
              <th scope="col" class="w-[28%] px-6 py-5 text-start font-bold">{{ firstColumn }}</th>
              <th scope="col" class="px-4 py-5 text-base font-extrabold text-primary">{{ own }}<span v-if="ownBadge" class="ms-2 inline-block rounded-box bg-primary px-2 py-0.5 text-[11px] font-bold text-on-primary">{{ ownBadge }}</span></th>
              <th v-for="c in columns" :key="c" scope="col" class="px-4 py-5 font-bold">{{ c }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in rows" :key="r.label" class="border-b border-line transition-colors last:border-0 hover:bg-mist">
              <th scope="row" class="px-6 py-[18px] text-start font-medium">{{ r.label }}</th>
              <td v-for="(cell, i) in cellsOf(r.cells, columns.length + 1)" :key="i" class="px-4 py-[18px] text-center" :class="i === 0 ? 'bg-primary-faint font-bold text-primary' : 'text-ink-muted'">
                <template v-if="cell === 'بله' || cell === 'خیر'"><AppIcon :name="cell === 'بله' ? 'check' : 'close'" :size="20" :stroke="2.4" class="mx-auto" :class="cell === 'خیر' ? 'text-danger/70' : i === 0 ? 'text-primary' : 'text-success'" /><span class="sr-only">{{ cell }}</span></template>
                <template v-else>{{ cell }}</template>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
