interface PageSeoInput {
  title: string
  description: string
  path: string
  schema?: Record<string, unknown>
}

export function usePageSeo({ title, description, path, schema }: PageSeoInput): void {
  const url = `${SITE_URL}${path}`
  useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogUrl: url })
  useHead({
    link: [{ rel: 'canonical', href: url }],
    script: schema ? [{ type: 'application/ld+json', innerHTML: JSON.stringify(schema) }] : []
  })
}
