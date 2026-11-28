<script setup lang="ts">
usePageSeo({
  title: 'À propos – Virginie Dang, massothérapeute en massage de répit | Charlevoix',
  description: 'Virginie Dang, massothérapeute depuis 2020 dans Charlevoix : parcours, approche douce et bienveillante, et plus de 1 500 heures de formation.',
  path: '/a-propos/',
  schema: {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    'url': `${SITE_URL}/a-propos/`,
    'inLanguage': 'fr-CA',
    'mainEntity': {
      '@type': 'Person',
      'name': 'Virginie Dang',
      'jobTitle': 'Massothérapeute',
      'worksFor': { '@type': 'HealthAndBeautyBusiness', 'name': SITE_NAME, 'url': `${SITE_URL}/` },
      'memberOf': { '@type': 'Organization', 'name': 'Réseau des massothérapeutes professionnels du Québec' },
      'areaServed': 'Charlevoix, Québec'
    }
  }
})

const NBSP = '\u00A0'

const PILLS = [
  `Plus de 1${NBSP}500${NBSP}heures de formation`,
  'Membre du Réseau des massothérapeutes professionnels du Québec (RMPQ)',
  'Formée en masso-oncologie Chrysalide'
]

const JOURNEY = [
  'J’ai d’abord travaillé dans le tourisme, toujours au contact des gens. En 2020, je me suis réorientée vers la massothérapie et, depuis, je n’ai pas l’impression de travailler. Aller à la rencontre de l’autre pour l’aider a toujours fait partie de mes valeurs.',
  'J’ai commencé par approfondir mes connaissances du corps humain. Puis, petit à petit, j’ai compris que je voulais apporter du réconfort aux personnes qui pensent qu’un massage n’est plus possible pour elles, ou qu’elles ne le méritent pas.',
  `Aujourd’hui, je vais vers celles qui ne peuvent pas venir à moi ou s’installer sur une table de massage. Je les masse là où elles sont bien${NBSP}: dans leur lit d’hôpital, leur fauteuil ou leur chaise roulante, à domicile ou en CHSLD.`,
  'Je pense aussi aux proches aidants, qui donnent beaucoup et prennent rarement du temps pour eux. Le massage de répit leur est offert à eux aussi.'
]

const VALUES = [
  { title: 'Douceur', text: `Un toucher à votre rythme, adapté à votre confort et à votre état du jour. Le soin peut durer 15${NBSP}minutes ou une heure.` },
  { title: 'Bienveillance', text: 'Une présence attentive, sans jugement, pour la personne massée comme pour ses proches.' },
  { title: 'Respect de l’autonomie', text: 'Vous décidez de ce qui vous fait du bien. Je m’adapte à votre position, à vos limites et à vos envies.' }
]

const HETRE = 'École de massothérapie et kinésithérapie l’Hêtre'
const ACADEMIE = 'Académie de massage scientifique'

const TRAININGS: { year: string, title: string, school: string, hours: number, detail?: string }[] = [
  {
    year: '2026',
    title: 'Masso-oncologie Chrysalide',
    school: `${HETRE} · terminée en novembre 2026`,
    hours: 160,
    detail: 'Pour accompagner par le toucher les personnes atteintes d’un cancer, d’une maladie neurodégénérative, dégénérative ou d’une autre maladie grave.'
  },
  { year: '2026', title: 'Massage cicatriciel', school: HETRE, hours: 15 },
  { year: '2025', title: 'Massage thaïlandais sur table', school: HETRE, hours: 35 },
  { year: '2025', title: 'Anatomie musculaire avancée et points gâchettes', school: HETRE, hours: 30 },
  { year: '2023', title: 'Approche viscérale (massage du ventre)', school: HETRE, hours: 21 },
  { year: '2022', title: 'Deep tissue sans huile (tissus profonds)', school: 'Kiné-Concept Guijek', hours: 45 },
  { year: '2022', title: 'Orthothérapie (point Knap, isométrie, isoposture)', school: ACADEMIE, hours: 200 },
  { year: '2021', title: `Massothérapie avancée${NBSP}: kinésithérapie, massage de la femme enceinte et des enfants, lomi-lomi, oncologie, oscillation rythmée`, school: ACADEMIE, hours: 176 },
  { year: '2021', title: 'Drainage lymphatique, méthode du Dr Leduc', school: ACADEMIE, hours: 24 },
  { year: '2021', title: `Vacuothérapie${NBSP}: problématiques générales et sportives`, school: ACADEMIE, hours: 12 },
  { year: '2021', title: 'Massage suédois intramusculaire et de détente', school: ACADEMIE, hours: 424 },
  { year: '2020', title: 'Introduction au massage suédois cinétique', school: 'Institut Kiné-Concept', hours: 15 }
]
</script>

<template>
  <div class="relative leading-[normal]">
    <DecorCircles lower-right />

    <section class="relative mx-auto grid max-w-[1064px] grid-cols-1 items-center justify-items-center gap-6 px-5 pt-6 text-center sm:grid-cols-[200px_1fr] sm:justify-items-stretch sm:gap-8 sm:px-8 sm:pt-10 sm:text-left md:grid-cols-[280px_1fr] md:gap-12">
      <img
        src="/img/virginie_dang_photo_profil.jpg"
        :alt="IMAGE_ALT['virginie_dang_photo_profil.jpg']"
        width="280"
        height="280"
        class="size-[180px] rounded-full border-[6px] border-white bg-peche object-cover sm:size-[200px] md:size-[280px]"
      >
      <div class="flex flex-col gap-4">
        <span class="eyebrow">Massothérapeute depuis 2020 · Charlevoix</span>
        <h1 class="m-0 font-serif text-[28px] leading-[1.2] font-medium text-titre sm:text-[34px]">
          Bonjour, je suis Virginie
        </h1>
        <p class="m-0 text-lg leading-[1.5] text-texte sm:text-xl">
          Massothérapeute à Clermont et à <span class="whitespace-nowrap">La Malbaie</span>, je me déplace aussi (sans table de massage) à domicile, en CHSLD et à l’hôpital, pour masser les personnes malades, en situation de handicap ou âgées, et leurs proches aidants.
        </p>
        <p class="m-0">
          <a
            href="https://www.gorendezvous.com/virginiedang"
            class="btn-secondary"
          ><span>Lire les avis de mes clients sur Gorendezvous <span
            class="btn-arrow"
            aria-hidden="true"
          >→</span></span></a>
        </p>
        <ul
          role="list"
          class="m-0 flex list-none flex-wrap justify-center gap-3 p-0 sm:justify-start"
        >
          <li
            v-for="pill in PILLS"
            :key="pill"
            class="pill"
          >
            {{ pill }}{{ ' ' }}
          </li>
        </ul>
      </div>
    </section>

    <section
      class="relative mx-auto max-w-[1064px] px-5 pt-12 pb-2 sm:px-8"
      aria-labelledby="parcours"
    >
      <h2
        id="parcours"
        class="mb-2 font-serif text-2xl leading-[1.2] font-medium text-titre sm:text-[28px]"
      >
        Mon parcours
      </h2>
      <div class="max-w-[720px]">
        <p
          v-for="paragraph in JOURNEY"
          :key="paragraph"
          class="mb-4 leading-[1.7] text-texte-2"
        >
          {{ paragraph }}{{ ' ' }}
        </p>
      </div>
    </section>

    <section
      class="relative mx-auto max-w-[1064px] px-5 pt-12 pb-2 sm:px-8"
      aria-labelledby="approche"
    >
      <h2
        id="approche"
        class="mb-2 font-serif text-2xl leading-[1.2] font-medium text-titre sm:text-[28px]"
      >
        Mon approche
      </h2>
      <p class="mb-6 max-w-[640px] leading-[1.65] text-texte-2">
        Je m’appuie sur ma connaissance du corps et je m’adapte à chaque personne. Mon but&nbsp;: vous apporter du confort et un moment de détente, malgré la maladie ou la fatigue.
      </p>
      <ul
        role="list"
        class="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3"
      >
        <li
          v-for="(value, i) in VALUES"
          :key="value.title"
          class="card"
        >
          <span
            class="flex size-10 items-center justify-center rounded-full bg-peche font-serif text-lg text-texte-peche"
            aria-hidden="true"
          >{{ i + 1 }}</span>
          <h3 class="m-0 font-serif text-[22px] leading-normal font-medium text-titre">
            {{ value.title }}
          </h3>
          <p class="m-0 text-[15px] leading-[1.55] text-texte-2">
            {{ value.text }}
          </p>
          {{ ' ' }}
        </li>
      </ul>
    </section>

    <section
      class="relative mx-auto max-w-[1064px] px-5 pt-12 pb-2 sm:px-8"
      aria-labelledby="formations"
    >
      <h2
        id="formations"
        class="mb-2 scroll-mt-4 font-serif text-2xl leading-[1.2] font-medium text-titre sm:text-[28px]"
      >
        Mes formations
      </h2>
      <p class="mb-6 max-w-[640px] leading-[1.65] text-texte-2">
        Plus de 1&nbsp;500&nbsp;heures de formation depuis 2020. Voici mes principales formations.
      </p>
      <ol
        role="list"
        class="m-0 list-none rounded-[20px] border border-rose bg-white px-5 py-1 sm:px-6 sm:py-2 md:columns-2 md:gap-x-10"
      >
        <li
          v-for="training in TRAININGS"
          :key="training.title"
          class="grid grid-cols-[44px_1fr_auto] items-baseline gap-3 border-b border-rose-pale py-2.5 break-inside-avoid last:border-b-0 md:nth-6:border-b-0 md:nth-7:break-before-column"
        >
          <span class="text-[13px] font-semibold text-rose-fonce">{{ training.year }}</span>
          {{ ' ' }}
          <span>
            <span class="block text-[14px] leading-[1.4] font-medium text-texte">{{ training.title }}</span>
            {{ ' ' }}
            <span class="mt-px block text-[13px] leading-[1.4] text-texte-2">{{ training.school }}</span>
            {{ ' ' }}
            <span
              v-if="training.detail"
              class="mt-1 block text-[13px] leading-[1.4] text-texte-2 italic"
            >{{ training.detail }}</span>
          </span>
          {{ ' ' }}
          <span class="text-[13px] whitespace-nowrap text-texte-2">{{ training.hours }}{{ NBSP }}h</span>
          {{ ' ' }}
        </li>
      </ol>
    </section>

    <section
      class="relative mx-auto max-w-[1064px] px-5 pt-12 pb-2 sm:px-8"
      aria-labelledby="association"
    >
      <h2
        id="association"
        class="mb-2 font-serif text-2xl leading-[1.2] font-medium text-titre sm:text-[28px]"
      >
        Membre d’une association professionnelle
      </h2>
      <RmpqCard class="mt-4">
        <p>Je remets des reçus en massothérapie pour fins d’assurances.</p>
        <p>
          <NuxtLink
            to="/tarifs-et-lieux/"
            class="text-action-hover underline"
          >Voir les tarifs et les lieux de soin</NuxtLink>
        </p>
        <p>
          <a
            href="https://www.gorendezvous.com/virginiedang"
            class="text-action-hover underline"
          >Lire les avis de mes clients sur Gorendezvous</a>
        </p>
      </RmpqCard>
    </section>

    <ContactBox phrase="Vous vous demandez si le massage de répit est fait pour vous ou pour un proche&nbsp;? Écrivez-moi ou appelez-moi. Par téléphone, laissez-moi un message vocal." />
  </div>
</template>
