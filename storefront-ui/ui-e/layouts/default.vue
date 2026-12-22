<template>
  <div class="flex min-h-dvh flex-col">
    <MHeader />
    <main class="flex-1 pb-16 lg:pb-0"><slot /></main>
    <MFooter />
    <MBar />
    <MBag />
    <MFind />
    <MNotes />
  </div>
</template>
