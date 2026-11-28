<script setup lang="ts">
const links = [
  { label: 'Accueil', to: '/' },
  { label: 'Massage de répit', to: '/soins/massage-de-repit/' },
  { label: 'Tarifs et lieux', to: '/tarifs-et-lieux/' },
  { label: 'À propos de moi', to: '/a-propos/' },
  { label: 'Politiques', to: '/politiques-annulation-confidentialite/' }
]

const route = useRoute()
const open = ref(false)
const nav = useTemplateRef('nav')
const button = useTemplateRef('button')

function onKeydown(event: KeyboardEvent) {
  if (open.value && event.key === 'Escape') {
    open.value = false
    button.value?.focus()
  }
}

function onClick(event: MouseEvent) {
  if (open.value && !nav.value?.contains(event.target as Node)) open.value = false
}

function onFocusout(event: FocusEvent) {
  const next = event.relatedTarget as Node | null
  if (next && !nav.value?.contains(next)) open.value = false
}

function onLinkClick(to: string) {
  open.value = false
  if (to === route.path) button.value?.focus()
}

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
  document.addEventListener('click', onClick)
})
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  document.removeEventListener('click', onClick)
})

watch(() => route.fullPath, () => {
  open.value = false
})
</script>

<template>
  <!-- 1280px: the spec's 1200px content width plus the 40px side padding. -->
  <header class="relative mx-auto print:hidden flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-3 sm:px-10 sm:py-5 xl:px-6 2xl:px-10">
    <NuxtLink to="/">
      <img
        src="/img/logo-kine-serenite.svg"
        alt="Kiné-Sérénité massothérapie"
        width="308"
        height="176"
        class="block h-[88px] w-auto sm:h-[120px]"
      >
    </NuxtLink>

    <nav
      ref="nav"
      aria-label="Menu principal"
      class="relative"
      @focusout="onFocusout"
    >
      <button
        ref="button"
        type="button"
        aria-controls="menu-principal"
        :aria-expanded="open"
        class="flex min-h-11 items-center gap-2.5 rounded-full border border-rose bg-white px-[18px] font-medium xl:hidden"
        @click="open = !open"
      >
        <!-- The glyph sits 3px inside its 24px box; the negative margin gives it the mockup's 18px burger footprint. -->
        <Icon
          name="i-mdi-menu"
          class="-mx-[3px] size-6"
        />
        Menu
      </button>

      <ul
        id="menu-principal"
        :class="open ? 'flex' : 'hidden'"
        class="absolute top-[calc(100%+8px)] right-0 z-20 min-w-[260px] list-none flex-col leading-[normal] rounded-[20px] border border-rose bg-white p-3 font-medium xl:static xl:flex xl:min-w-0 xl:flex-row xl:flex-wrap xl:items-center xl:gap-4 xl:border-0 xl:bg-transparent xl:p-0 xl:text-[15px] 2xl:gap-7"
      >
        <li
          v-for="link in links"
          :key="link.to"
        >
          <NuxtLink
            :to="link.to"
            class="flex min-h-11 items-center rounded-xl px-3 text-texte no-underline hover:text-titre aria-[current=page]:bg-fond aria-[current=page]:text-titre xl:block xl:min-h-0 xl:rounded-none xl:px-0 xl:aria-[current=page]:border-b-2 xl:aria-[current=page]:border-rose-fonce xl:aria-[current=page]:bg-transparent xl:aria-[current=page]:pb-1"
            @click="onLinkClick(link.to)"
          >
            {{ link.label }}
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            to="/demande-de-massage/"
            class="mt-2 flex min-h-11 items-center justify-center rounded-full bg-action px-5 font-semibold text-white no-underline hover:bg-action-hover xl:mt-0"
            @click="onLinkClick('/demande-de-massage/')"
          >
            Demander un massage
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </header>
</template>
