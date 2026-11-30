'use client'

// Páginas internas comuns aos dois demos (o visual muda pelo tema).

import Link from 'next/link'
import { useState } from 'react'
import { POSTS, T, type L } from '@/lib/demos/data'
import { useDemo } from './context'
import { BTN, InquiryForm, Newsletter, Photo, PriceTag, Section } from './widgets'

function Banner({ photo, title, text }: { photo: string; title: string; text: string }) {
  return (
    <header className="relative h-[52vh] min-h-[320px] text-white">
      <Photo name={photo} alt={title} eager />
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/75 to-transparent p-5 md:p-12">
        <h1 className="text-3xl md:text-5xl [font-family:var(--display)]">{title}</h1>
        <p className="mt-2 max-w-xl text-white/85">{text}</p>
      </div>
    </header>
  )
}

function Cards({ items }: { items: { title: L; text: L }[] }) {
  const { t } = useDemo()
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {items.map((i) => (
        <li key={i.title.pt} className="rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)] p-5">
          <h3 className="text-lg [font-family:var(--display)]">{t(i.title)}</h3>
          <p className="mt-2 text-sm text-[var(--muted)]">{t(i.text)}</p>
        </li>
      ))}
    </ul>
  )
}

export function ConciergePage() {
  const { t, lang, href } = useDemo()
  return (
    <>
      <Banner photo="concierge" title={t(T.concierge)} text={lang === 'pt' ? 'Tudo resolvido antes de você chegar.' : 'Everything sorted before you arrive.'} />
      <Section title={lang === 'pt' ? 'O que cuidamos' : 'What we take care of'}>
        <Cards
          items={[
            { title: { pt: 'Chegada', en: 'Arrival' }, text: { pt: 'Traslado do aeroporto e casa abastecida.', en: 'Airport transfer and a stocked home.' } },
            { title: { pt: 'Mesa', en: 'Dining' }, text: { pt: 'Chef em casa e reservas em restaurantes.', en: 'Private chef and restaurant bookings.' } },
            { title: { pt: 'Passeios', en: 'Experiences' }, text: { pt: 'Barco, guias e roteiros sob medida.', en: 'Boat days, guides and tailored routes.' } },
          ]}
        />
        <Link href={href('contato')} className={`${BTN} mt-8`}>
          {t(T.contact)}
        </Link>
      </Section>
    </>
  )
}

export function CorporatePage() {
  const { t, lang } = useDemo()
  return (
    <>
      <Banner photo="corporativo" title={t(T.corporate)} text={lang === 'pt' ? 'Para equipes e executivos em temporadas longas.' : 'For teams and executives on longer stays.'} />
      <Section title={lang === 'pt' ? 'Como funciona' : 'How it works'}>
        <Cards
          items={[
            { title: { pt: 'Contrato mensal', en: 'Monthly contract' }, text: { pt: 'A partir de 30 noites, com nota para a empresa.', en: 'From 30 nights, invoiced to your company.' } },
            { title: { pt: 'Pronto para trabalhar', en: 'Work ready' }, text: { pt: 'Internet rápida e espaço de trabalho.', en: 'Fast internet and a dedicated workspace.' } },
            { title: { pt: 'Suporte local', en: 'Local support' }, text: { pt: 'Uma pessoa de contato durante toda a estadia.', en: 'One contact person for the whole stay.' } },
          ]}
        />
      </Section>
      <Section title={t(T.inquire)}>
        <div className="max-w-lg">
          <InquiryForm />
        </div>
      </Section>
    </>
  )
}

export function AboutPage() {
  const { site, t, lang } = useDemo()
  return (
    <>
      <Banner photo="sobre" title={t(T.about)} text={t(site.claim)} />
      <Section title={site.brand}>
        <p className="max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
          {lang === 'pt'
            ? `A ${site.brand} é uma marca fictícia, criada para mostrar como pode ser o site de uma administradora de residências de alto padrão: poucas casas, cuidadas de perto, com hóspedes aprovados um a um.`
            : `${site.brand} is a fictional brand, created to show what a high-end residence manager's website can look like: few homes, closely cared for, with guests approved one by one.`}
        </p>
      </Section>
    </>
  )
}

export function BlogPage({ slug }: { slug?: string }) {
  const { t, href, lang } = useDemo()
  const post = POSTS.find((p) => p.slug === slug)
  if (post) {
    return (
      <article className="mx-auto max-w-2xl px-5 py-14">
        <Link href={href('blog')} className="text-sm underline">
          ← {t(T.blog)}
        </Link>
        <h1 className="mt-4 text-3xl md:text-4xl [font-family:var(--display)]">{t(post.title)}</h1>
        <p className="mt-6 text-lg leading-relaxed">{t(post.body)}</p>
      </article>
    )
  }
  return (
    <Section title={t(T.blog)}>
      <ul className="grid gap-4 md:grid-cols-2">
        {POSTS.map((p) => (
          <li key={p.slug}>
            <Link href={href(`blog/${p.slug}`)} className="block h-full rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)] p-5">
              <h3 className="text-xl [font-family:var(--display)]">{t(p.title)}</h3>
              <p className="mt-2 text-[var(--muted)]">{t(p.excerpt)}</p>
            </Link>
          </li>
        ))}
      </ul>
      <h3 className="mb-3 mt-12 text-xl [font-family:var(--display)]">Newsletter</h3>
      <p className="mb-3 text-sm text-[var(--muted)]">{lang === 'pt' ? 'Novidades e datas abertas.' : 'News and open dates.'}</p>
      <div className="max-w-lg">
        <Newsletter />
      </div>
    </Section>
  )
}

export function ContactPage() {
  const { t } = useDemo()
  return (
    <Section title={t(T.contact)}>
      <div className="max-w-lg">
        <InquiryForm />
      </div>
    </Section>
  )
}

export function LegalPage({ kind }: { kind: 'privacidade' | 'termos' }) {
  const { site, t, lang } = useDemo()
  const privacy = kind === 'privacidade'
  const items: L[] = privacy
    ? [
        { pt: 'Quais dados são coletados na consulta e para quê.', en: 'Which data the inquiry collects and why.' },
        { pt: 'Base legal conforme LGPD e GDPR.', en: 'Legal basis under LGPD and GDPR.' },
        { pt: 'Cookies de medição só após o consentimento.', en: 'Measurement cookies only after consent.' },
        { pt: 'Como pedir acesso, correção ou exclusão dos dados.', en: 'How to request access, correction or deletion.' },
      ]
    : [
        { pt: 'O site não faz reservas nem recebe pagamentos.', en: 'The site does not take bookings or payments.' },
        { pt: 'Toda consulta passa por aprovação.', en: 'Every inquiry is subject to approval.' },
        { pt: 'A reserva segue as regras da plataforma escolhida.', en: 'Bookings follow the chosen platform rules.' },
      ]
  return (
    <Section title={t(privacy ? T.privacy : T.terms)}>
      <p className="max-w-2xl text-sm text-[var(--muted)]">
        {lang === 'pt'
          ? `Estrutura demonstrativa da ${site.brand}. No projeto real o texto é revisado pelo jurídico do cliente.`
          : `Demo outline for ${site.brand}. In a real project the client's legal team reviews the text.`}
      </p>
      <ol className="mt-6 max-w-2xl list-decimal space-y-3 pl-5">
        {items.map((i) => (
          <li key={i.pt}>{t(i)}</li>
        ))}
      </ol>
    </Section>
  )
}

/** Página do hóspede em endereço fixo (o do QR code impresso na casa). */
export function GuestPage({ slug }: { slug?: string }) {
  const { site, t, href, lang } = useDemo()
  const house = site.houses.find((h) => h.slug === slug)
  const pt = lang === 'pt'
  if (!house) {
    return (
      <Section title={t(T.guestArea)}>
        <ul className="space-y-3">
          {site.houses.map((h) => (
            <li key={h.slug}>
              <Link href={href(`hospede/${h.slug}`)} className="block rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)] p-5">
                {h.name}
                <span className="block text-sm text-[var(--muted)]">/hospede/{h.slug}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    )
  }
  const info = pt
    ? [
        ['Wi-Fi', `Rede ${house.name} · senha no quadro da entrada`],
        ['Check-in', 'A partir das 15h, com recepção presencial'],
        ['Check-out', 'Até as 11h. Deixe as chaves sobre a mesa'],
        ['Emergência', 'Concierge 24h pelo WhatsApp'],
      ]
    : [
        ['Wi-Fi', `${house.name} network · password on the entrance board`],
        ['Check-in', 'From 3 pm, welcomed in person'],
        ['Check-out', 'By 11 am. Leave the keys on the table'],
        ['Emergency', '24h concierge on WhatsApp'],
      ]
  return (
    <Section title={`${pt ? 'Bem-vindo à' : 'Welcome to'} ${house.name}`}>
      <dl className="max-w-lg divide-y divide-[var(--line)] border-y border-[var(--line)]">
        {info.map(([term, text]) => (
          <div key={term} className="py-4">
            <dt className="text-sm uppercase tracking-widest text-[var(--muted)]">{term}</dt>
            <dd className="mt-1 text-lg">{text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

/** Amostra do painel (CMS): editar e ver o resultado na hora. */
export function PanelPage() {
  const { site, lang, currency } = useDemo()
  const first = site.houses[0]
  const [name, setName] = useState(first.name)
  const [value, setValue] = useState(String(currency === 'BRL' ? first.priceBRL : first.priceEUR))
  const pt = lang === 'pt'
  const field = 'mt-1 w-full rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)] px-4 py-3'
  return (
    <Section title={pt ? 'Painel de edição (amostra)' : 'Content panel (sample)'}>
      <p className="mb-6 text-sm text-[var(--muted)]">
        {pt ? 'Sem programador: altere os campos e veja o cartão mudar. Nada é salvo.' : 'No developer needed: edit the fields and watch the card change. Nothing is saved.'}
      </p>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <label className="block text-sm">
            {pt ? 'Nome da casa' : 'House name'}
            <input value={name} onChange={(e) => setName(e.target.value)} className={field} />
          </label>
          <label className="block text-sm">
            {pt ? 'Diária' : 'Nightly rate'} ({currency})
            <input value={value} inputMode="numeric" onChange={(e) => setValue(e.target.value.replace(/\D/g, ''))} className={field} />
          </label>
        </div>
        <div className="overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)]">
          <div className="h-44">
            <Photo name={`hero-${first.city}`} alt={name} />
          </div>
          <div className="p-4">
            <p className="text-xl [font-family:var(--display)]">{name || '—'}</p>
            <PriceTag house={{ ...first, priceBRL: Number(value), priceEUR: Number(value) }} />
          </div>
        </div>
      </div>
    </Section>
  )
}
