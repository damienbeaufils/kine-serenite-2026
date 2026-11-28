import * as cheerio from 'cheerio'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { PRERENDER_ROUTES } from '../shared/utils/routes'
import { AREA_SERVED } from '../shared/utils/site'
import { allOutputFiles, loadRoute, outputPath, routeFile } from './helpers/output'

const BUSINESS = '+1-418-790-1294'
const NBSP = '\u00A0'

const expected: Record<string, object> = {
  '/': {
    '@context': 'https://schema.org',
    '@type': 'HealthAndBeautyBusiness',
    'name': 'Kiné-Sérénité – Virginie Dang, massothérapeute',
    'url': 'https://kine-serenite.ca/',
    'telephone': BUSINESS,
    'email': 'virginiedang.massotherapeute@gmail.com',
    'description': 'Massage de répit pour les personnes à besoins particuliers, à domicile, en CHSLD ou à l’hôpital.',
    'address': { '@type': 'PostalAddress', 'addressLocality': 'Clermont', 'addressRegion': 'QC', 'addressCountry': 'CA' },
    'areaServed': AREA_SERVED
  },
  '/soins/massage-de-repit/': {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'name': 'Massage de répit',
    'serviceType': 'Massothérapie adaptée',
    'url': 'https://kine-serenite.ca/soins/massage-de-repit/',
    'description': 'Massage de répit pour les personnes à besoins particuliers et leurs proches aidants : sans table à domicile, en CHSLD ou à l’hôpital, ou sur table à Clermont et à La Malbaie.',
    'provider': { '@type': 'HealthAndBeautyBusiness', 'name': 'Kiné-Sérénité', 'url': 'https://kine-serenite.ca/', 'telephone': BUSINESS },
    'areaServed': AREA_SERVED,
    'offers': [
      ['À domicile, 15 à 20', 40],
      ['À domicile, 30', 55],
      ['À domicile, 45', 80],
      ['À domicile, 60', 110],
      ['Sur table, 30', 50],
      ['Sur table, 45', 75],
      ['Sur table, 60', 90]
    ].map(([name, price]) => ({ '@type': 'Offer', 'name': `${name}${NBSP}minutes`, 'price': String(price), 'priceCurrency': 'CAD' }))
  },
  '/a-propos/': {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    'url': 'https://kine-serenite.ca/a-propos/',
    'inLanguage': 'fr-CA',
    'mainEntity': {
      '@type': 'Person',
      'name': 'Virginie Dang',
      'jobTitle': 'Massothérapeute',
      'worksFor': { '@type': 'HealthAndBeautyBusiness', 'name': 'Kiné-Sérénité', 'url': 'https://kine-serenite.ca/' },
      'memberOf': { '@type': 'Organization', 'name': 'Réseau des massothérapeutes professionnels du Québec' },
      'areaServed': 'Charlevoix, Québec'
    }
  },
  '/demande-de-massage/': {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    'name': 'Demander un massage de répit',
    'url': 'https://kine-serenite.ca/demande-de-massage/',
    'inLanguage': 'fr-CA',
    'about': { '@type': 'HealthAndBeautyBusiness', 'name': 'Kiné-Sérénité', 'url': 'https://kine-serenite.ca/', 'telephone': BUSINESS }
  },
  '/politiques-annulation-confidentialite/': {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    'name': 'Politiques d’annulation et de confidentialité',
    'url': 'https://kine-serenite.ca/politiques-annulation-confidentialite/',
    'inLanguage': 'fr-CA',
    'dateModified': '2026-11-25',
    'publisher': { '@type': 'HealthAndBeautyBusiness', 'name': 'Kiné-Sérénité', 'url': 'https://kine-serenite.ca/' }
  }
}

describe.each(PRERENDER_ROUTES)('%s structured data', (route) => {
  it('has exactly the expected JSON-LD block', () => {
    const $ = loadRoute(route)
    const blocks = $('script[type="application/ld+json"]').map((_, el) => JSON.parse($(el).text())).get()
    expect(blocks).toEqual(route in expected ? [expected[route]] : [])
  })
})

it('publishes no street address, postal code or opening hours', () => {
  const withSchema = new Set(Object.keys(expected).map(route => outputPath(routeFile(route))))
  for (const file of allOutputFiles().filter(file => file.endsWith('.html'))) {
    const $ = cheerio.load(readFileSync(file, 'utf8'))
    const blocks = $('script[type="application/ld+json"]').map((_, el) => $(el).text()).get()
    if (withSchema.has(file)) expect(blocks.length, file).toBeGreaterThan(0)
    for (const block of blocks) expect(block, file).not.toMatch(/streetAddress|postalCode|openingHours/)
  }
})
