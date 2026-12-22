<template>
  <div class="flex min-h-dvh flex-col">
    <AnnounceBar />
    <ZHeader />
    <main class="flex-1 pb-20 lg:pb-0"><slot /></main>
    <ZFooter />
    <ZTabBar />
    <SearchPalette />
    <ZToasts />
  </div>
</template>
