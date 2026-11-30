'use client'

import { ReactNode } from 'react'
import type { SiteId } from '@/lib/demos/data'
import type { Media } from '@/lib/demos/media'
import { DemoProvider, useDemo } from './context'
import { AUREA_VARS, AureaHome, AureaHouse, AureaShell } from './aurea'
import { MERIDIANO_VARS, MeridianoHome, MeridianoHouse, MeridianoShell } from './meridiano'
import { AboutPage, BlogPage, ConciergePage, ContactPage, CorporatePage, GuestPage, LegalPage, PanelPage } from './pages'

const THEMES = {
  aurea: { vars: AUREA_VARS, Shell: AureaShell, Home: AureaHome, HousePage: AureaHouse },
  meridiano: { vars: MERIDIANO_VARS, Shell: MeridianoShell, Home: MeridianoHome, HousePage: MeridianoHouse },
}

export function DemoFrame({ siteId, media, children }: { siteId: SiteId; media: Media; children: ReactNode }) {
  const { vars, Shell } = THEMES[siteId]
  return (
    <DemoProvider siteId={siteId} media={media}>
      <div style={vars} className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
        <Shell>{children}</Shell>
      </div>
    </DemoProvider>
  )
}

export function DemoPage({ siteId, path }: { siteId: SiteId; path: string[] }) {
  const { site, lang } = useDemo()
  const { Home, HousePage } = THEMES[siteId]
  const [page, slug] = path

  let content: ReactNode
  if (!page) content = <Home />
  else if (page === 'casas') {
    const house = site.houses.find((h) => h.slug === slug)
    content = house ? <HousePage key={house.slug} house={house} /> : <Home />
  } else if (page === 'concierge') content = <ConciergePage />
  else if (page === 'corporativo') content = <CorporatePage />
  else if (page === 'blog') content = <BlogPage slug={slug} />
  else if (page === 'sobre') content = <AboutPage />
  else if (page === 'contato') content = <ContactPage />
  else if (page === 'hospede') content = <GuestPage slug={slug} />
  else if (page === 'privacidade' || page === 'termos') content = <LegalPage kind={page} />
  else content = <PanelPage />

  return <div lang={lang === 'pt' ? 'pt-BR' : 'en'}>{content}</div>
}
