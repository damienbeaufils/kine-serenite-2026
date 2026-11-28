<script setup lang="ts">
withDefaults(defineProps<{
  align?: 'center' | 'start'
}>(), { align: 'center' })

const AUDIENCES = [
  'Aînés et personnes en perte d’autonomie',
  'Personnes en situation de handicap physique',
  'Personnes avec maladies neurodégénératives (Parkinson, Alzheimer, SLA...)',
  'Personnes en fin de vie',
  'Personnes avec un diagnostic de cancer',
  'Personnes en soins palliatifs',
  'Proches aidants'
]
</script>

<template>
  <ul
    role="list"
    class="m-0 flex list-none flex-wrap gap-2.5 p-0 text-[15px] leading-[1.4] text-texte"
    :class="align === 'center' ? 'justify-center' : 'justify-start'"
  >
    <li
      v-for="audience in AUDIENCES"
      :key="audience"
      class="w-full rounded-full border border-rose bg-white px-[18px] py-2.5 sm:w-auto"
    >
      {{ audience }}{{ ' ' }}
    </li>
  </ul>
</template>
