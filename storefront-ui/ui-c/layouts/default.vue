<template>
  <div class="flex min-h-dvh flex-col">
    <PHeader />
    <main class="flex-1 pb-28 pt-24 lg:pb-0 lg:pt-28"><slot /></main>
    <PFooter />
    <PDock />
    <PCart />
    <PToasts />
  </div>
</template>
