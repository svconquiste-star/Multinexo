import Link from 'next/link'
import WhatsAppLink from '@/components/WhatsAppLink'
import { SITE_IDS, SITES, type SiteId } from '@/lib/demos/data'

const CARDS: Record<SiteId, { style: string; text: string; cover: string }> = {
  aurea: {
    style: 'Luxo discreto, claro',
    text: 'Fonte Jost, tons de areia, fotos em tela cheia e leitura em rolagem contínua.',
    cover: '/demos/fotos/hero-rio.webp',
  },
  meridiano: {
    style: 'Escuro, com jeito de aplicativo',
    text: 'Escolha entre Rio e Atenas na capa, abas na página da casa e navegação no rodapé do celular.',
    cover: '/demos/fotos/hero-atenas.webp',
  },
}

/** Vitrine dos sites demonstrativos, dentro da página /cases. */
export default function SiteDemos() {
  return (
    <section id="sites" className="scroll-mt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="section-title">Criação de sites</h2>
        <p className="section-subtitle">
          Navegue como se fosse o seu cliente e veja como o seu site pode ficar. São demonstrações com marcas
          fictícias: formulários, WhatsApp e reservas são simulados.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SITE_IDS.map((id) => (
            <article key={id} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md">
              <div className="relative h-48 md:h-56">
                <img
                  src={CARDS[id].cover}
                  alt={`Capa do site demonstrativo ${SITES[id].brand}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-3 py-1 text-sm font-semibold text-white">
                  {CARDS[id].style}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm font-semibold uppercase tracking-widest text-purple-600">Site demonstrativo</p>
                <h3 className="mt-2 text-xl font-bold text-gray-900">{SITES[id].brand}: residências de alto padrão</h3>
                <p className="mt-3 text-gray-600 leading-relaxed">{CARDS[id].text}</p>
                <p className="mt-3 text-sm text-gray-500">
                  Português e inglês, preços em R$ e €, página de cada casa e calendário via iCal.
                </p>
                <div className="mt-auto flex flex-col gap-3 pt-5 sm:flex-row">
                  <Link href={`/demos/${id}`} className="btn-primary text-center">
                    Ver o site
                  </Link>
                  <WhatsAppLink
                    href={`https://wa.me/5531993121211?text=${encodeURIComponent(
                      `Olá, Daniel! Vi o site demonstrativo "${SITES[id].brand}" e quero um site assim para o meu negócio.`
                    )}`}
                    location={`cases-site-${id}`}
                    className="btn-secondary text-center"
                  >
                    Quero um site assim
                  </WhatsAppLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
