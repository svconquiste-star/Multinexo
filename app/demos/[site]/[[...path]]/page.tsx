import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DemoPage } from '@/components/demos/DemoSite'
import { POSTS, SITE_IDS, SITES, type SiteId } from '@/lib/demos/data'

export const dynamicParams = false

type Params = { site: string; path?: string[] }

function paths(site: SiteId): string[][] {
  const houses = SITES[site].houses
  return [
    [],
    ...houses.map((h) => ['casas', h.slug]),
    ['concierge'],
    ['corporativo'],
    ['blog'],
    ...POSTS.map((p) => ['blog', p.slug]),
    ['sobre'],
    ['contato'],
    ['hospede'],
    ...houses.map((h) => ['hospede', h.slug]),
    ['privacidade'],
    ['termos'],
    ['painel'],
  ]
}

export function generateStaticParams(): Params[] {
  return SITE_IDS.flatMap((site) => paths(site).map((path) => ({ site, path })))
}

// Marca fictícia: fica fora do Google.
export function generateMetadata({ params }: { params: Params }): Metadata {
  const site = SITES[params.site as SiteId]
  if (!site) return {}
  const title = `${site.brand} · site demonstrativo | Multinexo`
  const description = `Demonstração de site criado pela Multinexo: ${site.claim.pt}. Marca fictícia.`
  const url = `/demos/${[site.id, ...(params.path ?? [])].join('/')}`
  const image = `/demos/fotos/${site.id === 'aurea' ? 'hero-rio' : 'hero-atenas'}.webp`
  return {
    title,
    description,
    robots: { index: false, follow: true },
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', locale: 'pt_BR', images: [{ url: image, alt: site.brand }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

export default function Page({ params }: { params: Params }) {
  const site = params.site as SiteId
  const path = params.path ?? []
  if (!SITE_IDS.includes(site) || !paths(site).some((p) => p.join('/') === path.join('/'))) notFound()
  return <DemoPage siteId={site} path={path} />
}
