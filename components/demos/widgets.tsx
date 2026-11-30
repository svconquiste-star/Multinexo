'use client'

// Peças usadas pelos dois demos. As cores vêm de variáveis CSS definidas por
// cada tema (--bg, --surface, --ink, --muted, --accent, --on-accent, --line, --radius).

import Link from 'next/link'
import { FormEvent, ReactNode, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react'
import WhatsAppLink from '@/components/WhatsAppLink'
import { FAQS, price, RULES, T, type City, type House } from '@/lib/demos/data'
import { busyDays, dayKey } from '@/lib/demos/ical'
import { useDemo } from './context'

export const BTN =
  'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius)] bg-[var(--accent)] px-6 py-3 text-sm font-medium uppercase tracking-[0.14em] text-[var(--on-accent)] transition hover:opacity-90'
export const BTN_LINE =
  'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius)] border border-current px-6 py-3 text-sm font-medium uppercase tracking-[0.14em] transition hover:opacity-70'
const INPUT =
  'w-full rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-base text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none'

const TONES: Record<string, string> = {
  rio: 'linear-gradient(160deg,#9db8a8 0%,#4f7566 45%,#1f3b36 100%)',
  atenas: 'linear-gradient(160deg,#e9d9bd 0%,#9fb4c4 45%,#2f4f6b 100%)',
  other: 'linear-gradient(160deg,#d9c3a5 0%,#8d7358 55%,#3b2f25 100%)',
}

/** Foto de public/demos/fotos ou, se ainda não existe, um bloco de cor. */
export function Photo({ name, alt, className = '', eager }: { name: string; alt: string; className?: string; eager?: boolean }) {
  const { media } = useDemo()
  const src = media[name]
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover ${className}`}
      />
    )
  }
  const tone = name.includes('rio') ? TONES.rio : name.includes('atenas') ? TONES.atenas : TONES.other
  return (
    <div role="img" aria-label={alt} className={`relative h-full w-full ${className}`} style={{ background: tone }}>
      <span className="absolute bottom-2 right-2 rounded bg-black/35 px-2 py-1 text-[10px] uppercase tracking-widest text-white/80">
        foto: {name}
      </span>
    </div>
  )
}

export function Switches({ className = '' }: { className?: string }) {
  const { lang, setLang, currency, setCurrency } = useDemo()
  const item = (on: boolean) => `min-h-[36px] min-w-[36px] px-1 text-xs tracking-widest ${on ? 'font-semibold underline underline-offset-4' : 'opacity-60'}`
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div role="group" aria-label="Idioma / Language" className="flex">
        {(['pt', 'en'] as const).map((l) => (
          <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)} className={item(lang === l)}>
            {l.toUpperCase()}
          </button>
        ))}
      </div>
      <div role="group" aria-label="Moeda / Currency" className="flex">
        {(['BRL', 'EUR'] as const).map((c) => (
          <button key={c} type="button" aria-pressed={currency === c} onClick={() => setCurrency(c)} className={item(currency === c)}>
            {c === 'BRL' ? 'R$' : '€'}
          </button>
        ))}
      </div>
    </div>
  )
}

export function PriceTag({ house }: { house: House }) {
  const { t, currency, lang } = useDemo()
  return (
    <span>
      <span className="text-[var(--muted)]">{t(T.from)} </span>
      <strong className="font-semibold">{price(house, currency, lang)}</strong>
      <span className="text-[var(--muted)]"> {t(T.perNight)}</span>
    </span>
  )
}

export function Gallery({ city, name }: { city: City; name: string }) {
  const [open, setOpen] = useState<number | null>(null)
  const photos = [1, 2, 3, 4, 5, 6].map((n) => `${city}-${n}`)
  const move = (step: number) => setOpen((i) => (i === null ? i : (i + step + photos.length) % photos.length))

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowLeft') move(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
        {photos.map((p, i) => (
          <button key={p} type="button" onClick={() => setOpen(i)} className="aspect-[4/3] overflow-hidden rounded-[var(--radius)]">
            <Photo name={p} alt={`${name}, ${i + 1}`} />
          </button>
        ))}
      </div>
      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={name} className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4">
          <button type="button" aria-label="Fechar" onClick={() => setOpen(null)} className="absolute right-4 top-4 p-3 text-white">
            <X />
          </button>
          <button type="button" aria-label="Anterior" onClick={() => move(-1)} className="absolute left-1 p-3 text-white">
            <ChevronLeft />
          </button>
          <div className="aspect-[4/3] w-full max-w-4xl">
            <Photo name={photos[open]} alt={`${name}, ${open + 1}`} />
          </div>
          <button type="button" aria-label="Próxima" onClick={() => move(1)} className="absolute right-1 p-3 text-white">
            <ChevronRight />
          </button>
        </div>
      )}
    </>
  )
}

export function VideoBlock({ city, name }: { city: City; name: string }) {
  const { media, lang } = useDemo()
  const src = media[`video-${city}`]
  return (
    <div className="aspect-video overflow-hidden rounded-[var(--radius)]">
      {src ? (
        <video src={src} controls preload="none" playsInline poster={media[`hero-${city}`]} className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full items-center justify-center border border-dashed border-[var(--line)] p-6 text-center text-sm text-[var(--muted)]">
          {lang === 'pt' ? `Espaço para o vídeo da ${name}` : `Video slot for ${name}`}
        </div>
      )}
    </div>
  )
}

export function FloorPlan({ house }: { house: House }) {
  const { lang } = useDemo()
  const rooms =
    lang === 'pt'
      ? ['Sala e jantar', 'Cozinha', 'Suíte principal', 'Quartos', 'Terraço']
      : ['Living and dining', 'Kitchen', 'Master suite', 'Bedrooms', 'Terrace']
  const boxes = [
    [4, 4, 190, 120],
    [194, 4, 122, 120],
    [4, 124, 120, 92],
    [124, 124, 110, 92],
    [234, 124, 82, 92],
  ]
  return (
    <figure>
      <svg viewBox="0 0 320 220" className="w-full text-[var(--ink)]" role="img" aria-label={`${house.name}: planta ilustrativa`}>
        {boxes.map(([x, y, w, h], i) => (
          <g key={rooms[i]}>
            <rect x={x} y={y} width={w} height={h} fill="none" stroke="currentColor" strokeWidth="1.2" />
            <text x={x + w / 2} y={y + h / 2} textAnchor="middle" fontSize="9" fill="currentColor">
              {rooms[i]}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="mt-2 text-sm text-[var(--muted)]">
        {house.area} m² · {lang === 'pt' ? 'planta ilustrativa' : 'illustrative plan'}
      </figcaption>
    </figure>
  )
}

export function Rules() {
  const { t } = useDemo()
  return (
    <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {RULES.map((r) => (
        <li key={r.pt} className="py-3">
          {t(r)}
        </li>
      ))}
    </ul>
  )
}

export function MapBox({ house }: { house: House }) {
  const { t } = useDemo()
  const d = 0.008
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${house.lon - d},${house.lat - d},${house.lon + d},${house.lat + d}&layer=mapnik`
  return (
    <figure>
      <iframe title={`${t(T.map)}: ${t(house.place)}`} src={src} loading="lazy" className="h-72 w-full rounded-[var(--radius)] border-0" />
      <figcaption className="mt-2 text-sm text-[var(--muted)]">{t(house.place)}</figcaption>
    </figure>
  )
}

export function Availability({ house }: { house: House }) {
  const { lang } = useDemo()
  const [busy, setBusy] = useState<Set<string> | null>(null)
  const [offset, setOffset] = useState(0)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    fetch(`/demos/ical/${house.slug}`)
      .then((r) => (r.ok ? r.text() : Promise.reject()))
      .then((ics) => setBusy(busyDays(ics)))
      .catch(() => setFailed(true))
  }, [house.slug])

  if (failed) return <p className="text-sm text-[var(--muted)]">Calendário indisponível no momento.</p>
  if (!busy) return <div className="h-72" aria-busy="true" />

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const month = new Date(today.getFullYear(), today.getMonth() + offset, 1)
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const locale = lang === 'pt' ? 'pt-BR' : 'en-GB'

  return (
    <div className="max-w-sm">
      <div className="mb-3 flex items-center justify-between">
        <button type="button" aria-label="Mês anterior" disabled={offset === 0} onClick={() => setOffset(offset - 1)} className="p-3 disabled:opacity-25">
          <ChevronLeft size={18} />
        </button>
        <p className="capitalize">{month.toLocaleDateString(locale, { month: 'long', year: 'numeric' })}</p>
        <button type="button" aria-label="Próximo mês" disabled={offset === 11} onClick={() => setOffset(offset + 1)} className="p-3 disabled:opacity-25">
          <ChevronRight size={18} />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-sm">
        {(lang === 'pt' ? ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'] : ['S', 'M', 'T', 'W', 'T', 'F', 'S']).map((d, i) => (
          <span key={i} className="text-xs text-[var(--muted)]">
            {d}
          </span>
        ))}
        {Array.from({ length: month.getDay() }, (_, i) => (
          <span key={`v${i}`} />
        ))}
        {Array.from({ length: days }, (_, i) => {
          const date = new Date(month.getFullYear(), month.getMonth(), i + 1)
          const taken = busy.has(dayKey(date))
          const past = date < today
          return (
            <span
              key={i}
              className={`rounded-[var(--radius)] py-2 ${
                past ? 'opacity-25' : taken ? 'line-through opacity-40' : 'bg-[var(--surface)] ring-1 ring-[var(--line)]'
              }`}
              title={taken ? (lang === 'pt' ? 'Ocupado' : 'Booked') : undefined}
            >
              {i + 1}
            </span>
          )
        })}
      </div>
      <p className="mt-3 text-xs text-[var(--muted)]">
        {lang === 'pt' ? 'Riscado = ocupado. Sincronizado via iCal (dados de exemplo).' : 'Struck through = booked. Synced via iCal (sample data).'}
      </p>
    </div>
  )
}

export function Faq() {
  const { t } = useDemo()
  return (
    <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {FAQS.map((f) => (
        <details key={f.q.pt} className="group py-1">
          <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-4">
            {t(f.q)}
            <span className="text-xl group-open:rotate-45">+</span>
          </summary>
          <p className="pb-4 text-[var(--muted)]">{t(f.a)}</p>
        </details>
      ))}
    </div>
  )
}

/** Consulta sujeita a aprovação. No demo nada é enviado nem guardado. */
export function InquiryForm({ houseSlug }: { houseSlug?: string }) {
  const { site, lang, t } = useDemo()
  const pt = lang === 'pt'
  const [house, setHouse] = useState(houseSlug ?? site.houses[0].slug)
  const [stage, setStage] = useState<'form' | 'review' | 'approved'>('form')
  const [utm, setUtm] = useState('')
  const [today, setToday] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const chosen = site.houses.find((h) => h.slug === house) ?? site.houses[0]

  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10))
  }, [])

  function submit(e: FormEvent) {
    e.preventDefault()
    try {
      setUtm(sessionStorage.getItem('demo_utm') || (pt ? 'acesso direto' : 'direct visit'))
    } catch {}
    setStage('review')
  }

  if (stage !== 'form') {
    return (
      <div className="rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)] p-6" aria-live="polite">
        {stage === 'review' ? (
          <>
            <h3 className="text-xl">{pt ? 'Consulta recebida, em análise' : 'Inquiry received, under review'}</h3>
            <p className="mt-2 text-[var(--muted)]">
              {pt ? 'A equipe avalia o pedido antes de liberar o link de reserva.' : 'The team reviews your request before sharing the booking link.'}
            </p>
            <ul className="mt-4 space-y-1 text-sm text-[var(--muted)]">
              <li>
                {pt ? 'Origem registrada' : 'Recorded source'}: {utm}
              </li>
              <li>{pt ? 'Eventos simulados' : 'Simulated events'}: Meta Pixel + Conversions API, Google Ads, GA4</li>
            </ul>
            <button type="button" onClick={() => setStage('approved')} className={`${BTN} mt-5 w-full`}>
              {pt ? 'Demo: aprovar consulta' : 'Demo: approve inquiry'}
            </button>
          </>
        ) : (
          <>
            <h3 className="text-xl">{pt ? 'Aprovada!' : 'Approved!'}</h3>
            <p className="mt-2 text-[var(--muted)]">
              {pt ? `Reserve a ${chosen.name} em ${chosen.platforms.join(' ou ')}:` : `Book ${chosen.name} on ${chosen.platforms.join(' or ')}:`}
            </p>
            <div className="mt-4 flex flex-col gap-2">
              {chosen.platforms.map((p) => (
                <span key={p} className={BTN_LINE}>
                  {p} (link demo)
                </span>
              ))}
            </div>
          </>
        )}
        <button type="button" onClick={() => setStage('form')} className="mt-4 min-h-[44px] text-sm underline">
          {pt ? 'Nova consulta' : 'New inquiry'}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} data-clarity-mask="True" className="space-y-3">
      <label className="block text-sm">
        {pt ? 'Casa' : 'House'}
        <select className={`${INPUT} mt-1`} value={house} onChange={(e) => setHouse(e.target.value)}>
          {site.houses.map((h) => (
            <option key={h.slug} value={h.slug}>
              {h.name} · {t(h.place)}
            </option>
          ))}
        </select>
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm">
          Check-in
          <input type="date" required min={today} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className={`${INPUT} mt-1`} />
        </label>
        <label className="block text-sm">
          Check-out
          <input type="date" required min={checkIn || today} className={`${INPUT} mt-1`} />
        </label>
      </div>
      <input required aria-label={pt ? 'Nome' : 'Name'} placeholder={pt ? 'Nome' : 'Name'} className={INPUT} />
      <input required type="email" aria-label="E-mail" placeholder="E-mail" className={INPUT} />
      <input
        type="number"
        min={1}
        max={chosen.guests}
        required
        aria-label={pt ? 'Número de hóspedes' : 'Number of guests'}
        placeholder={`${pt ? 'Hóspedes (até' : 'Guests (up to'} ${chosen.guests})`}
        className={INPUT}
      />
      <textarea rows={3} aria-label={pt ? 'Motivo da viagem' : 'Reason for the trip'} placeholder={pt ? 'Conte sobre a viagem' : 'Tell us about your trip'} className={INPUT} />
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" required className="mt-1 h-5 w-5 shrink-0 accent-[var(--accent)]" />
        {pt ? 'Concordo com a política de privacidade (LGPD/GDPR).' : 'I agree to the privacy policy (LGPD/GDPR).'}
      </label>
      <button type="submit" className={`${BTN} w-full`}>
        {pt ? 'Enviar consulta' : 'Send inquiry'}
      </button>
      <p className="text-xs text-[var(--muted)]">
        {pt ? 'Demonstração: use dados fictícios. Nada é enviado nem reservado.' : 'Demo: use made-up data. Nothing is sent or booked.'}
      </p>
    </form>
  )
}

export function Newsletter() {
  const { lang } = useDemo()
  const [ok, setOk] = useState(false)
  const pt = lang === 'pt'
  if (ok) return <p aria-live="polite">{pt ? 'Inscrição simulada (Brevo/Mailchimp).' : 'Simulated sign-up (Brevo/Mailchimp).'}</p>
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setOk(true)
      }}
      data-clarity-mask="True"
      className="flex flex-col gap-2 sm:flex-row"
    >
      <input type="email" required aria-label="E-mail" placeholder={pt ? 'Seu e-mail' : 'Your e-mail'} className={INPUT} />
      <button type="submit" className={BTN}>
        {pt ? 'Assinar' : 'Subscribe'}
      </button>
    </form>
  )
}

/** Botão de WhatsApp do hóspede, com o catálogo (simulado). */
export function GuestWhatsApp({ className = '' }: { className?: string }) {
  const { site, lang, t, href } = useDemo()
  const [open, setOpen] = useState(false)
  const pt = lang === 'pt'
  return (
    <div className={`fixed right-4 z-50 ${className}`}>
      {open && (
        <div className="mb-3 w-72 rounded-2xl bg-white p-4 text-gray-900 shadow-2xl">
          <p className="text-sm font-semibold">{site.brand} · WhatsApp</p>
          <p className="mt-1 text-xs text-gray-500">
            {pt ? 'Simulação do catálogo sincronizado (API oficial, compatível com ManyChat).' : 'Simulated synced catalog (official API, ManyChat compatible).'}
          </p>
          <ul className="mt-3 space-y-2">
            {site.houses.map((h) => (
              <li key={h.slug}>
                <Link href={href(`casas/${h.slug}`)} onClick={() => setOpen(false)} className="block rounded-lg border border-gray-200 p-2 text-sm">
                  <strong>{h.name}</strong>
                  <span className="block text-xs text-gray-500">
                    <PriceTag house={h} />
                  </span>
                  <span className="block text-xs text-gray-500">{t(h.place)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      <button
        type="button"
        aria-label="WhatsApp (demo)"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1faf54] text-white shadow-lg"
      >
        {open ? <X /> : <MessageCircle />}
      </button>
    </div>
  )
}

/** Faixa da Multinexo no topo: deixa claro que é demo e leva ao pedido. */
export function DemoBar() {
  const { site } = useDemo()
  const message = `Olá, Daniel! Vi o site demonstrativo "${site.brand}" nos cases e quero um site assim para o meu negócio.`
  return (
    <div className="sticky top-0 z-[60] flex h-12 items-center justify-between gap-2 bg-[#111827] px-3 text-white">
      <Link href="/cases#sites" className="shrink-0 py-2 text-xs underline underline-offset-2">
        ← Cases
      </Link>
      <p className="truncate text-center text-[11px] text-white/70">Site demonstrativo · marca fictícia</p>
      <WhatsAppLink
        href={`https://wa.me/5531993121211?text=${encodeURIComponent(message)}`}
        location={`demo-${site.id}`}
        className="shrink-0 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 px-3 py-2 text-xs font-semibold"
      >
        Quero um site assim
      </WhatsAppLink>
    </div>
  )
}

export function Section({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className="mx-auto w-full max-w-5xl scroll-mt-28 px-5 py-10 md:py-14">
      <h2 className="mb-6 text-2xl md:text-3xl [font-family:var(--display)]">{title}</h2>
      {children}
    </section>
  )
}
