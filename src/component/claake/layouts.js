import data from '@/data/steps.json'
import { CACHED, PRICE_RATIO } from '@/data/claake'

const { days, context } = data
const STEPS = context.length
const PEAK = Math.max(...context)
const BUSIEST = Math.max(...days.map(([, count]) => count))
const KEPT = Math.round(STEPS / PRICE_RATIO)

export const DOTS = 4900 // un point pour 20 ko de journaux
export const cachedShare = i => 1 - data.fresh[i] / Math.max(context[i], 1)

// Jour de chaque étape, et sa place dans ce jour.
const dayOf = days.flatMap(([, count], day) => Array.from({ length: count }, (_, rank) => [day, rank]))
export const dateOf = i => days[dayOf[i][0]][0]

// Plus grand espacement qui fait tenir `count` points dans la zone.
// Il tombe sur des pixels entiers : sinon la grille moire.
function grid({ width, height }, count) {
  const pixel = 1 / Math.min(window.devicePixelRatio, 2)
  let gap = Math.ceil(Math.sqrt((width * height) / count) / pixel) * pixel
  while (gap > pixel && Math.ceil(count / Math.floor(width / gap)) * gap > height) gap -= pixel
  return { gap, across: Math.floor(width / gap) }
}

// Les dispositions du nuage, une par étape du récit, à partir des zones mesurées dans la page.
export function buildLayouts({ field, chart, block, bullets }) {
  // Grille des données : elle remplit sa zone, large sur ordinateur, haute sur téléphone.
  const { across: wide, gap: cell } = grid(field, DOTS)
  const dot = cell * 0.44
  const spot = i => [field.x + ((i % wide) + 0.5) * cell, field.y + (Math.floor(i / wide) + 0.5) * cell]
  const byColumn = i => ((i % wide) / wide) * 700 + ((i * 7919) % 97) * 2
  // Les deux points qui sortent de Python, pris en bas de la grille.
  const lastRow = (Math.floor(DOTS / wide) - 1) * wide
  const sent = [lastRow + 1, lastRow + 3]

  const bottom = chart.y + chart.height
  const hidden = i => [...spot(i), 0, 0, 1]
  const mark = Math.min(Math.max(chart.width / 330, 2), 3.8)

  const slot = chart.width / days.length
  const bars = grid({ width: slot * 0.72, height: chart.height }, BUSIEST)
  const [busiest] = days.reduce(([best, most], [, count], day) => (count > most ? [day, count] : [best, most]), [0, 0])

  const { gap: size } = grid(block, STEPS)
  const rows = Math.floor(block.height / size)
  const inBlock = i => [block.x + (Math.floor(i / rows) + 0.5) * size, block.y + ((i % rows) + 0.5) * size]

  const steps = [
    // Les données se chargent dans Python.
    { place: i => [...spot(i), dot, 0.8, 0], delay: byColumn, duration: 700 },
    // Un calcul les traverse, un seul point part vers le modèle.
    {
      place: i => (i === sent[0] ? [...bullets[0], 9, 1, 1] : [...spot(i), dot, 0.32, 0]),
      delay: i => (i === sent[0] ? 950 : byColumn(i)),
      duration: 620,
      sweep: [field.x, field.width, 1000],
      still: i => i === sent[0],
    },
    // Les données sont toujours là : le calcul suivant repart d'elles.
    {
      place: i => (sent.includes(i) ? [...bullets[sent.indexOf(i)], 9, 1, 1] : [...spot(i), dot, 0.5, 0]),
      delay: i => (i === sent[1] ? 700 : 0),
      duration: 620,
      sweep: [field.x, field.width, 760],
      still: i => sent.includes(i),
    },
    // Chaque étape d'Opus, dans l'ordre : plus le point est haut, plus il a lu de tokens.
    {
      place: i =>
        i < STEPS
          ? [chart.x + (i / (STEPS - 1)) * chart.width, bottom - (context[i] / PEAK) * chart.height, mark, 1, cachedShare(i) > 0.9 ? 1 : 0]
          : hidden(i),
      delay: i => (i < STEPS ? (i / STEPS) * 1500 : 0),
      duration: 800,
    },
    // Les mêmes, rangées par jour.
    {
      place: i => {
        if (i >= STEPS) return hidden(i)
        const [day, rank] = dayOf[i]
        const left = chart.x + slot * day + Math.round((slot - bars.across * bars.gap) / 2)
        return [
          left + ((rank % bars.across) + 0.5) * bars.gap,
          bottom - (Math.floor(rank / bars.across) + 0.5) * bars.gap,
          bars.gap * 0.68,
          day === busiest ? 1 : 0.5,
          day === busiest ? 1 : 0,
        ]
      },
      delay: i => (i < STEPS ? dayOf[i][0] * 60 + dayOf[i][1] * 0.5 : 0),
      duration: 800,
    },
    // La part des tokens lus dans le cache.
    {
      place: i => (i < STEPS ? [...inBlock(i), size * 0.62, 1, i < STEPS * CACHED ? 1 : 0] : hidden(i)),
      delay: i => (i < STEPS ? Math.floor(i / rows) * 9 : 0),
      duration: 800,
    },
    // Ce qu'il reste à payer.
    {
      place: i => (i < STEPS ? [...inBlock(i), size * 0.62, i < KEPT ? 1 : 0.16, i < KEPT ? 1 : 0] : hidden(i)),
      delay: i => (i < STEPS ? (STEPS - i) * 0.3 : 0),
      duration: 500,
    },
  ]

  const across = Math.ceil(STEPS / rows)
  return {
    before: { place: i => { const [x, y] = spot(i); return [x + 90, y, dot, 0, 0] }, duration: 1 },
    steps,
    labels: {
      days: days.map(([date, count], day) => ({
        date,
        count: day === busiest ? count : null,
        x: chart.x + slot * (day + 0.5),
        top: bottom - Math.ceil(count / bars.across) * bars.gap,
      })),
      peak: { x: chart.x + (context.indexOf(PEAK) / (STEPS - 1)) * chart.width, y: chart.y },
      bottom,
      right: chart.x + chart.width,
      block: { x: block.x, bottom: block.y + rows * size, width: across * size, kept: Math.ceil(KEPT / rows) * size },
    },
  }
}
