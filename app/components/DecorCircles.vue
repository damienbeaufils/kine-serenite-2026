<script setup lang="ts">
const props = defineProps<{
  home?: boolean
  raisedRight?: boolean
  lowerRight?: boolean
}>()

const rightTop = props.raisedRight
  ? 'top-[110px] sm:top-[60px]'
  : props.lowerRight ? 'top-[220px] sm:top-[260px]' : 'top-[160px] sm:top-[60px]'
</script>

<template>
  <!-- Covers the nearest positioned ancestor; the content after it needs `relative` to paint on top. -->
  <div
    aria-hidden="true"
    class="pointer-events-none absolute inset-0 overflow-hidden print:hidden"
  >
    <div
      class="absolute rounded-full bg-peche opacity-45"
      :class="home ? '-top-[30px] -left-[90px] size-[210px] sm:-top-[60px] sm:-left-[180px] sm:size-[420px]' : '-top-5 -left-[85px] size-[190px] sm:-top-10 sm:-left-[170px] sm:size-[380px]'"
    />
    <div
      class="absolute rounded-full bg-rose opacity-50"
      :class="home ? 'top-[180px] -right-[70px] size-[170px] sm:top-[120px] sm:-right-[140px] sm:size-[340px]' : [rightTop, '-right-[65px] size-[160px] sm:-right-[130px] sm:size-[320px]']"
    />
  </div>
</template>
