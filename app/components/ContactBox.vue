<script setup lang="ts">
defineProps<{
  phrase: string
}>()
</script>

<template>
  <!-- 1064px: the spec's 1000px section width plus the 32px side padding. -->
  <section class="relative mx-auto print:hidden max-w-[1064px] px-5 pt-10 pb-12 sm:px-8">
    <div class="flex flex-col items-center gap-2.5 rounded-[20px] bg-rose p-5 text-center selection:bg-white sm:px-7 sm:py-6">
      <h2 class="font-serif text-[22px] leading-[1.2] font-medium text-titre">
        Me joindre
      </h2>
      <p class="mb-0 max-w-[560px] text-[15px] leading-[1.55] text-pretty text-texte-2">
        {{ phrase }}
      </p>
      <div class="flex w-full flex-col gap-3 leading-[normal] sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center">
        <NuxtLink
          to="/demande-de-massage/"
          class="flex min-h-11 items-center justify-center rounded-full bg-action px-[22px] py-3 text-[15px] font-semibold text-white no-underline hover:bg-action-hover"
        >
          Demander un massage pour moi ou pour un proche
        </NuxtLink>
        <a
          href="tel:4187901294"
          class="flex min-h-11 items-center justify-center px-2 text-[15px] font-medium text-action-hover underline"
        >418-790-1294</a>
      </div>
    </div>
  </section>
</template>
