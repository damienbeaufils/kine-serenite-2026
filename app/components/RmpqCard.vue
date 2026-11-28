<script setup lang="ts">
const RMPQ_LISTING_URL = 'https://rmpq.ca/repertoire-des-membres/clermont/virginie-dang-778809/'
</script>

<template>
  <div class="card flex-col items-start gap-3 px-5 py-4 sm:flex-row sm:items-center sm:gap-6 sm:px-6">
    <a
      :href="RMPQ_LISTING_URL"
      class="block flex-none"
    >
      <img
        src="/img/reseau-massotherapeutes.png"
        :alt="IMAGE_ALT['reseau-massotherapeutes.png']"
        width="150"
        height="52"
        class="block h-auto w-[140px] sm:w-[150px]"
      >
    </a>
    <div class="flex max-w-[560px] flex-col gap-1 [&>p]:mb-0 [&>p]:text-[15px] [&>p]:leading-[1.55] [&>p]:text-texte">
      <slot />
    </div>
  </div>
</template>
