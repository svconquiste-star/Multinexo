// Lê (no servidor) o que existe em public/demos/fotos. Sem o arquivo, o site
// mostra um bloco de cor no lugar. Nomes esperados: ver LEIA-ME.txt na pasta.
import fs from 'node:fs'
import path from 'node:path'

export type Media = Record<string, string>

export function readMedia(): Media {
  const dir = path.join(process.cwd(), 'public', 'demos', 'fotos')
  const media: Media = {}
  try {
    for (const file of fs.readdirSync(dir)) {
      const m = file.match(/^(.+)\.(jpe?g|png|webp|mp4)$/i)
      if (m) media[m[2].toLowerCase() === 'mp4' ? `video-${m[1].replace(/^video-/, '')}` : m[1].toLowerCase()] = `/demos/fotos/${file}`
    }
  } catch {}
  return media
}
