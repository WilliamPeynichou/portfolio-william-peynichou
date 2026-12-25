import { useLanguage } from '@/context/useLanguage'
import { claake } from '@/data/claake'
import versions from '@/data/versions.json'
import { useSeen } from './useSeen'

const DAY = 86400000
const START = Date.parse(versions[0][1])
const weekOf = date => Math.floor((Date.parse(date) - START) / (7 * DAY))
const weeks = Array.from({ length: weekOf(versions.at(-1)[1]) + 1 }, () => [])
versions.forEach(([tag, date]) => weeks[weekOf(date)].push({ tag, date }))
const dates = Object.fromEntries(versions)

// Une colonne par semaine, un carré par version publiée.
export default function Versions() {
  const { language } = useLanguage()
  const { ref, seen } = useSeen(0.5)
  const { list } = claake[language].versions
  const format = (date, options) => new Date(`${date}T12:00`).toLocaleDateString(language === 'fr' ? 'fr-FR' : 'en-US', options)
  const month = week => format(new Date(START + week * 7 * DAY).toISOString().slice(0, 10), { month: 'short' })

  return (
    <>
      <div ref={ref} aria-hidden="true" className="mt-12 md:mt-20">
        <div className={`versions ${seen ? 'versions-on' : ''}`} style={{ gridTemplateColumns: `repeat(${weeks.length}, 1fr)`, '--weeks': weeks.length }}>
          {weeks.map((released, week) => (
            <div key={week} className="flex flex-col-reverse items-center gap-[3px] md:gap-1.5">
              {released.map(({ tag, date }) => (
                <span
                  key={tag}
                  title={`${tag} · ${format(date, { day: 'numeric', month: 'long' })}`}
                  className={`aspect-square w-[84%] md:w-[46%] rounded-[2px] md:rounded-[4px] ${date >= '2026-12' ? 'bg-[#910aff]' : 'bg-white/75'}`}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-3 grid border-t border-white/25 pt-2 text-xs text-gray-400" style={{ gridTemplateColumns: `repeat(${weeks.length}, 1fr)` }}>
          {weeks.map((_, week) => (
            <span key={week} className="w-0 whitespace-nowrap">{week === 0 || month(week) !== month(week - 1) ? month(week) : ''}</span>
          ))}
        </div>
      </div>

      <ol className="mt-14 md:mt-20 border-b border-white/15">
        {list.map(([tag, text]) => (
          <li key={tag} className="reveal grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-1 border-t border-white/15 py-5 md:grid-cols-12 md:gap-x-8">
            <span className="text-xl font-light tracking-tight tabular-nums md:col-span-2 md:text-2xl">{tag.slice(1)}</span>
            <time dateTime={dates[tag]} className="text-right text-sm text-gray-400 md:col-span-3 md:text-left">{format(dates[tag], { day: 'numeric', month: 'long' })}</time>
            <span className="col-span-2 text-gray-300 leading-relaxed md:col-span-7">{text}</span>
          </li>
        ))}
      </ol>
    </>
  )
}
