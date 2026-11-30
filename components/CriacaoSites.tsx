import Link from 'next/link'
import WhatsAppLink from '@/components/WhatsAppLink'

const WHATS = `https://wa.me/5531993121211?text=${encodeURIComponent('Olá, Daniel! Quero um site para o meu negócio.')}`

const itens = [
  'Pensado primeiro para o celular',
  'Página para cada produto, serviço ou imóvel',
  'Formulário e WhatsApp para receber contatos',
  'Mais de um idioma e moeda, quando o negócio precisa',
]

const demos = [
  { id: 'aurea', nome: 'Aurea Residences', estilo: 'Luxo discreto, claro', capa: '/demos/fotos/hero-rio.webp' },
  { id: 'meridiano', nome: 'Meridiano', estilo: 'Escuro, com jeito de aplicativo', capa: '/demos/fotos/hero-atenas.webp' },
]

/** Serviço de criação de sites na home, com as demonstrações como prova visual. */
export default function CriacaoSites() {
  return (
    <section id="sites" className="scroll-mt-24 bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="section-title">Criação de sites para o seu negócio</h2>
        <p className="section-subtitle">
          Veja funcionando antes de pedir: navegue nas demonstrações como se fosse o seu cliente.
        </p>

        <ul className="mx-auto mb-10 grid max-w-3xl gap-3 sm:grid-cols-2">
          {itens.map((item) => (
            <li key={item} className="flex items-start gap-2 text-gray-700">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-purple-600" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {demos.map((d) => (
            <Link
              key={d.id}
              href={`/demos/${d.id}`}
              className="group overflow-hidden rounded-2xl bg-white shadow-lg transition hover:shadow-2xl"
            >
              <img
                src={d.capa}
                alt={`Capa do site demonstrativo ${d.nome}`}
                loading="lazy"
                decoding="async"
                className="aspect-[3/2] w-full object-cover"
              />
              <div className="p-5">
                <p className="text-lg font-bold text-gray-900">{d.nome}</p>
                <p className="text-sm text-gray-600">{d.estilo} · demonstração com marca fictícia</p>
                <p className="mt-2 font-semibold text-purple-600">Ver o site</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <WhatsAppLink href={WHATS} location="home-sites" className="btn-primary text-center">
            Quero um site assim
          </WhatsAppLink>
          <Link href="/cases#sites" className="btn-secondary text-center">
            Ver os cases de sites
          </Link>
        </div>
      </div>
    </section>
  )
}
