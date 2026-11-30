'use client'

// Tema "Aurea": luxo discreto, claro, Jost, fotos em tela cheia e muito respiro.

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CSSProperties, ReactNode, useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { T, type House } from '@/lib/demos/data'
import { useDemo } from './context'
import {
  Availability,
  BTN,
  BTN_LINE,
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
  Section,
  Switches,
  VideoBlock,
} from './widgets'

export const AUREA_VARS = {
  '--bg': '#f6f1e9',
  '--surface': '#fdfbf7',
  '--ink': '#2b2723',
  '--muted': '#756b60',
  '--accent': '#7c5f43',
  '--on-accent': '#fdfbf7',
  '--line': '#ded3c4',
  '--radius': '0px',
  '--display': 'var(--font-jost)',
  fontFamily: 'var(--font-jost)',
  fontWeight: 300,
} as CSSProperties

const NAV = [
  ['concierge', T.concierge],
  ['corporativo', T.corporate],
  ['blog', T.blog],
  ['sobre', T.about],
  ['contato', T.contact],
] as const

export function AureaShell({ children }: { children: ReactNode }) {
  const { site, t, href } = useDemo()
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  useEffect(() => setOpen(false), [pathname])

  return (
    <>
      <DemoBar />
      <header className="sticky top-12 z-40 border-b border-[var(--line)] bg-[var(--bg)]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link href={href()} className="text-lg uppercase tracking-[0.28em]">
            {site.brand.split(' ')[0]}
          </Link>
          <nav className="hidden items-center gap-6 text-sm tracking-wide lg:flex">
            {NAV.map(([path, label]) => (
              <Link key={path} href={href(path)} className="hover:text-[var(--accent)]">
                {t(label)}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Switches />
            <button type="button" aria-label={t(T.menu)} aria-expanded={open} onClick={() => setOpen(!open)} className="p-2 lg:hidden">
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="border-t border-[var(--line)] px-5 py-3 lg:hidden">
            {NAV.map(([path, label]) => (
              <Link key={path} href={href(path)} className="block py-3 text-lg">
                {t(label)}
              </Link>
            ))}
          </nav>
        )}
      </header>
      <main>{children}</main>
      <footer className="border-t border-[var(--line)] px-5 py-12">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-xl">Newsletter</p>
          <div className="max-w-lg">
            <Newsletter />
          </div>
          <nav className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[var(--muted)]">
            <Link href={href('hospede')}>{t(T.guestArea)}</Link>
            <Link href={href('privacidade')}>{t(T.privacy)}</Link>
            <Link href={href('termos')}>{t(T.terms)}</Link>
            <Link href={href('painel')}>{t(T.panel)}</Link>
          </nav>
          <p className="mt-6 text-xs text-[var(--muted)]">
            © {site.brand} · marca fictícia · demonstração criada pela Multinexo
          </p>
        </div>
      </footer>
      <GuestWhatsApp className="bottom-4" />
    </>
  )
}

export function AureaHome() {
  const { site, t, href, lang } = useDemo()
  return (
    <>
      <section className="relative h-[calc(100svh-7rem)] min-h-[480px] text-white">
        <Photo name="hero-rio" alt={site.houses[0].name} eager />
        <div className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-black/65 via-black/10 to-transparent px-5 pb-16 text-center">
          <p className="text-xs uppercase tracking-[0.35em]">{t(site.claim)}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-light leading-tight md:text-6xl">{t(site.heroTitle)}</h1>
          <p className="mt-4 max-w-md text-white/85">{t(site.heroText)}</p>
          <a href="#casas" className={`${BTN_LINE} mt-8`}>
            {t(T.residences)}
          </a>
        </div>
      </section>

      <div id="casas" className="scroll-mt-28">
        {site.houses.map((h, i) => (
          <section key={h.slug} className="md:grid md:grid-cols-2">
            <Link href={href(`casas/${h.slug}`)} className={`block h-[70svh] md:h-[640px] ${i % 2 ? 'md:order-2' : ''}`}>
              <Photo name={`hero-${h.city}`} alt={h.name} />
            </Link>
            <div className="flex flex-col justify-center px-6 py-12 md:px-16">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">{t(h.place)}</p>
              <h2 className="mt-3 text-4xl font-light">{h.name}</h2>
              <p className="mt-2 text-lg text-[var(--accent)]">{t(h.tagline)}</p>
              <p className="mt-4 max-w-md leading-relaxed">{t(h.intro)}</p>
              <p className="mt-4">
                <PriceTag house={h} />
              </p>
              <Link href={href(`casas/${h.slug}`)} className={`${BTN} mt-6 self-start`}>
                {t(T.see)}
              </Link>
            </div>
          </section>
        ))}
      </div>

      <Section title={lang === 'pt' ? 'Como funciona' : 'How it works'}>
        <ol className="grid gap-8 md:grid-cols-3">
          {(lang === 'pt'
            ? ['Você envia a consulta com as datas.', 'Nossa equipe avalia e aprova.', 'Você recebe o link da plataforma e reserva.']
            : ['Send an inquiry with your dates.', 'Our team reviews and approves.', 'Receive the platform link and book.']
          ).map((step, i) => (
            <li key={step} className="border-t border-[var(--accent)] pt-4">
              <span className="text-3xl font-light text-[var(--accent)]">0{i + 1}</span>
              <p className="mt-2">{step}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  )
}

export function AureaHouse({ house }: { house: House }) {
  const { t } = useDemo()
  return (
    <>
      <section className="relative h-[72svh] min-h-[420px] text-white">
        <Photo name={`hero-${house.city}`} alt={house.name} eager />
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 to-transparent p-6 md:p-14">
          <p className="text-xs uppercase tracking-[0.3em]">{t(house.place)}</p>
          <h1 className="mt-2 text-4xl font-light md:text-6xl">{house.name}</h1>
        </div>
      </section>
      <div className="mx-auto max-w-5xl px-5 pt-8">
        <p className="text-sm uppercase tracking-widest text-[var(--muted)]">
          {house.guests} {t(T.guests)} · {house.bedrooms} {t(T.bedrooms)} · {house.baths} {t(T.baths)} · {house.area} m²
        </p>
        <p className="mt-4 max-w-2xl text-xl leading-relaxed">{t(house.intro)}</p>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <a href="#consulta" className={BTN}>
            {t(T.inquire)}
          </a>
          <PriceTag house={house} />
        </div>
      </div>
      <Section title={t(T.gallery)}>
        <Gallery city={house.city} name={house.name} />
      </Section>
      <Section title={t(T.video)}>
        <VideoBlock city={house.city} name={house.name} />
      </Section>
      <Section title={t(T.plan)}>
        <div className="max-w-xl">
          <FloorPlan house={house} />
        </div>
      </Section>
      <Section title={t(T.rules)}>
        <Rules />
      </Section>
      <Section title={t(T.calendar)}>
        <Availability house={house} />
      </Section>
      <Section title={t(T.map)}>
        <MapBox house={house} />
      </Section>
      <Section title={t(T.faq)}>
        <Faq />
      </Section>
      <Section title={t(T.inquire)} id="consulta">
        <div className="max-w-lg">
          <InquiryForm houseSlug={house.slug} />
        </div>
      </Section>
    </>
  )
}
