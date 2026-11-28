<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const heading = computed(() => props.error.status === 404 ? 'Page introuvable' : 'Une erreur est survenue')

useSeoMeta({ title: () => `${heading.value} | ${SITE_NAME}` })
// @nuxtjs/robots skips Nuxt's /__nuxt_error render, so useRobotsRule has no context here.
useHead({ meta: [{ name: 'robots', content: 'noindex' }] })
// 404.html is served at every unknown URL: drop the rendered path so hydration keeps the
// visitor's URL instead of replacing it with the one this page was prerendered from.
if (import.meta.server) useNuxtApp().payload.path = undefined
</script>

<template>
  <NuxtLayout>
    <DecorCircles />
    <div class="relative mx-auto flex max-w-[824px] flex-col items-center gap-4 px-5 pt-8 pb-12 text-center sm:px-8 sm:pt-10">
      <h1 class="font-serif text-[28px] leading-[1.2] font-medium text-titre sm:text-[34px]">
        {{ heading }}
      </h1>
      <p
        v-if="error.status === 404"
        class="mb-0 text-lg leading-normal sm:text-xl"
      >
        La page demandée n’existe pas ou a été déplacée.
      </p>
      <NuxtLink
        to="/"
        class="btn-primary mt-3"
      >
        Retour à l’accueil
      </NuxtLink>
    </div>
  </NuxtLayout>
</template>
