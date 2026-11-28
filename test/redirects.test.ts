import { describe, expect, it } from 'vitest'
import { LEGACY_REDIRECTS } from '../shared/utils/routes'
import { readOutput, routeFile } from './helpers/output'

describe.each(Object.entries(LEGACY_REDIRECTS))('%s legacy redirect', (route, target) => {
  it('refreshes to its target', () => {
    expect(readOutput(routeFile(route))).toContain(`<meta http-equiv="refresh" content="0; url=${target}">`)
  })

  it('stays out of the sitemap', () => {
    expect(readOutput('sitemap.xml')).not.toContain(route)
  })
})
