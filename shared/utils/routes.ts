// Also drives the tests: every listed route must match its entry in test/fixtures/seo-baseline.json.
export const PRERENDER_ROUTES: string[] = [
  '/',
  '/a-propos/',
  '/demande-de-massage/',
  '/politiques-annulation-confidentialite/',
  '/soins/massage-de-repit/',
  '/tarifs-et-lieux/'
]

const LEGACY_TARGET = '/soins/massage-de-repit/'

export const LEGACY_REDIRECTS: Record<string, string> = Object.fromEntries([
  '/soins/drainage-lymphatique/',
  '/soins/massage-anti-stress/',
  '/soins/massage-deep-tissue/',
  '/soins/massage-femme-enceinte/',
  '/soins/massage-thailandais-sur-table/',
  '/soins/orthotherapie-kinesitherapie-soin-therapeutique/'
].map(route => [route, LEGACY_TARGET]))
