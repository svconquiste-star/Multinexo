import { SITE_IDS, SITES } from '@/lib/demos/data'
import { sampleIcs } from '@/lib/demos/ical'

export const dynamic = 'force-dynamic'

export function GET(_req: Request, { params }: { params: { house: string } }) {
  const known = SITE_IDS.some((id) => SITES[id].houses.some((h) => h.slug === params.house))
  if (!known) return new Response('Not found', { status: 404 })
  return new Response(sampleIcs(params.house), { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } })
}
