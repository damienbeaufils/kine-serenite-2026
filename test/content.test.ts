import { describe, expect, it } from 'vitest'
import { PRERENDER_ROUTES } from '../shared/utils/routes'
import { baseline } from './helpers/baseline'
import { loadRoute, normalize } from './helpers/output'

describe.each(PRERENDER_ROUTES)('%s content', (route) => {
  const $ = loadRoute(route)
  const expected = baseline.pages[route]!

  it('keeps the h1 headings', () => {
    expect($('h1').map((_, el) => normalize($(el).text())).get()).toEqual(expected.h1)
  })

  it('keeps the text of the main area', () => {
    expect(normalize($('main').text())).toBe(expected.text)
  })
})

describe('home page', () => {
  const $ = loadRoute('/')
  const hrefs = $('main a').map((_, el) => $(el).attr('href')).get()

  it('links the request CTA, the phone number and both cards', () => {
    expect($('main a[href="/demande-de-massage/"]').first().text().trim()).toBe('Demander un massage pour moi ou pour un proche')
    expect(hrefs).toContain('tel:4187901294')
    expect(hrefs).toContain('/soins/massage-de-repit/')
    expect(hrefs).toContain('/tarifs-et-lieux/#massage-sur-table')
  })

  it('has the hidden heading over the two cards', () => {
    expect($('main h2.sr-only').text().trim()).toBe('Deux façons de recevoir un massage')
    expect($('main h2.sr-only + ul > li')).toHaveLength(2)
  })

  it('lists the seven audiences', () => {
    expect($('main h2:contains("Ce soin s’adresse à")').nextAll('ul').find('li')).toHaveLength(7)
  })

  it('links the Gorendezvous reviews', () => {
    expect($('main a[href="https://www.gorendezvous.com/virginiedang"]').text()).toContain('Lire les avis de mes clients sur Gorendezvous')
  })
})

describe('à propos page', () => {
  const $ = loadRoute('/a-propos/')

  it('has the formations anchor on a 12-entry ordered list', () => {
    expect($('main h2#formations ~ ol > li')).toHaveLength(12)
  })

  it('lists the three values', () => {
    expect($('main #approche ~ ul > li')).toHaveLength(3)
  })
})

describe('massage de répit page', () => {
  const $ = loadRoute('/soins/massage-de-repit/')

  it('has seven closed questions', () => {
    expect($('main details')).toHaveLength(7)
    expect($('main details[open]')).toHaveLength(0)
  })

  it('lists the audiences, the places and the steps', () => {
    expect($('main #pour-qui ~ ul > li')).toHaveLength(7)
    expect($('main #ou ~ ul > li')).toHaveLength(4)
    expect($('main #deroulement ~ ol > li')).toHaveLength(3)
  })

  it('links the rates page, the training and the cancellation policy', () => {
    const hrefs = $('main a').map((_, el) => $(el).attr('href')).get()
    expect(hrefs).toEqual(expect.arrayContaining(['/tarifs-et-lieux/', '/a-propos/#formations', '/politiques-annulation-confidentialite/#annulation']))
  })
})

describe('rates and places page', () => {
  const $ = loadRoute('/tarifs-et-lieux/')

  it('lists every rate with a non-breaking space before the dollar sign', () => {
    const prices = $('main .card').map((_, el) => $(el).text().match(/\d+\u00A0\$/g) ?? []).get().flat()
    expect(prices).toEqual(['40\u00A0$', '55\u00A0$', '80\u00A0$', '110\u00A0$', '10\u00A0$', '20\u00A0$', '30\u00A0$', '50\u00A0$', '75\u00A0$', '90\u00A0$'])
  })

  it('has the table massage anchor and its two places', () => {
    expect($('main #massage-sur-table')).toHaveLength(1)
    expect($('main #massage-sur-table dl')).toHaveLength(2)
  })

  it('links the RMPQ logo to the member directory', () => {
    expect($('main a:has(img)').attr('href')).toBe('https://rmpq.ca/repertoire-des-membres/clermont/virginie-dang-778809/')
  })
})
