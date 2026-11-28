<script setup lang="ts">
usePageSeo({
  title: 'Massothérapeute spécialisée en massage de répit | Charlevoix',
  description: SITE_DESCRIPTION,
  path: '/',
  schema: {
    '@context': 'https://schema.org',
    '@type': 'HealthAndBeautyBusiness',
    'name': 'Kiné-Sérénité – Virginie Dang, massothérapeute',
    'url': `${SITE_URL}/`,
    'telephone': '+1-418-790-1294',
    'email': 'virginiedang.massotherapeute@gmail.com',
    'description': 'Massage de répit pour les personnes à besoins particuliers, à domicile, en CHSLD ou à l’hôpital.',
    'address': { '@type': 'PostalAddress', 'addressLocality': 'Clermont', 'addressRegion': 'QC', 'addressCountry': 'CA' },
    'areaServed': AREA_SERVED
  }
})
</script>

<template>
  <div class="relative leading-[normal]">
    <DecorCircles home />
    <section class="relative mx-auto flex max-w-[760px] flex-col items-center gap-6 px-5 pt-9 pb-9 text-center sm:gap-7 sm:px-8 sm:pt-14 sm:pb-10">
      <span class="eyebrow">Sur table à Clermont et à <span class="whitespace-nowrap">La Malbaie</span> · À domicile, en CHSLD, à l’hôpital</span>
      <h1 class="font-serif text-[28px] leading-[1.2] font-medium text-balance text-titre sm:text-[34px]">
        Massothérapeute spécialisée en massage de répit
      </h1>
      <p class="mb-0 max-w-[620px] text-lg leading-normal text-balance sm:text-xl">
        Un massage doux, adapté à votre confort, pour vous faire du bien dans les moments difficiles.
      </p>
      <div class="flex max-w-[620px] flex-col items-center gap-2.5">
        <p class="mb-0 leading-[1.75] text-balance text-texte-2">
          Je suis Virginie, massothérapeute dans Charlevoix depuis&nbsp;2020.
        </p>
        <p class="mb-0 leading-[1.75] text-balance text-texte-2">
          Je masse les personnes là où elles sont bien, même quand une table de massage n’est plus possible.
        </p>
        <NuxtLink
          to="/a-propos/"
          class="action-link"
        >
          En savoir plus sur moi
        </NuxtLink>
      </div>
      <div class="mt-2 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row sm:flex-wrap">
        <NuxtLink
          to="/demande-de-massage/"
          class="btn-primary"
        >
          Demander un massage pour moi ou pour un proche
        </NuxtLink>
        <a
          href="tel:4187901294"
          class="px-2 py-3.5 font-medium text-action underline"
        >418-790-1294</a>
      </div>
    </section>

    <section class="relative mx-auto max-w-[880px] px-5 pt-2 pb-4 sm:px-8 sm:pt-4">
      <h2 class="sr-only">
        Deux façons de recevoir un massage
      </h2>
      <ul
        role="list"
        class="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2"
      >
        <li class="card gap-1.5 p-5 text-left sm:px-6 sm:py-[22px]">
          <span class="eyebrow text-xs">Je me déplace</span>
          <h3 class="font-serif text-[22px] leading-tight font-medium text-balance text-titre">
            À domicile, en CHSLD ou à l’hôpital
          </h3>
          <p class="mb-0 text-[15px] leading-[1.55] text-texte-2">
            Massage de répit sans table, dans le lit, le fauteuil ou la chaise roulante, entre <span class="whitespace-nowrap">Baie-Saint-Paul</span> et <span class="whitespace-nowrap">Saint-Siméon</span>.
          </p>
          <p class="mt-1.5 mb-0 text-[15px] leading-[1.55] text-texte-2">
            De 15 à 60&nbsp;minutes.
          </p>
          <NuxtLink
            to="/soins/massage-de-repit/"
            class="action-link mt-auto -mb-2.5 py-3"
          >
            Découvrir le massage de répit
          </NuxtLink>
        </li>
        <li class="card gap-1.5 p-5 text-left sm:px-6 sm:py-[22px]">
          <span class="eyebrow text-xs">Vous venez à moi</span>
          <h3 class="font-serif text-[22px] leading-tight font-medium text-balance text-titre">
            Sur table, à Clermont ou à <span class="whitespace-nowrap">La Malbaie</span>
          </h3>
          <p class="mb-0 text-[15px] leading-[1.55] text-texte-2">
            Massage de répit sur table, à mon bureau de Clermont ou à la clinique de physiothérapie France Roy.
          </p>
          <p class="mt-1.5 mb-0 text-[15px] leading-[1.55] text-texte-2">
            De 30 à 60&nbsp;minutes.
          </p>
          <NuxtLink
            to="/tarifs-et-lieux/#massage-sur-table"
            class="action-link mt-auto -mb-2.5 py-3"
          >
            Voir les lieux et les horaires
          </NuxtLink>
        </li>
      </ul>
    </section>

    <section class="relative mx-auto flex max-w-[880px] flex-col items-center gap-5 px-5 pt-8 pb-4 text-center sm:px-8 sm:pt-12 sm:pb-6">
      <span
        aria-hidden="true"
        class="h-0.5 w-14 rounded-sm bg-rose"
      />
      <h2 class="font-serif text-xl font-medium text-titre">
        Ce soin s’adresse à
      </h2>
      <AudiencePills />
    </section>

    <div class="relative mx-auto max-w-[880px] px-5 pt-6 pb-12 text-center sm:px-8 sm:pb-16">
      <a
        href="https://www.gorendezvous.com/virginiedang"
        class="btn-secondary"
      ><span>Lire les avis de mes clients sur Gorendezvous <span
        class="btn-arrow"
        aria-hidden="true"
      >→</span></span></a>
    </div>
  </div>
</template>
