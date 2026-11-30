import type { ReactNode } from 'react'
import { Fraunces, Jost, Manrope } from 'next/font/google'
import { notFound } from 'next/navigation'
import { DemoFrame } from '@/components/demos/DemoSite'
import { SITE_IDS, type SiteId } from '@/lib/demos/data'
import { readMedia } from '@/lib/demos/media'

const jost = Jost({ subsets: ['latin'], variable: '--font-jost', display: 'swap' })
// Fontes só do Meridiano: sem preload, para não pesar no Aurea.
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', display: 'swap', preload: false })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap', preload: false })

export default function DemoLayout({ children, params }: { children: ReactNode; params: { site: string } }) {
  if (!SITE_IDS.includes(params.site as SiteId)) notFound()
  return (
    <div className={`${jost.variable} ${fraunces.variable} ${manrope.variable}`}>
      <DemoFrame siteId={params.site as SiteId} media={readMedia()}>
        {children}
      </DemoFrame>
    </div>
  )
}
