// Conteúdo dos sites demonstrativos (/demos/<site>). Marcas, casas, preços e
// textos são fictícios: servem só para o visitante ver como o site dele ficaria.

export type Lang = 'pt' | 'en'
export type Currency = 'BRL' | 'EUR'
export type SiteId = 'aurea' | 'meridiano'
export type City = 'rio' | 'atenas'
export type L = Record<Lang, string>

export interface House {
  slug: string
  city: City
  name: string
  place: L
  tagline: L
  intro: L
  guests: number
  bedrooms: number
  baths: number
  area: number
  priceBRL: number
  priceEUR: number
  platforms: string[]
  /** Centro aproximado do bairro (não é um endereço real). */
  lat: number
  lon: number
}

export interface Site {
  id: SiteId
  brand: string
  claim: L
  heroTitle: L
  heroText: L
  houses: House[]
}

const base = {
  rio: {
    city: 'rio' as City,
    guests: 8,
    bedrooms: 4,
    baths: 4,
    area: 320,
    priceBRL: 3200,
    priceEUR: 520,
    platforms: ['Airbnb'],
    lat: -22.9211,
    lon: -43.1884,
    place: { pt: 'Santa Teresa, Rio de Janeiro', en: 'Santa Teresa, Rio de Janeiro' },
  },
  atenas: {
    city: 'atenas' as City,
    guests: 6,
    bedrooms: 3,
    baths: 3,
    area: 210,
    priceBRL: 2400,
    priceEUR: 390,
    platforms: ['Spotahome', 'Flatio'],
    lat: 37.9699,
    lon: 23.7286,
    place: { pt: 'Plaka, Atenas', en: 'Plaka, Athens' },
  },
}

export const SITES: Record<SiteId, Site> = {
  aurea: {
    id: 'aurea',
    brand: 'Aurea Residences',
    claim: { pt: 'Casas com alma, no Rio e em Atenas', en: 'Homes with soul, in Rio and Athens' },
    heroTitle: { pt: 'Morar bem, mesmo longe de casa', en: 'Feel at home, far from home' },
    heroText: {
      pt: 'Duas residências administradas de perto, para temporadas sem pressa.',
      en: 'Two closely managed residences, made for unhurried stays.',
    },
    houses: [
      {
        ...base.rio,
        slug: 'maresia',
        name: 'Casa Maresia',
        tagline: { pt: 'Entre a mata e a baía', en: 'Between the forest and the bay' },
        intro: {
          pt: 'Casarão restaurado com varandas voltadas para a baía, jardim tropical e piscina.',
          en: 'A restored townhouse with verandas facing the bay, a tropical garden and a pool.',
        },
      },
      {
        ...base.atenas,
        slug: 'thalassa',
        name: 'Casa Thalassa',
        tagline: { pt: 'Sob o olhar da Acrópole', en: 'Under the gaze of the Acropolis' },
        intro: {
          pt: 'Apartamento claro com terraço, pedra natural e a cidade antiga a poucos passos.',
          en: 'A bright apartment with a terrace, natural stone and the old town a few steps away.',
        },
      },
    ],
  },
  meridiano: {
    id: 'meridiano',
    brand: 'Meridiano',
    claim: { pt: 'Dois hemisférios, uma só hospitalidade', en: 'Two hemispheres, one hospitality' },
    heroTitle: { pt: 'Escolha o seu meridiano', en: 'Choose your meridian' },
    heroText: {
      pt: 'Rio ou Atenas: residências de alto padrão com concierge e curadoria de hóspedes.',
      en: 'Rio or Athens: high-end residences with concierge and guest curation.',
    },
    houses: [
      {
        ...base.rio,
        slug: 'jequitiba',
        name: 'Casa Jequitibá',
        tagline: { pt: 'O Rio visto de cima', en: 'Rio seen from above' },
        intro: {
          pt: 'Arquitetura modernista, madeira brasileira e uma piscina suspensa sobre a cidade.',
          en: 'Modernist architecture, Brazilian wood and a pool suspended above the city.',
        },
      },
      {
        ...base.atenas,
        slug: 'elaia',
        name: 'Casa Elaia',
        tagline: { pt: 'Luz grega, noites longas', en: 'Greek light, long evenings' },
        intro: {
          pt: 'Cobertura com oliveiras no terraço, mármore e vista para os telhados de Plaka.',
          en: 'A penthouse with olive trees on the terrace, marble and views over Plaka rooftops.',
        },
      },
    ],
  },
}

export const SITE_IDS = Object.keys(SITES) as SiteId[]

export function price(h: House, currency: Currency, lang: Lang): string {
  const value = currency === 'BRL' ? h.priceBRL : h.priceEUR
  return new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : 'en-GB', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(value)
}

export const T = {
  residences: { pt: 'Residências', en: 'Residences' },
  concierge: { pt: 'Concierge', en: 'Concierge' },
  corporate: { pt: 'Estadias corporativas', en: 'Corporate stays' },
  blog: { pt: 'Blog', en: 'Journal' },
  about: { pt: 'Sobre', en: 'About' },
  contact: { pt: 'Contato', en: 'Contact' },
  privacy: { pt: 'Privacidade (LGPD/GDPR)', en: 'Privacy (LGPD/GDPR)' },
  terms: { pt: 'Termos de uso', en: 'Terms of use' },
  guestArea: { pt: 'Área do hóspede', en: 'Guest area' },
  panel: { pt: 'Painel de edição', en: 'Content panel' },
  menu: { pt: 'Menu', en: 'Menu' },
  close: { pt: 'Fechar', en: 'Close' },
  home: { pt: 'Início', en: 'Home' },
  perNight: { pt: 'por noite', en: 'per night' },
  from: { pt: 'a partir de', en: 'from' },
  see: { pt: 'Conhecer a casa', en: 'Discover the house' },
  inquire: { pt: 'Consultar disponibilidade', en: 'Check availability' },
  guests: { pt: 'hóspedes', en: 'guests' },
  bedrooms: { pt: 'quartos', en: 'bedrooms' },
  baths: { pt: 'banheiros', en: 'bathrooms' },
  gallery: { pt: 'Galeria', en: 'Gallery' },
  video: { pt: 'Vídeo', en: 'Video' },
  plan: { pt: 'Planta', en: 'Floor plan' },
  rules: { pt: 'Regras da casa', en: 'House rules' },
  map: { pt: 'Localização', en: 'Location' },
  calendar: { pt: 'Disponibilidade', en: 'Availability' },
  faq: { pt: 'Perguntas frequentes', en: 'FAQ' },
} satisfies Record<string, L>

export const RULES: L[] = [
  { pt: 'Check-in a partir das 15h e check-out até as 11h', en: 'Check-in from 3 pm, check-out by 11 am' },
  { pt: 'Não são permitidas festas ou eventos', en: 'No parties or events' },
  { pt: 'Não fumar em áreas internas', en: 'No smoking indoors' },
  { pt: 'Animais somente com aprovação prévia', en: 'Pets only with prior approval' },
  { pt: 'Silêncio entre 22h e 8h', en: 'Quiet hours from 10 pm to 8 am' },
]

export const FAQS: { q: L; a: L }[] = [
  {
    q: { pt: 'Posso reservar direto pelo site?', en: 'Can I book directly on this site?' },
    a: {
      pt: 'Não. Você envia uma consulta e, depois da aprovação, recebe o link da plataforma para reservar.',
      en: 'No. You send an inquiry and, once approved, receive the platform link to book.',
    },
  },
  {
    q: { pt: 'Qual é a estadia mínima?', en: 'What is the minimum stay?' },
    a: { pt: 'Quatro noites, ou 30 noites para contratos mensais.', en: 'Four nights, or 30 nights for monthly stays.' },
  },
  {
    q: { pt: 'Há limpeza durante a estadia?', en: 'Is housekeeping included?' },
    a: {
      pt: 'Sim, duas vezes por semana. Limpeza diária pode ser pedida ao concierge.',
      en: 'Yes, twice a week. Daily cleaning can be requested from the concierge.',
    },
  },
  {
    q: { pt: 'Vocês organizam traslado?', en: 'Do you arrange transfers?' },
    a: { pt: 'Sim, o concierge cuida de aeroporto, passeios e restaurantes.', en: 'Yes, our concierge handles airport, tours and dining.' },
  },
]

export const POSTS = [
  {
    slug: 'tres-dias-no-rio',
    title: { pt: 'Três dias sem pressa no Rio', en: 'Three unhurried days in Rio' },
    excerpt: { pt: 'Um roteiro entre ateliês, mar e mesa boa.', en: 'A route of studios, sea and good food.' },
    body: {
      pt: 'Comece o primeiro dia nos ateliês de Santa Teresa. No segundo, vá cedo à praia e deixe o almoço sem hora para acabar. No terceiro, suba a um mirante no fim da tarde.',
      en: 'Start day one at the Santa Teresa studios. On day two, head to the beach early and let lunch run long. On day three, climb to a viewpoint in the late afternoon.',
    },
  },
  {
    slug: 'atenas-fora-de-temporada',
    title: { pt: 'Atenas fora de temporada', en: 'Athens off season' },
    excerpt: { pt: 'Menos filas, luz mais suave e cafés cheios de gregos.', en: 'Shorter queues, softer light and cafés full of locals.' },
    body: {
      pt: 'Entre novembro e março a cidade volta ao ritmo dos moradores. Visite a Acrópole logo na abertura e passe a tarde nos cafés de Plaka.',
      en: 'From November to March the city returns to local rhythm. Visit the Acropolis at opening time and spend the afternoon in Plaka cafés.',
    },
  },
]
