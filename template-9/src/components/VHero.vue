<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowLeft, Cpu } from 'lucide-vue-next'
import { discountPercent, fa, getProduct, products, type Product } from '@templates/storefront'

const picks = ['nova-x9-pro', 'lumen-book-air-14', 'sonora-studio-max'].map((s) => getProduct(s)).filter(Boolean) as Product[]
const i = ref(0)
const p = computed(() => picks[i.value]!)
let t: ReturnType<typeof setInterval> | undefined
const start = () => {
  clearInterval(t)
  t = setInterval(() => (i.value = (i.value + 1) % picks.length), 6000)
}
onMounted(start)
onBeforeUnmount(() => clearInterval(t))
function pick(n: number) {
  i.value = n
  start()
}
const drops = [...products].filter((x) => x.oldPrice).sort((a, b) => discountPercent(b.price, b.oldPrice) - discountPercent(a.price, a.oldPrice)).slice(0, 5)
</script>

<template>
  <section class="grid gap-4 lg:grid-cols-12">
    <div class="panel relative overflow-hidden lg:col-span-9">
      <div class="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-volt/10 to-transparent scanline" />
      <div class="grid md:grid-cols-2">
        <div class="relative flex flex-col p-6 md:p-10">
          <p class="kicker flex items-center gap-2"><Cpu class="size-3.5" />featured.spec[{{ i }}]</p>
          <Transition name="fade" mode="out-in">
            <div :key="p.id">
              <h1 class="mt-4 text-3xl font-black leading-tight md:text-5xl" dir="ltr" style="text-align: right">{{ p.en }}</h1>
              <p class="mt-3 text-sm leading-7 text-dim">{{ p.short }}</p>
              <dl class="mono mt-6 overflow-hidden rounded-lg border border-edge text-[12px]">
                <div v-for="f in p.features" :key="f[0]" class="flex justify-between border-b border-edge px-3 py-2 last:border-0 odd:bg-panel-2"><dt class="font-sans text-dim">{{ f[0] }}</dt><dd class="font-semibold">{{ f[1] }}</dd></div>
              </dl>
              <div class="mt-6 flex flex-wrap items-center gap-4">
                <p class="mono text-2xl font-extrabold">{{ fa(p.price) }} <span class="font-sans text-xs font-medium text-dim">تومان</span></p>
                <RouterLink :to="`/product/${p.slug}`" class="v-btn v-btn-volt">مشاهده جزئیات <ArrowLeft class="size-4" /></RouterLink>
              </div>
            </div>
          </Transition>
          <div class="mt-8 flex gap-2">
            <button v-for="(x, n) in picks" :key="x.id" class="mono h-1.5 flex-1 rounded-full transition" :class="n === i ? 'bg-volt shadow-[0_0_12px] shadow-volt' : 'bg-edge'" :aria-label="x.en" @click="pick(n)" />
          </div>
        </div>
        <div class="relative min-h-72 border-t border-edge bg-panel-2 md:border-r md:border-t-0">
          <Transition name="fade" mode="out-in"><img :key="p.id" :src="p.image.replace('w=800', 'w=1100')" :alt="p.title" class="absolute inset-0 size-full object-cover"></Transition>
          <div class="mono absolute bottom-3 left-3 rounded-md bg-black/70 px-2 py-1 text-[10px] text-cyan backdrop-blur">SKU-{{ String(p.id).padStart(4, '0') }} · STOCK {{ p.stock }}</div>
        </div>
      </div>
    </div>
    <aside class="panel flex flex-col lg:col-span-3">
      <p class="kicker border-b border-edge p-4">// price_drops.live</p>
      <ul class="rows flex-1">
        <li v-for="d in drops" :key="d.id">
          <RouterLink :to="`/product/${d.slug}`" class="flex items-center gap-3 p-3 hover:bg-panel-2">
            <img :src="d.image" alt="" class="size-12 rounded-md object-cover">
            <div class="min-w-0 flex-1"><p class="line-clamp-1 text-xs font-bold">{{ d.title }}</p><p class="mono mt-1 text-[11px]"><span class="text-hot">▼ {{ discountPercent(d.price, d.oldPrice) }}%</span> <span class="text-dim">{{ fa(d.price) }}</span></p></div>
          </RouterLink>
        </li>
      </ul>
      <RouterLink to="/shop?sort=discount" class="mono border-t border-edge p-3 text-center text-xs font-semibold text-volt hover:bg-panel-2">ALL DROPS →</RouterLink>
    </aside>
  </section>
</template>
