<script setup lang="ts">
usePageSeo({
  title: 'Tarifs et lieux – Massage de répit à domicile et sur table | Charlevoix',
  description: 'Tarifs du massage de répit à domicile, en CHSLD ou à l’hôpital (40 $ à 110 $), du massage sur table (50 $ à 90 $) et frais de déplacement dans Charlevoix.',
  path: '/tarifs-et-lieux/'
})

const NBSP = '\u00A0'

const HOME_PRICES = [
  { duration: `15 à 20${NBSP}min`, price: `40${NBSP}$`, description: 'Un premier pas tout en douceur, pour apprivoiser le toucher à votre rythme.' },
  { duration: `30${NBSP}min`, price: `55${NBSP}$`, description: 'Un moment de présence et de détente, selon votre état du jour.' },
  { duration: `45${NBSP}min`, price: `80${NBSP}$`, description: 'Du temps pour prendre soin de vous.' },
  { duration: `60${NBSP}min`, price: `110${NBSP}$`, description: 'Une heure entière pour vous détendre, sans vous presser.' }
]

const TABLE_PRICES = [
  { duration: `30${NBSP}min`, price: `50${NBSP}$` },
  { duration: `45${NBSP}min`, price: `75${NBSP}$` },
  { duration: `60${NBSP}min`, price: `90${NBSP}$` }
]

const TRAVEL_FEES = [
  { fee: `10${NBSP}$`, places: ['Clermont', 'Sainte-Agnès', 'La Malbaie – centre-ville', 'Pointe-au-Pic', 'Cap-à-l’Aigle'] },
  { fee: `20${NBSP}$`, places: ['Saint-Fidèle', 'Saint-Hilarion', 'Notre-Dame-des-Monts', 'Saint-Aimé-des-Lacs'] },
  { fee: `30${NBSP}$`, places: ['Baie-Saint-Paul', 'Saint-Siméon', 'Les Éboulements', 'Saint-Irénée'] }
]

// A part with neither `to` nor `href` is plain text that must not wrap.
interface Part { text: string, href?: string, to?: string }
interface Line { parts: (string | Part)[], note?: boolean }

const LOCATIONS: { name: string, rows: { label: string, lines: Line[] }[] }[] = [
  {
    name: 'Bureau de Clermont',
    rows: [
      { label: 'Adresse', lines: [{ parts: ['2 rue Beauregard, Clermont'] }] },
      {
        label: 'Horaire',
        lines: [
          { parts: [`Mardi, 9${NBSP}h à 17${NBSP}h${NBSP}30`] },
          { parts: [`Dernier rendez-vous à 16${NBSP}h${NBSP}30`], note: true }
        ]
      },
      {
        label: 'Rendez-vous',
        lines: [{ parts: [{ text: '418-790-1294', href: 'tel:4187901294' }, ' ou ', { text: 'le formulaire de demande', to: '/demande-de-massage/' }] }]
      },
      {
        label: 'Accessibilité',
        lines: [
          { parts: ['Non adapté pour les personnes à mobilité réduite'] },
          { parts: [`Pour une personne à mobilité réduite${NBSP}: la clinique France Roy, ou le massage de répit à domicile.`], note: true }
        ]
      }
    ]
  },
  {
    name: 'Clinique de physiothérapie France Roy',
    rows: [
      { label: 'Adresse', lines: [{ parts: ['425 boulevard de Comporté, ', { text: 'La Malbaie' }] }] },
      {
        label: 'Horaire',
        lines: [
          { parts: [`Lundi, 14${NBSP}h${NBSP}30 à 19${NBSP}h${NBSP}45`] },
          { parts: [`Mercredi, 13${NBSP}h${NBSP}15 à 18${NBSP}h${NBSP}45`] },
          { parts: [`Jeudi, 9${NBSP}h${NBSP}30 à 14${NBSP}h${NBSP}45`] }
        ]
      },
      {
        label: 'Rendez-vous',
        lines: [
          { parts: [{ text: '418-665-3980', href: 'tel:4186653980' }] },
          { parts: ['Directement à la clinique'], note: true }
        ]
      },
      { label: 'Accessibilité', lines: [{ parts: ['Adapté pour les personnes à mobilité réduite'] }] }
    ]
  }
]
</script>

<template>
  <div class="relative leading-[normal]">
    <DecorCircles raised-right />
    <section class="relative mx-auto flex max-w-[760px] flex-col items-center gap-4 px-5 pt-8 pb-2 text-center sm:px-8 sm:pt-10">
      <span class="eyebrow">Je me déplace · Sur table, au bureau ou en clinique · Charlevoix</span>
      <h1 class="font-serif text-[28px] leading-[1.2] font-medium text-titre sm:text-[34px]">
        Tarifs et lieux
      </h1>
    </section>

    <section
      class="relative mx-auto max-w-[1064px] px-5 pt-12 pb-2 sm:px-8"
      aria-labelledby="domicile"
    >
      <span class="eyebrow mb-1 block text-[12px]">Je me déplace</span>
      <h2
        id="domicile"
        class="mb-2 font-serif text-2xl leading-[1.2] font-medium text-titre sm:text-[28px]"
      >
        À domicile, en CHSLD ou à l’hôpital
      </h2>
      <p class="mb-6 max-w-[640px] leading-[1.65] text-texte-2">
        Sans table de massage&nbsp;: je vous masse dans votre fauteuil, votre lit ou votre chaise roulante. Je m’adapte à votre état du jour. Sur demande, du lundi au jeudi.
      </p>
      <ul
        role="list"
        class="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4"
      >
        <li
          v-for="item in HOME_PRICES"
          :key="item.duration"
          class="card"
        >
          <h3 class="m-0 text-[13px] leading-[1.4] font-semibold tracking-[0.08em] text-rose-fonce uppercase">
            {{ item.duration }}
          </h3>
          <span class="font-serif text-[32px] leading-none font-medium text-titre sm:text-4xl">{{ item.price }}</span>
          <span class="text-[15px] leading-[1.55] text-texte-2">{{ item.description }}</span>
          {{ ' ' }}
        </li>
      </ul>
    </section>

    <section
      class="relative mx-auto max-w-[1064px] px-5 pt-12 pb-2 sm:px-8"
      aria-labelledby="deplacement"
    >
      <h2
        id="deplacement"
        class="mb-2 font-serif text-2xl leading-[1.2] font-medium text-titre sm:text-[28px]"
      >
        Frais de déplacement
      </h2>
      <p class="mb-6 max-w-[640px] leading-[1.65] text-texte-2">
        Ces frais s’ajoutent au tarif du massage à domicile, en CHSLD ou à l’hôpital. Secteur desservi&nbsp;: région de Charlevoix, entre <span class="whitespace-nowrap">Baie-Saint-Paul</span> et <span class="whitespace-nowrap">Saint-Siméon</span>.
      </p>
      <ul
        role="list"
        class="m-0 grid list-none grid-cols-1 gap-4 p-0 lg:grid-cols-3"
      >
        <li
          v-for="item in TRAVEL_FEES"
          :key="item.fee"
          class="card bg-rose-pale"
        >
          <span class="font-serif text-[32px] leading-none font-medium text-titre sm:text-4xl">{{ item.fee }}</span>
          <span class="text-[15px] leading-[1.55] text-texte-2"><template
            v-for="(place, i) in item.places"
            :key="place"
          >{{ i > 0 ? ', ' : '' }}<span class="whitespace-nowrap">{{ place }}</span></template></span>
          {{ ' ' }}
        </li>
      </ul>
    </section>

    <section
      id="massage-sur-table"
      class="relative mx-auto max-w-[1064px] px-5 pt-12 pb-2 sm:px-8"
      aria-labelledby="sur-table"
    >
      <span class="eyebrow mb-1 block text-[12px]">Vous venez à moi</span>
      <h2
        id="sur-table"
        class="mb-2 font-serif text-2xl leading-[1.2] font-medium text-titre sm:text-[28px]"
      >
        Sur table, à Clermont ou à <span class="whitespace-nowrap">La Malbaie</span>
      </h2>
      <p class="mb-6 max-w-[640px] leading-[1.65] text-texte-2">
        À mon bureau de Clermont ou à la clinique de physiothérapie France Roy, pour les personnes qui peuvent se déplacer et s’installer sur une table de massage.
      </p>
      <ul
        role="list"
        class="m-0 grid list-none grid-cols-1 gap-4 p-0 lg:grid-cols-3"
      >
        <li class="card">
          <h3 class="m-0 text-[13px] leading-[1.4] font-semibold tracking-[0.08em] text-rose-fonce uppercase">
            30 à 60&nbsp;min
          </h3>
          <ul
            role="list"
            class="mt-0.5 mb-1 list-none p-0"
          >
            <li
              v-for="item in TABLE_PRICES"
              :key="item.duration"
              class="flex items-baseline justify-between border-b border-rose-pale py-1.5 text-[15px] text-texte-2 last:border-b-0"
            >
              <span>{{ item.duration }}</span>
              <span class="font-serif text-[26px] leading-[1.1] font-medium text-titre">{{ item.price }}</span>
              {{ ' ' }}
            </li>
          </ul>
          <span class="text-[15px] leading-[1.55] text-texte-2">Le soin Virginie&nbsp;: massage suédois, tissus profonds et thaïlandais.</span>
          <div class="mt-2 flex flex-col gap-1.5 border-t border-rose pt-3.5">
            <span class="text-[12px] font-semibold tracking-[0.08em] text-rose-fonce uppercase">Nouveaux clients</span>
            <p class="mb-0 text-[15px] leading-[1.55] text-texte">
              Pour les mêmes personnes qu’à domicile&nbsp;: aînés, handicap, maladie neurodégénérative, cancer, soins palliatifs et proches aidants.
            </p>
          </div>
          {{ ' ' }}
        </li>
        <li
          v-for="location in LOCATIONS"
          :key="location.name"
          class="card gap-3 border-peche bg-peche text-texte-peche"
        >
          <h3 class="m-0 font-serif text-xl leading-tight font-medium text-titre">
            {{ location.name }}
          </h3>
          <dl class="m-0 flex flex-col">
            <div
              v-for="row in location.rows"
              :key="row.label"
              class="grid grid-cols-1 gap-0.5 border-t border-texte-peche/20 py-2.5 first:border-t-0 first:pt-0 sm:max-lg:grid-cols-[140px_1fr] sm:max-lg:items-baseline sm:max-lg:gap-4"
            >
              <dt class="text-[12px] font-semibold tracking-[0.08em] uppercase">
                {{ row.label }}
              </dt>
              <dd class="m-0 text-[15px] leading-[1.5]">
                <template
                  v-for="(line, i) in row.lines"
                  :key="i"
                >
                  <template v-if="i > 0">
                    {{ ' ' }}<br>
                  </template><span :class="{ 'text-[14px]': line.note }"><template
                    v-for="(part, j) in line.parts"
                    :key="j"
                  ><NuxtLink
                    v-if="typeof part !== 'string' && part.to"
                    :to="part.to"
                    class="whitespace-nowrap text-texte-peche underline"
                  >{{ part.text }}</NuxtLink><a
                    v-else-if="typeof part !== 'string' && part.href"
                    :href="part.href"
                    class="whitespace-nowrap text-texte-peche underline"
                  >{{ part.text }}</a><span
                    v-else-if="typeof part !== 'string'"
                    class="whitespace-nowrap"
                  >{{ part.text }}</span><template v-else>{{ part }}</template></template></span>
                </template>
              </dd>
              {{ ' ' }}
            </div>
          </dl>
        </li>
      </ul>
    </section>

    <section
      class="relative mx-auto max-w-[1064px] px-5 pt-12 pb-2 sm:px-8"
      aria-labelledby="paiement"
    >
      <h2
        id="paiement"
        class="mb-2 font-serif text-2xl leading-[1.2] font-medium text-titre sm:text-[28px]"
      >
        Paiement et reçus d’assurance
      </h2>
      <RmpqCard class="mt-4">
        <p>Je remets des reçus en massothérapie pour fins d’assurances.</p>
        <p>Paiement par virement Interac, en argent comptant ou par carte de débit.</p>
      </RmpqCard>
    </section>

    <ContactBox phrase="Écrivez-moi pour vous ou pour un proche. Par téléphone, laissez-moi un message vocal." />
  </div>
</template>
