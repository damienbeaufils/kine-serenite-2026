import { readFileSync, statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { PRERENDER_ROUTES } from '../shared/utils/routes'
import { allOutputFiles, loadRoute, normalize, outputPath, routeFile } from './helpers/output'

const ROUTE = '/politiques-annulation-confidentialite/'

describe('site shell', () => {
  const $ = loadRoute(ROUTE)
  const links = (selector: string) => $(selector).map((_, el) => ({ text: normalize($(el).text()), href: $(el).attr('href') })).get()

  it('links the logo to the home page, named by its alt text only', () => {
    const logo = $('header > a').first()
    expect(logo.attr('href')).toBe('/')
    expect(logo.attr('aria-label')).toBeUndefined()
    expect(logo.find('img').attr('src')).toBe('/img/logo-kine-serenite.svg')
    expect(logo.find('img').attr('alt')).toBe('Kiné-Sérénité massothérapie')
  })

  it('lists the main menu links in order, then the request button', () => {
    expect(links('header nav[aria-label="Menu principal"] li > a')).toEqual([
      { text: 'Accueil', href: '/' },
      { text: 'Massage de répit', href: '/soins/massage-de-repit/' },
      { text: 'Tarifs et lieux', href: '/tarifs-et-lieux/' },
      { text: 'À propos de moi', href: '/a-propos/' },
      { text: 'Politiques', href: '/politiques-annulation-confidentialite/' },
      { text: 'Demander un massage', href: '/demande-de-massage/' }
    ])
  })

  it('renders a closed Menu button that controls the link list', () => {
    const button = $('header nav[aria-label="Menu principal"] button')
    expect(normalize(button.text())).toBe('Menu')
    expect(button.attr('type')).toBe('button')
    expect(button.attr('aria-expanded')).toBe('false')
    expect($(`#${button.attr('aria-controls')}`).is('header nav ul')).toBe(true)
  })

  it('lists the contact details outside the footer navigation', () => {
    const list = $('footer ul[aria-label="Coordonnées"]')
    expect(list.closest('nav')).toHaveLength(0)
    expect(links('footer ul[aria-label="Coordonnées"] li > a')).toEqual([
      { text: '418-790-1294', href: 'tel:4187901294' },
      { text: 'virginiedang.massotherapeute@gmail.com', href: 'mailto:virginiedang.massotherapeute@gmail.com' },
      { text: 'Facebook Messenger', href: 'https://www.facebook.com/virginiedang.massotherapeute' }
    ])
  })

  it('lists the page links in the footer navigation', () => {
    expect(links('footer nav[aria-label="Pied de page"] li > a')).toEqual([
      { text: 'Accueil', href: '/' },
      { text: 'Massage de répit', href: '/soins/massage-de-repit/' },
      { text: 'Tarifs et lieux', href: '/tarifs-et-lieux/' },
      { text: 'À propos de moi', href: '/a-propos/' },
      { text: 'Politique d’annulation', href: '/politiques-annulation-confidentialite/#annulation' },
      { text: 'Politique de confidentialité', href: '/politiques-annulation-confidentialite/#confidentialite' }
    ])
  })

  it('names the footer links by their visible text, with the separators left to CSS', () => {
    expect($('footer a[aria-label]')).toHaveLength(0)
    expect($('footer li').text()).not.toContain('·')
  })

  it('places the footer after main, not inside it', () => {
    expect($('main footer')).toHaveLength(0)
    expect($('main ~ footer')).toHaveLength(1)
  })

  it('prints the build year in the copyright, with RMPQ spelled out', () => {
    const buildYear = statSync(outputPath(routeFile(ROUTE))).mtime.getFullYear()
    expect(normalize($('footer p').text())).toBe(`© ${buildYear} Kiné-Sérénité · Virginie Dang, massothérapeute membre du RMPQ · Charlevoix`)
    expect($('footer abbr').attr('title')).toBe('Réseau des massothérapeutes professionnels du Québec')
  })

  it('inlines the SVG of the menu icon', () => {
    const inlined = [...$('style').text().matchAll(/:where\(\.i-mdi\\:([a-z-]+)\)\{[^}]*--svg:url\("data:image\/svg\+xml,/g)].map(match => match[1])
    expect(inlined).toContain('menu')
  })

  it('does not depend on a remote icon API', () => {
    const html = allOutputFiles().filter(file => file.endsWith('.html')).map(file => readFileSync(file, 'utf8')).join('\n')
    expect(html).not.toMatch(/api\.iconify\.design|\/api\/_nuxt_icon/)
  })
})

describe('focus ring', () => {
  it('offsets the outline on links by 2px', () => {
    const css = allOutputFiles().filter(file => file.endsWith('.css')).map(file => readFileSync(file, 'utf8')).join('\n')
    expect(css).toMatch(/:focus-visible,a:focus-visible\{[^}]*outline-offset:2px/)
  })
})

describe.each(PRERENDER_ROUTES)('%s header', (route) => {
  it('marks only the menu link to this page as current', () => {
    const $ = loadRoute(route)
    expect($('header nav a[aria-current="page"]').map((_, el) => $(el).attr('href')).get()).toEqual([route])
  })
})
