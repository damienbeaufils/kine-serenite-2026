<script setup lang="ts">
const { public: { buildYear } } = useRuntimeConfig()

const contacts = [
  { label: '418-790-1294', href: 'tel:4187901294' },
  { label: 'virginiedang.massotherapeute@gmail.com', href: 'mailto:virginiedang.massotherapeute@gmail.com' },
  { label: 'Facebook Messenger', href: 'https://www.facebook.com/virginiedang.massotherapeute' }
]

const pages = [
  { label: 'Accueil', to: '/' },
  { label: 'Massage de répit', to: '/soins/massage-de-repit/' },
  { label: 'Tarifs et lieux', to: '/tarifs-et-lieux/' },
  { label: 'À propos de moi', to: '/a-propos/' },
  { label: 'Politique d’annulation', to: '/politiques-annulation-confidentialite/#annulation' },
  { label: 'Politique de confidentialité', to: '/politiques-annulation-confidentialite/#confidentialite' }
]
</script>

<template>
  <footer class="border-t border-rose bg-rose-pale">
    <div class="mx-auto flex max-w-[1000px] flex-col items-center px-5 pt-3 pb-3.5 text-center sm:px-8 sm:pt-3.5 sm:pb-4">
      <ul
        role="list"
        aria-label="Coordonnées"
        class="flex list-none flex-wrap justify-center gap-x-5 p-0 text-sm leading-[1.4] md:gap-x-0"
      >
        <li
          v-for="contact in contacts"
          :key="contact.href"
          class="flex items-center md:not-first:before:px-2.5 md:not-first:before:text-rose-fonce md:not-first:before:content-['·']"
        >
          <a
            :href="contact.href"
            class="inline-flex min-h-11 items-center text-texte underline underline-offset-3 wrap-anywhere hover:text-titre sm:min-h-8"
          >{{ contact.label }}</a>
        </li>
      </ul>
      <nav
        aria-label="Pied de page"
        class="print:hidden"
      >
        <ul class="flex list-none flex-wrap justify-center gap-x-5 p-0 text-sm leading-[1.4] md:gap-x-0">
          <li
            v-for="page in pages"
            :key="page.to"
            class="flex items-center md:not-first:before:px-2.5 md:not-first:before:text-rose-fonce md:not-first:before:content-['·']"
          >
            <NuxtLink
              :to="page.to"
              class="inline-flex min-h-11 items-center text-texte underline underline-offset-3 wrap-anywhere hover:text-titre sm:min-h-8"
            >
              {{ page.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
      <p class="mt-1 mb-0 text-[13px] leading-normal text-texte-2">
        © {{ buildYear }} Kiné-Sérénité · Virginie Dang, massothérapeute membre du <abbr
          title="Réseau des massothérapeutes professionnels du Québec"
          class="no-underline"
        >RMPQ</abbr> · Charlevoix
      </p>
    </div>
  </footer>
</template>
