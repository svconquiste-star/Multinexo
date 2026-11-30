// Calendário de disponibilidade no formato iCal (o mesmo que Airbnb, Spotahome e
// Flatio exportam). No demo as reservas são fictícias, relativas ao dia de hoje.

const pad = (n: number) => String(n).padStart(2, '0')

export const dayKey = (d: Date) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`

export function sampleIcs(house: string): string {
  const seed = Array.from(house).reduce((sum, c) => sum + c.charCodeAt(0), 0)
  const now = new Date()
  const events: string[] = []
  let offset = 3 + (seed % 5)
  for (let i = 0; i < 9; i++) {
    const nights = 3 + ((seed + i * 7) % 6)
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset)
    const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + nights)
    events.push(
      [
        'BEGIN:VEVENT',
        `UID:${house}-${i}@demo`,
        `DTSTART;VALUE=DATE:${dayKey(start)}`,
        `DTEND;VALUE=DATE:${dayKey(end)}`,
        'SUMMARY:Reservado',
        'END:VEVENT',
      ].join('\r\n')
    )
    offset += nights + 4 + ((seed + i * 3) % 9)
  }
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//demo//pt', ...events, 'END:VCALENDAR'].join('\r\n')
}

/** Dias ocupados (YYYYMMDD). Em eventos de dia inteiro o DTEND fica livre. */
export function busyDays(ics: string): Set<string> {
  const busy = new Set<string>()
  const parse = (s: string) => new Date(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8))
  for (const block of ics.split('BEGIN:VEVENT').slice(1)) {
    const start = block.match(/DTSTART[^:]*:(\d{8})/)?.[1]
    const end = block.match(/DTEND[^:]*:(\d{8})/)?.[1]
    if (!start || !end) continue
    const last = parse(end)
    for (const d = parse(start); d < last; d.setDate(d.getDate() + 1)) busy.add(dayKey(d))
  }
  return busy
}
