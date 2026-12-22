<template>
  <div class="flex min-h-dvh flex-col">
    <VHeader />
    <main class="flex-1 pb-24 pt-6 lg:pb-0"><slot /></main>
    <VFooter />
    <VBottomBar />
    <VCartPanel />
    <VCommand />
    <VToasts />
  </div>
</template>
