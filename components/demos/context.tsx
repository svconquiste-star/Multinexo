'use client'

import { createContext, ReactNode, useContext, useEffect, useState } from 'react'
import { SITES, type Currency, type L, type Lang, type Site, type SiteId } from '@/lib/demos/data'
import type { Media } from '@/lib/demos/media'

interface Demo {
  site: Site
  media: Media
  lang: Lang
  currency: Currency
  setLang: (l: Lang) => void
  setCurrency: (c: Currency) => void
  t: (text: L) => string
  href: (path?: string) => string
}

const Ctx = createContext<Demo | null>(null)

export function useDemo(): Demo {
  const demo = useContext(Ctx)
  if (!demo) throw new Error('DemoProvider ausente')
  return demo
}

export function DemoProvider({ siteId, media, children }: { siteId: SiteId; media: Media; children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('pt')
  const [currency, setCurrencyState] = useState<Currency>('BRL')

  useEffect(() => {
    try {
      const l = localStorage.getItem('demo_lang')
      const c = localStorage.getItem('demo_currency')
      if (l === 'pt' || l === 'en') setLangState(l)
      if (c === 'BRL' || c === 'EUR') setCurrencyState(c)
      // Origem da visita (UTM), registrada junto da consulta.
      const q = new URLSearchParams(window.location.search)
      const utm = Array.from(q.entries()).filter(([k]) => k.startsWith('utm_'))
      if (utm.length) sessionStorage.setItem('demo_utm', utm.map(([k, v]) => `${k}=${v}`).join(' · '))
    } catch {}
  }, [])

  const store = (key: string, value: string) => {
    try {
      localStorage.setItem(key, value)
    } catch {}
  }

  const demo: Demo = {
    site: SITES[siteId],
    media,
    lang,
    currency,
    setLang: (l) => {
      setLangState(l)
      store('demo_lang', l)
    },
    setCurrency: (c) => {
      setCurrencyState(c)
      store('demo_currency', c)
    },
    t: (text) => text[lang],
    href: (path = '') => `/demos/${siteId}${path ? `/${path}` : ''}`,
  }

  return <Ctx.Provider value={demo}>{children}</Ctx.Provider>
}
