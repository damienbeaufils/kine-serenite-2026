<script setup lang="ts">
usePageSeo({
  title: 'Massage de répit à domicile, en CHSLD, à l’hôpital ou sur table | Charlevoix',
  description: 'Massage de répit à domicile, en CHSLD, à l’hôpital ou sur table, pour aînés, handicap, maladies neurodégénératives, cancer et fin de vie. Charlevoix.',
  path: '/soins/massage-de-repit/',
  schema: {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'name': 'Massage de répit',
    'serviceType': 'Massothérapie adaptée',
    'url': `${SITE_URL}/soins/massage-de-repit/`,
    'description': 'Massage de répit pour les personnes à besoins particuliers et leurs proches aidants : sans table à domicile, en CHSLD ou à l’hôpital, ou sur table à Clermont et à La Malbaie.',
    'provider': { '@type': 'HealthAndBeautyBusiness', 'name': SITE_NAME, 'url': `${SITE_URL}/`, 'telephone': '+1-418-790-1294' },
    'areaServed': AREA_SERVED,
    'offers': [
      { '@type': 'Offer', 'name': 'À domicile, 15 à 20 minutes', 'price': '40', 'priceCurrency': 'CAD' },
      { '@type': 'Offer', 'name': 'À domicile, 30 minutes', 'price': '55', 'priceCurrency': 'CAD' },
      { '@type': 'Offer', 'name': 'À domicile, 45 minutes', 'price': '80', 'priceCurrency': 'CAD' },
      { '@type': 'Offer', 'name': 'À domicile, 60 minutes', 'price': '110', 'priceCurrency': 'CAD' },
      { '@type': 'Offer', 'name': 'Sur table, 30 minutes', 'price': '50', 'priceCurrency': 'CAD' },
      { '@type': 'Offer', 'name': 'Sur table, 45 minutes', 'price': '75', 'priceCurrency': 'CAD' },
      { '@type': 'Offer', 'name': 'Sur table, 60 minutes', 'price': '90', 'priceCurrency': 'CAD' }
    ]
  }
})
</script>

<template>
  <div class="relative leading-[normal]">
    <DecorCircles />
    <section class="relative mx-auto flex max-w-[760px] flex-col items-center gap-4 px-5 pt-6 pb-2 text-center sm:px-8 sm:pt-10">
      <span class="eyebrow">Je me déplace ou vous venez à moi · Charlevoix</span>
      <h1 class="font-serif text-[28px] leading-[1.2] font-medium text-titre sm:text-[34px]">
        Massage de répit
      </h1>
      <p class="mb-0 max-w-[680px] text-lg leading-normal text-balance sm:text-xl">
        Un massage doux et adapté, pour les personnes malades, âgées ou en situation de handicap, et pour leurs proches aidants.
      </p>
      <p class="mb-0 max-w-[680px] text-lg leading-normal text-balance sm:text-xl">
        À domicile, en CHSLD, à l’hôpital ou sur table.
      </p>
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

    <section
      class="relative mx-auto max-w-[1064px] px-5 pt-12 pb-2 sm:px-8"
      aria-labelledby="pour-qui"
    >
      <h2
        id="pour-qui"
        class="mb-2 font-serif text-2xl leading-[1.2] font-medium text-titre sm:text-[28px]"
      >
        À qui il s’adresse
      </h2>
      <p class="mb-5 max-w-[640px] leading-[1.65] text-texte-2">
        Aussi aux proches aidants, qui donnent beaucoup et prennent rarement du temps pour eux.
      </p>
      <AudiencePills align="start" />
    </section>

    <section
      class="relative mx-auto max-w-[1064px] px-5 pt-12 pb-2 sm:px-8"
      aria-labelledby="ou"
    >
      <h2
        id="ou"
        class="mb-2 font-serif text-2xl leading-[1.2] font-medium text-titre sm:text-[28px]"
      >
        Là où vous êtes
      </h2>
      <p class="mb-5 max-w-[640px] leading-[1.65] text-texte-2">
        Je me déplace sans table de massage, entre Baie-Saint-Paul et Saint-Siméon, du lundi au jeudi, sur demande. Je masse la personne dans son lit, son fauteuil ou sa chaise roulante. Je vous reçois aussi sur table.
      </p>
      <ul class="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
        <li class="card p-5 sm:p-6">
          <h3 class="font-serif text-xl leading-tight font-medium text-titre">
            À domicile
          </h3>
          <p class="mb-0 text-[15px] leading-[1.55] text-texte-2">
            Chez vous, là où vous êtes bien.
          </p>
        </li>
        <li class="card p-5 sm:p-6">
          <h3 class="font-serif text-xl leading-tight font-medium text-titre">
            En CHSLD
          </h3>
          <p class="mb-0 text-[15px] leading-[1.55] text-texte-2">
            Dans la chambre de la personne. Avec le personnel, j’échange seulement ce qui est utile au soin (heure de visite, précautions à prendre).
          </p>
        </li>
        <li class="card p-5 sm:p-6">
          <h3 class="font-serif text-xl leading-tight font-medium text-titre">
            À l’hôpital
          </h3>
          <p class="mb-0 text-[15px] leading-[1.55] text-texte-2">
            Dans le lit d’hôpital ou au fauteuil, sans déplacer la personne. Même échange avec le personnel.
          </p>
        </li>
        <li class="card p-5 sm:p-6">
          <h3 class="font-serif text-xl leading-tight font-medium text-titre">
            Sur table
          </h3>
          <p class="mb-0 text-[15px] leading-[1.55] text-texte-2">
            À mon bureau de Clermont ou à la clinique France Roy, à La Malbaie, si vous pouvez vous installer sur une table. Mes principales techniques&nbsp;: massage suédois, tissus profonds et thaïlandais, ce que j’appelle le soin Virginie.
          </p>
        </li>
      </ul>
      <p class="mt-5 mb-0">
        <NuxtLink
          to="/tarifs-et-lieux/"
          class="btn-secondary"
        >Voir les tarifs, les frais de déplacement et les horaires <span
          class="btn-arrow"
          aria-hidden="true"
        >→</span></NuxtLink>
      </p>
    </section>

    <section
      class="relative mx-auto max-w-[1064px] px-5 pt-12 pb-2 sm:px-8"
      aria-labelledby="deroulement"
    >
      <h2
        id="deroulement"
        class="mb-2 font-serif text-2xl leading-[1.2] font-medium text-titre sm:text-[28px]"
      >
        Comment se passe un massage
      </h2>
      <ol class="m-0 mt-4 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
        <li class="card p-5 sm:p-6">
          <span
            aria-hidden="true"
            class="flex size-8 items-center justify-center rounded-full bg-peche font-serif text-base text-texte-peche"
          >1</span>
          <h3 class="font-serif text-xl leading-tight font-medium text-titre">
            On se parle
          </h3>
          <p class="mb-0 text-[15px] leading-[1.55] text-texte-2">
            Vous m’écrivez ou vous m’appelez. Nous parlons de la situation et nous choisissons le jour, le lieu et la durée.
          </p>
        </li>
        <li class="card p-5 sm:p-6">
          <span
            aria-hidden="true"
            class="flex size-8 items-center justify-center rounded-full bg-peche font-serif text-base text-texte-peche"
          >2</span>
          <h3 class="font-serif text-xl leading-tight font-medium text-titre">
            Avant le premier massage
          </h3>
          <p class="mb-0 text-[15px] leading-[1.55] text-texte-2">
            Je pose quelques questions sur la santé de la personne, pour un soin sécuritaire. Dans certains cas, par exemple pendant un traitement contre le cancer ou après une chirurgie, je demande aussi l’accord du médecin ou de l’équipe soignante.
          </p>
        </li>
        <li class="card p-5 sm:p-6">
          <span
            aria-hidden="true"
            class="flex size-8 items-center justify-center rounded-full bg-peche font-serif text-base text-texte-peche"
          >3</span>
          <h3 class="font-serif text-xl leading-tight font-medium text-titre">
            Pendant le massage
          </h3>
          <p class="mb-0 text-[15px] leading-[1.55] text-texte-2">
            Selon les besoins, je masse les mains et les bras, les pieds et les jambes, le dos, les épaules et la nuque, la tête et le visage. Vous décidez de ce qui vous fait du bien.
          </p>
        </li>
      </ol>
    </section>

    <section
      class="relative mx-auto max-w-[1064px] px-5 pt-12 pb-2 sm:px-8"
      aria-labelledby="formation"
    >
      <div class="card gap-1.5 border-peche bg-peche px-5 py-5 sm:px-6">
        <h2
          id="formation"
          class="font-serif text-[22px] leading-tight font-medium text-titre"
        >
          Formée en masso-oncologie
        </h2>
        <p class="mb-0 max-w-[720px] text-[15px] leading-[1.6] text-texte-peche">
          Ma formation Chrysalide (160&nbsp;heures, terminée en novembre 2026) m’a préparée à masser les personnes atteintes d’un cancer, d’une maladie neurodégénérative ou d’une autre maladie grave.
        </p>
        <NuxtLink
          to="/a-propos/#formations"
          class="mt-0.5 inline-flex min-h-11 items-center self-start pt-2.5 pb-1 text-[15px] font-semibold text-texte-peche underline"
        >
          Voir mes formations
        </NuxtLink>
      </div>
    </section>

    <section
      class="relative mx-auto max-w-[1064px] px-5 pt-12 pb-2 sm:px-8"
      aria-labelledby="questions"
    >
      <h2
        id="questions"
        class="mb-2 font-serif text-2xl leading-[1.2] font-medium text-titre sm:text-[28px]"
      >
        Questions fréquentes
      </h2>
      <ul class="m-0 mt-4 list-none overflow-hidden rounded-[20px] border border-rose bg-white p-0">
        <li class="not-first:border-t not-first:border-rose">
          <details class="group">
            <summary class="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-2 text-base leading-[1.4] font-medium text-texte hover:text-titre focus-visible:outline-offset-[-3px] sm:px-6 after:flex after:size-7 after:flex-none after:items-center after:justify-center after:rounded-full after:bg-rose-pale after:text-xl after:leading-none after:text-rose-fonce after:content-['+'] group-open:after:content-['–'] [&::-webkit-details-marker]:hidden">
              La personne doit-elle se déshabiller&nbsp;?
            </summary>
            <div class="max-w-[720px] px-5 pb-4 text-[15px] leading-[1.6] text-texte-2 sm:px-6">
              <p class="mb-0">
                Pas forcément. Elle reste habillée ou non, selon son confort&nbsp;: nous en décidons ensemble.
              </p>
            </div>
          </details>
        </li>
        <li class="not-first:border-t not-first:border-rose">
          <details class="group">
            <summary class="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-2 text-base leading-[1.4] font-medium text-texte hover:text-titre focus-visible:outline-offset-[-3px] sm:px-6 after:flex after:size-7 after:flex-none after:items-center after:justify-center after:rounded-full after:bg-rose-pale after:text-xl after:leading-none after:text-rose-fonce after:content-['+'] group-open:after:content-['–'] [&::-webkit-details-marker]:hidden">
              Un proche peut-il rester pendant le massage&nbsp;?
            </summary>
            <div class="max-w-[720px] px-5 pb-4 text-[15px] leading-[1.6] text-texte-2 sm:px-6">
              <p class="mb-0">
                Oui, si la personne massée le souhaite.
              </p>
            </div>
          </details>
        </li>
        <li class="not-first:border-t not-first:border-rose">
          <details class="group">
            <summary class="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-2 text-base leading-[1.4] font-medium text-texte hover:text-titre focus-visible:outline-offset-[-3px] sm:px-6 after:flex after:size-7 after:flex-none after:items-center after:justify-center after:rounded-full after:bg-rose-pale after:text-xl after:leading-none after:text-rose-fonce after:content-['+'] group-open:after:content-['–'] [&::-webkit-details-marker]:hidden">
              La personne ne peut plus s’exprimer. Est-ce possible&nbsp;?
            </summary>
            <div class="max-w-[720px] px-5 pb-4 text-[15px] leading-[1.6] text-texte-2 sm:px-6">
              <p class="mb-0">
                Oui. Le consentement est très important pour moi&nbsp;: personne n’est massé sans accord. Chaque fois qu’elle peut s’exprimer, je vérifie avec elle qu’elle souhaite recevoir le massage. Sinon, je m’adresse à son représentant.
              </p>
            </div>
          </details>
        </li>
        <li class="not-first:border-t not-first:border-rose">
          <details class="group">
            <summary class="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-2 text-base leading-[1.4] font-medium text-texte hover:text-titre focus-visible:outline-offset-[-3px] sm:px-6 after:flex after:size-7 after:flex-none after:items-center after:justify-center after:rounded-full after:bg-rose-pale after:text-xl after:leading-none after:text-rose-fonce after:content-['+'] group-open:after:content-['–'] [&::-webkit-details-marker]:hidden">
              Peut-on recevoir un massage pendant un traitement contre le cancer&nbsp;?
            </summary>
            <div class="max-w-[720px] px-5 pb-4 text-[15px] leading-[1.6] text-texte-2 sm:px-6">
              <p class="mb-0">
                Oui. J’adapte le massage aux traitements et à l’état du jour. Dans certains cas, je demande aussi l’accord du médecin ou de l’équipe soignante.
              </p>
            </div>
          </details>
        </li>
        <li class="not-first:border-t not-first:border-rose">
          <details class="group">
            <summary class="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-2 text-base leading-[1.4] font-medium text-texte hover:text-titre focus-visible:outline-offset-[-3px] sm:px-6 after:flex after:size-7 after:flex-none after:items-center after:justify-center after:rounded-full after:bg-rose-pale after:text-xl after:leading-none after:text-rose-fonce after:content-['+'] group-open:after:content-['–'] [&::-webkit-details-marker]:hidden">
              Combien de temps dure un massage&nbsp;?
            </summary>
            <div class="max-w-[720px] px-5 pb-4 text-[15px] leading-[1.6] text-texte-2 sm:px-6">
              <p class="mb-0">
                De 15 à 60&nbsp;minutes à domicile, de 30 à 60&nbsp;minutes sur table. Un premier massage court permet d’apprivoiser le toucher à votre rythme.
              </p>
            </div>
          </details>
        </li>
        <li class="not-first:border-t not-first:border-rose">
          <details class="group">
            <summary class="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-2 text-base leading-[1.4] font-medium text-texte hover:text-titre focus-visible:outline-offset-[-3px] sm:px-6 after:flex after:size-7 after:flex-none after:items-center after:justify-center after:rounded-full after:bg-rose-pale after:text-xl after:leading-none after:text-rose-fonce after:content-['+'] group-open:after:content-['–'] [&::-webkit-details-marker]:hidden">
              Est-ce remboursé par les assurances&nbsp;?
            </summary>
            <div class="max-w-[720px] px-5 pb-4 text-[15px] leading-[1.6] text-texte-2 sm:px-6">
              <p class="mb-0">
                Je remets des reçus en massothérapie pour fins d’assurances. Je suis membre du Réseau des massothérapeutes professionnels du Québec (RMPQ).
              </p>
            </div>
          </details>
        </li>
        <li class="not-first:border-t not-first:border-rose">
          <details class="group">
            <summary class="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-2 text-base leading-[1.4] font-medium text-texte hover:text-titre focus-visible:outline-offset-[-3px] sm:px-6 after:flex after:size-7 after:flex-none after:items-center after:justify-center after:rounded-full after:bg-rose-pale after:text-xl after:leading-none after:text-rose-fonce after:content-['+'] group-open:after:content-['–'] [&::-webkit-details-marker]:hidden">
              Et s’il faut annuler&nbsp;?
            </summary>
            <div class="max-w-[720px] px-5 pb-4 text-[15px] leading-[1.6] text-texte-2 sm:px-6">
              <p class="mb-0">
                Prévenez-moi plus de 24&nbsp;h avant, sans frais. La personne massée, le proche ou le personnel de l’établissement peuvent me prévenir.
                <NuxtLink
                  to="/politiques-annulation-confidentialite/#annulation"
                  class="text-action-hover underline"
                >Voir la politique d’annulation</NuxtLink>
              </p>
            </div>
          </details>
        </li>
      </ul>
    </section>

    <ContactBox phrase="Vous vous demandez si le massage de répit convient à vous ou à un proche&nbsp;? Écrivez-moi ou appelez-moi. Par téléphone, laissez-moi un message vocal." />
  </div>
</template>
