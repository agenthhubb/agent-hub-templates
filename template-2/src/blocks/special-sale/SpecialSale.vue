<script setup lang="ts">
import { formatPrice, SmartLink, toFaDigits, useCountdown, useProducts } from '@templates/core'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import CountdownBoxes from '@/components/ui/CountdownBoxes.vue'
import type { SpecialSaleProps } from '.'

const props = defineProps<SpecialSaleProps>()
const products = useProducts(() => props.collection)
const { parts } = useCountdown(() => props.endsAt, { cycleHours: () => props.cycleHours })
const index = ref(0)
const color = ref(0)
const hovering = ref(false)
let timer: ReturnType<typeof setInterval> | undefined

const product = computed(() => products.value[index.value] ?? products.value[0])
watch(index, () => (color.value = 0))

function restart() {
  clearInterval(timer)
  if (props.autoplay > 0 && products.value.length > 1)
    timer = setInterval(() => {
      if (!hovering.value && !document.hidden) index.value = (index.value + 1) % products.value.length
    }, props.autoplay * 1000)
}
function go(i: number) {
  index.value = i
  restart()
}
onMounted(restart)
onBeforeUnmount(() => clearInterval(timer))
watch(() => products.value.length, restart)
</script>

<template>
  <section class="page-container">
    <div class="grid gap-5 lg:grid-cols-[minmax(0,26.5%)_minmax(0,1fr)] xl:gap-7">
      <!-- blue card -->
      <SmartLink
        :to="product ? `/product/${product.slug}` : '/shop'"
        class="sale-card relative isolate flex min-h-[260px] flex-col items-center overflow-visible rounded-panel px-6 pt-8 text-center text-white md:min-h-[300px] lg:min-h-0 lg:pt-10"
      >
        <p class="text-[24px] font-black md:text-[28px]">{{ title }}</p>
        <p class="mt-2 text-[14px] text-white/90 md:text-[15px]">{{ subtitle }}</p>
        <img :src="image" alt="" loading="lazy" class="absolute bottom-[-6%] left-1/2 w-[64%] max-w-[260px] -translate-x-1/2 drop-shadow-[0_20px_25px_rgba(0,30,60,0.45)] lg:w-[78%]" />
      </SmartLink>

      <!-- offer slider -->
      <div
        v-if="product"
        class="relative rounded-panel bg-surface p-5 shadow-card ring-1 ring-line/50 md:p-8 xl:px-10 xl:py-9"
        aria-roledescription="carousel"
        :aria-label="offerTitle"
        @mouseenter="hovering = true"
        @mouseleave="hovering = false"
      >
        <div class="absolute top-1/2 left-3 z-10 hidden -translate-y-1/2 flex-col items-center md:flex xl:left-4" role="group" aria-label="انتخاب پیشنهاد">
          <button
            v-for="(p, i) in products"
            :key="p.id"
            type="button"
            class="group grid w-6 place-items-center py-1"
            :aria-label="`پیشنهاد ${toFaDigits(i + 1)}`"
            :aria-current="i === index ? 'true' : undefined"
            @click="go(i)"
          >
            <span class="block rounded-full transition-all duration-300" :class="i === index ? 'h-9 w-[7px] bg-highlight' : 'size-[8px] border border-ink/50 group-hover:bg-ink/25'" />
          </button>
        </div>

        <Transition mode="out-in" enter-active-class="transition duration-400 ease-out" enter-from-class="opacity-0 translate-y-3" leave-active-class="transition duration-150" leave-to-class="opacity-0">
          <div :key="product.id" class="md:pe-8">
            <div class="flex flex-col gap-5 sm:flex-row sm:items-start md:gap-8">
              <SmartLink :to="`/product/${product.slug}`" class="grid size-32 shrink-0 place-items-center self-center sm:self-start md:size-36">
                <img :src="product.images[0]" :alt="product.title" class="size-[88%] object-contain" />
              </SmartLink>
              <div class="min-w-0 flex-1">
                <SmartLink :to="`/product/${product.slug}`" class="line-clamp-2 text-[14px] leading-[1.9] font-medium hover:text-primary md:text-[15px]">{{ product.title }}</SmartLink>
                <div v-if="product.colors?.length" class="mt-4 flex items-center gap-3" role="radiogroup" aria-label="رنگ">
                  <button
                    v-for="(c, i) in product.colors"
                    :key="c.name"
                    type="button"
                    role="radio"
                    :aria-checked="i === color"
                    :aria-label="c.name"
                    :title="c.name"
                    class="grid size-9 place-items-center rounded-full border-2 transition"
                    :class="i === color ? 'border-highlight' : 'border-line hover:border-ink/30'"
                    @click="color = i"
                  >
                    <span class="size-6 rounded-full ring-1 ring-black/10" :style="{ background: c.hex }" />
                  </button>
                </div>
                <div class="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <p v-if="product.compareAtPrice" class="text-[14px] text-ink-muted line-through decoration-ink-muted/60 md:text-[15px]">{{ formatPrice(product.compareAtPrice) }} تومان</p>
                  <p class="text-[22px] font-black md:text-[28px]">{{ formatPrice(product.price) }} <span class="text-[16px] md:text-[20px]">تومان</span></p>
                </div>
              </div>
            </div>

            <dl v-if="specCount > 0 && product.specs?.length" class="mt-6 space-y-3 text-[13px] md:text-[14px]">
              <div v-for="s in product.specs.slice(0, specCount)" :key="s.label" class="flex gap-6">
                <dt class="w-40 shrink-0 text-ink-muted">{{ s.label }}:</dt>
                <dd class="min-w-0 font-medium" dir="auto">{{ s.value }}</dd>
              </div>
            </dl>
          </div>
        </Transition>

        <div class="mt-7 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between md:pe-8">
          <div>
            <p class="text-[17px] font-black md:text-[19px]">{{ offerTitle }}</p>
            <p class="mt-1.5 text-[13px] md:text-[14px]">{{ offerText }}</p>
          </div>
          <CountdownBoxes :parts="parts" tone="mist" show-days />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sale-card {
  background: linear-gradient(180deg, var(--color-highlight), color-mix(in srgb, var(--color-highlight) 55%, #5ec2ff));
}
</style>
