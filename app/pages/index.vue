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
  <div>
    <HomeIntroduction class="mb-5" />
    <HomeRates class="mb-10" />
    <HomeAbout class="mb-10" />
    <HomeServices />
  </div>
</template>
