<template>
  <div class="flex min-h-screen flex-col">
    <AppHeader />
    <main class="relative flex-[1_0_auto]">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
