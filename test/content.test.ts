import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { PRERENDER_ROUTES } from '../shared/utils/routes'
import { APPS_SCRIPT_URL, TURNSTILE_SITE_KEY } from '../shared/utils/site'
import { baseline } from './helpers/baseline'
import { allOutputFiles, loadRoute, normalize } from './helpers/output'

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

describe('request page form', () => {
  const $ = loadRoute('/demande-de-massage/')
  const form = $('main form')

  it('ties every control to its label by for and id', () => {
    const ids = form.find('input, select, textarea').map((_, el) => $(el).attr('id')).get()
    expect(ids).toEqual(['pour-moi', 'pour-proche', 'nom', 'courriel', 'telephone', 'lieu', 'municipalite', 'message', 'site-web', 'consentement'])
    for (const id of ids) expect($(`label[for="${id}"]`), id).toHaveLength(1)
  })

  it('points every aria-describedby at an element of the page', () => {
    const refs = form.find('[aria-describedby]').map((_, el) => $(el).attr('aria-describedby')!.split(' ')).get()
    expect(refs.length).toBeGreaterThan(0)
    for (const id of refs) expect($(`#${id}`), id).toHaveLength(1)
  })

  it('groups the radio buttons and the contact fields in fieldsets with legends', () => {
    const fieldsets = form.find('fieldset')
    expect(fieldsets.map((_, el) => normalize($(el).children('legend').text())).get()).toEqual(['Ce massage est pour', 'Comment vous joindre'])
    expect(fieldsets.eq(0).find('input[type="radio"][name="pour"]').map((_, el) => $(el).attr('value')).get()).toEqual(['moi', 'proche'])
    expect(fieldsets.eq(1).find('#courriel, #telephone')).toHaveLength(2)
  })

  it('ties the radio error to each radio button', () => {
    const radios = form.find('input[name="pour"]')
    expect(radios).toHaveLength(2)
    radios.each((_, el) => {
      expect($(el).attr('aria-describedby')).toBe('err-pour')
      expect($(el).attr('aria-invalid')).toBe('false')
    })
  })

  it('offers the five places after an empty first choice', () => {
    expect(form.find('#lieu option').map((_, el) => [[$(el).attr('value'), normalize($(el).text())]]).get()).toEqual([
      ['', 'Choisir'],
      ...['À domicile', 'En CHSLD', 'À l’hôpital', 'Sur table, à Clermont', 'Autre'].map(lieu => [lieu, lieu])
    ])
  })

  it('hides the honeypot from people and screen readers', () => {
    const honeypot = form.find('input[name="site_web"]')
    expect(honeypot.attr('tabindex')).toBe('-1')
    expect(honeypot.attr('autocomplete')).toBe('off')
    expect(honeypot.closest('[aria-hidden="true"]')).toHaveLength(1)
  })

  it('validates in script and caps the message at 1000 characters', () => {
    expect(form.attr('novalidate')).toBeDefined()
    expect(form.find('textarea#message').attr('maxlength')).toBe('1000')
  })

  it('has the Turnstile container and ships the Apps Script endpoint', () => {
    expect(form.find('#turnstile-widget')).toHaveLength(1)
    expect(APPS_SCRIPT_URL).toMatch(/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/)
    expect(allOutputFiles().filter(file => file.endsWith('.js')).some(file => readFileSync(file, 'utf8').includes(APPS_SCRIPT_URL))).toBe(true)
  })

  // CI deploys a push to main only when the tests pass.
  it.runIf(process.env.GITHUB_REF === 'refs/heads/main')('replaces the placeholder endpoint and site key before deploying', () => {
    expect(APPS_SCRIPT_URL, 'the CORS-spike echo script').not.toContain('AKfycbz8uosD-VTkUKhE5G14vsrixnbEjG6YHOekrLxGI_KlS5FnSTd6quhAp7bZXy9hMsbthQ')
    expect(TURNSTILE_SITE_KEY, 'a Cloudflare test key').not.toMatch(/^\dx0000/)
  })
})
