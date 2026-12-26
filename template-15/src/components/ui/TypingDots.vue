<template>
  <span class="inline-flex items-center gap-1" role="img" aria-label="در حال نوشتن">
    <i v-for="n in 3" :key="n" class="size-1.5 rounded-full bg-current opacity-70" :style="{ animation: `t15-dot 1.1s ease-in-out ${n * 0.14}s infinite` }" />
  </span>
</template>
