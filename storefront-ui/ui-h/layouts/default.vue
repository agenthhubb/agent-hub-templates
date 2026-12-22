<template>
  <div class="flex min-h-dvh flex-col">
    <AppHeader />
    <main class="flex-1 pb-24 pt-4 lg:pb-0"><slot /></main>
    <AppFooter />
    <MobileNav />
    <CartDrawer />
    <SupportFab />
    <Toasts />
  </div>
</template>
