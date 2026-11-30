'use client'

// Tema "Meridiano": escuro, serifa, cantos arredondados e jeito de aplicativo
// no celular (barra de navegação embaixo, escolha Rio/Atenas e abas na casa).

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CSSProperties, ReactNode, useEffect, useState } from 'react'
import { BedDouble, Home, KeyRound, Menu, Sparkles, X } from 'lucide-react'
import { T, type City, type House, type L } from '@/lib/demos/data'
import { useDemo } from './context'
import {
  Availability,
  BTN,
  DemoBar,
  Faq,
  FloorPlan,
  Gallery,
  GuestWhatsApp,
  InquiryForm,
  MapBox,
  Newsletter,
  Photo,
  PriceTag,
  Rules,
  Switches,
  VideoBlock,
} from './widgets'

export const MERIDIANO_VARS = {
  '--bg': '#0e1a17',
  '--surface': '#17271f',
  '--ink': '#f2ecdf',
  '--muted': '#a4b2a7',
  '--accent': '#d9784f',
  '--on-accent': '#1a0f09',
  '--line': '#2d4237',
  '--radius': '18px',
  '--display': 'var(--font-fraunces)',
  fontFamily: 'var(--font-manrope)',
  colorScheme: 'dark',
} as CSSProperties

const MENU = [
  ['concierge', T.concierge],
  ['corporativo', T.corporate],
  ['blog', T.blog],
  ['sobre', T.about],
  ['contato', T.contact],
  ['hospede', T.guestArea],
  ['painel', T.panel],
  ['privacidade', T.privacy],
  ['termos', T.terms],
] as const

export function MeridianoShell({ children }: { children: ReactNode }) {
  const { site, t, href } = useDemo()
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  useEffect(() => setOpen(false), [pathname])

  const tabs = [
    { path: '', label: t(T.home), icon: Home },
    { path: `casas/${site.houses[0].slug}`, label: t(T.residences), icon: BedDouble },
    { path: 'concierge', label: t(T.concierge), icon: Sparkles },
    { path: 'hospede', label: t(T.guestArea), icon: KeyRound },
  ]

  return (
    <>
      <DemoBar />
      <header className="sticky top-12 z-40 flex h-16 items-center justify-between border-b border-[var(--line)] bg-[var(--bg)] px-5">
        <Link href={href()} className="text-2xl italic [font-family:var(--display)]">
          {site.brand}
        </Link>
        <div className="flex items-center gap-2">
          <Switches />
          <button type="button" aria-label={t(T.menu)} aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-full border border-[var(--line)] p-2">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {open && (
          <nav className="absolute inset-x-0 top-16 max-h-[70svh] overflow-y-auto border-b border-[var(--line)] bg-[var(--surface)] p-5">
            <div className="mx-auto grid max-w-3xl grid-cols-2 gap-2">
              {MENU.map(([path, label]) => (
                <Link key={path} href={href(path)} className="rounded-xl border border-[var(--line)] p-3 text-sm">
                  {t(label)}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>
      <main className="pb-24">{children}</main>
      <footer className="border-t border-[var(--line)] px-5 pb-28 pt-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-2xl italic [font-family:var(--display)]">Newsletter</p>
          <Newsletter />
          <p className="mt-8 text-xs text-[var(--muted)]">© {site.brand} · marca fictícia · demonstração criada pela Multinexo</p>
        </div>
      </footer>
      <nav aria-label="Navegação principal" className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto grid max-w-xl grid-cols-4">
          {tabs.map(({ path, label, icon: Icon }) => {
            const active = pathname === href(path)
            return (
              <Link key={path || 'home'} href={href(path)} className={`flex flex-col items-center gap-1 py-3 text-[10px] ${active ? 'text-[var(--accent)]' : 'text-[var(--muted)]'}`}>
                <Icon size={20} />
                <span className="max-w-full truncate px-1">{label}</span>
              </Link>
            )
          })}
        </div>
      </nav>
      <GuestWhatsApp className="bottom-20" />
    </>
  )
}

const CITY_LABEL: Record<City, L> = {
  rio: { pt: 'Rio de Janeiro', en: 'Rio de Janeiro' },
  atenas: { pt: 'Atenas', en: 'Athens' },
}

export function MeridianoHome() {
  const { site, t, href, lang } = useDemo()
  const [city, setCity] = useState<City>('rio')
  const house = site.houses.find((h) => h.city === city) ?? site.houses[0]
  return (
    <>
      <section className="mx-auto max-w-5xl px-5 pt-8">
        <h1 className="text-5xl leading-[1.05] md:text-7xl [font-family:var(--display)]">{t(site.heroTitle)}</h1>
        <p className="mt-4 max-w-lg text-[var(--muted)]">{t(site.heroText)}</p>
        <div role="group" aria-label={t(T.residences)} className="mt-6 grid grid-cols-2 rounded-full border border-[var(--line)] p-1 md:max-w-md">
          {(['rio', 'atenas'] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={city === c}
              onClick={() => setCity(c)}
              className={`min-h-[44px] rounded-full text-sm transition ${city === c ? 'bg-[var(--accent)] font-semibold text-[var(--on-accent)]' : 'text-[var(--muted)]'}`}
            >
              {t(CITY_LABEL[c])}
            </button>
          ))}
        </div>
        <Link href={href(`casas/${house.slug}`)} className="relative mt-5 block h-[62svh] min-h-[400px] overflow-hidden rounded-[28px] text-white">
          <Photo key={city} name={`hero-${city}`} alt={house.name} eager />
          <div className="absolute inset-x-3 bottom-3 rounded-[20px] bg-black/55 p-4 backdrop-blur">
            <p className="text-3xl [font-family:var(--display)]">{house.name}</p>
            <p className="text-sm text-white/80">{t(house.tagline)}</p>
            <p className="mt-2 text-sm underline underline-offset-4">{t(T.see)} →</p>
          </div>
        </Link>
      </section>

      <section className="mt-10">
        <h2 className="mx-auto max-w-5xl px-5 text-3xl [font-family:var(--display)]">{lang === 'pt' ? 'Momentos' : 'Moments'}</h2>
        <div className="mt-4 flex snap-x gap-3 overflow-x-auto px-5 pb-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="h-72 w-56 shrink-0 snap-start overflow-hidden rounded-[var(--radius)]">
              <Photo name={`${city}-${n}`} alt={`${house.name}, ${n}`} />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-8 max-w-5xl px-5">
        <div className="grid gap-3 md:grid-cols-2">
          {site.houses.map((h) => (
            <Link key={h.slug} href={href(`casas/${h.slug}`)} className="rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)] p-5">
              <p className="text-xs uppercase tracking-widest text-[var(--accent)]">{t(h.place)}</p>
              <p className="mt-1 text-2xl [font-family:var(--display)]">{h.name}</p>
              <p className="mt-2 text-sm text-[var(--muted)]">
                {h.guests} {t(T.guests)} · {h.bedrooms} {t(T.bedrooms)}
              </p>
              <p className="mt-2 text-sm">
                <PriceTag house={h} />
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}

type Tab = 'gallery' | 'video' | 'plan' | 'calendar' | 'rules' | 'map' | 'faq'
const TABS: Tab[] = ['gallery', 'video', 'plan', 'calendar', 'rules', 'map', 'faq']

export function MeridianoHouse({ house }: { house: House }) {
  const { t, lang } = useDemo()
  const [tab, setTab] = useState<Tab>('gallery')
  const [asking, setAsking] = useState(false)
  return (
    <div className="mx-auto max-w-5xl px-5 pt-5">
      <div className="h-[48svh] min-h-[320px] overflow-hidden rounded-[28px]">
        <Photo name={`hero-${house.city}`} alt={house.name} eager />
      </div>
      <p className="mt-5 text-xs uppercase tracking-widest text-[var(--accent)]">{t(house.place)}</p>
      <h1 className="mt-1 text-4xl md:text-6xl [font-family:var(--display)]">{house.name}</h1>
      <p className="mt-3 max-w-2xl text-[var(--muted)]">{t(house.intro)}</p>
      <ul className="mt-4 flex flex-wrap gap-2 text-sm">
        {[`${house.guests} ${t(T.guests)}`, `${house.bedrooms} ${t(T.bedrooms)}`, `${house.baths} ${t(T.baths)}`, `${house.area} m²`].map((c) => (
          <li key={c} className="rounded-full border border-[var(--line)] px-3 py-1.5">
            {c}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-col gap-3 rounded-[var(--radius)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <PriceTag house={house} />
        <button type="button" onClick={() => setAsking(true)} className={BTN}>
          {t(T.inquire)}
        </button>
      </div>

      <div role="tablist" className="sticky top-28 z-30 -mx-5 mt-6 flex gap-2 overflow-x-auto bg-[var(--bg)] px-5 py-3">
        {TABS.map((id) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`min-h-[40px] shrink-0 rounded-full px-4 text-sm ${tab === id ? 'bg-[var(--ink)] text-[var(--bg)]' : 'border border-[var(--line)]'}`}
          >
            {t(T[id])}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="min-h-[360px] py-4">
        {tab === 'gallery' && <Gallery city={house.city} name={house.name} />}
        {tab === 'video' && <VideoBlock city={house.city} name={house.name} />}
        {tab === 'plan' && (
          <div className="max-w-xl">
            <FloorPlan house={house} />
          </div>
        )}
        {tab === 'calendar' && <Availability house={house} />}
        {tab === 'rules' && <Rules />}
        {tab === 'map' && <MapBox house={house} />}
        {tab === 'faq' && <Faq />}
      </div>

      {asking && (
        <div role="dialog" aria-modal="true" aria-label={t(T.inquire)} className="fixed inset-0 z-[80] flex items-end justify-center bg-black/70 sm:items-center">
          <div className="max-h-[92svh] w-full max-w-lg overflow-y-auto rounded-t-[28px] bg-[var(--bg)] p-5 sm:rounded-[28px]">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-2xl [font-family:var(--display)]">{lang === 'pt' ? 'Sua consulta' : 'Your inquiry'}</p>
              <button type="button" aria-label={t(T.close)} onClick={() => setAsking(false)} className="p-2">
                <X />
              </button>
            </div>
            <InquiryForm houseSlug={house.slug} />
          </div>
        </div>
      )}
    </div>
  )
}
