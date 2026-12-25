import { ArrowUp } from 'lucide-react'
import { useLanguage } from '@/context/useLanguage'
import { claake } from '@/data/claake'
import { useSeen } from './useSeen'

// Les mêmes chiffres dans les trois documents.
const COSTS = [1240, 850, 410]
const TOTAL = COSTS.reduce((sum, cost) => sum + cost, 0)

const papers = {
  fr: {
    items: ['Local', 'Pièces', 'Transport'],
    total: 'Total',
    files: ['Bilan du trimestre.docx', 'Dépenses.xlsx', 'Présentation.pptx'],
    title: 'Bilan du trimestre',
    club: 'Association vélo',
    intro: 'Douze ateliers ont eu lieu, contre neuf au trimestre précédent. Les dépenses restent sous le budget prévu.',
    sheet: ['Poste', 'Montant', 'Part'],
    formula: '=SOMME(B2:B4)',
    slide: 'Près de la moitié du budget va au local.',
    page: 'Diapositive 2 sur 5',
  },
  en: {
    items: ['Premises', 'Parts', 'Transport'],
    total: 'Total',
    files: ['Quarterly report.docx', 'Expenses.xlsx', 'Presentation.pptx'],
    title: 'Quarterly report',
    club: 'Bike club',
    intro: 'Twelve workshops took place, up from nine in the previous quarter. Expenses remain under the planned budget.',
    sheet: ['Item', 'Amount', 'Share'],
    formula: '=SUM(B2:B4)',
    slide: 'Nearly half of the budget goes to the premises.',
    page: 'Slide 2 of 5',
  },
}

function Paper({ index, name, children }) {
  return (
    <li className="group">
      <div className="paper transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2" style={{ '--i': index }} aria-hidden="true">
        <div className="paper-page md:h-80 overflow-hidden rounded-xl bg-white p-6 text-black">{children}</div>
      </div>
      <p className="paper-name mt-4 text-sm text-gray-300" style={{ '--i': index }}>{name}</p>
    </li>
  )
}

// Une demande, trois documents qui sortent comme d'une imprimante.
export default function TaffScene() {
  const { language } = useLanguage()
  const { ref, seen } = useSeen()
  const text = papers[language]
  const { ask, caption } = claake[language].taff
  const euros = value => value.toLocaleString(language === 'fr' ? 'fr-FR' : 'en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
  const share = value => (value / TOTAL).toLocaleString(language === 'fr' ? 'fr-FR' : 'en-IE', { style: 'percent' })

  return (
    <figure ref={ref} className={`taff ${seen ? 'taff-on' : ''}`}>
      <p className="mx-auto flex max-w-2xl items-center justify-between gap-4 rounded-2xl border border-white/20 bg-[#141416] py-3 pl-5 pr-3 md:text-lg">
        <span className={`typed ${seen ? 'typed-on' : ''}`} style={{ '--n': ask.length }}>{ask}</span>
        <span className="taff-send grid size-10 shrink-0 place-items-center rounded-full"><ArrowUp size={18} aria-hidden="true" /></span>
      </p>

      <ul className="mt-10 grid gap-8 md:mt-14 md:grid-cols-[4fr_5fr_6fr] md:gap-6">
        <Paper index={0} name={text.files[0]}>
          <p className="text-xl font-semibold tracking-tight">{text.title}</p>
          <p className="text-sm text-neutral-600">{text.club}</p>
          <p className="mt-4 text-sm leading-relaxed">{text.intro}</p>
          <table className="mt-4 w-full text-sm">
            <tbody>
              {text.items.map((item, i) => (
                <tr key={item} className="border-t border-black/15"><td className="py-1.5">{item}</td><td className="text-right tabular-nums">{euros(COSTS[i])}</td></tr>
              ))}
              <tr className="border-t border-black font-semibold"><td className="py-1.5">{text.total}</td><td className="text-right tabular-nums">{euros(TOTAL)}</td></tr>
            </tbody>
          </table>
        </Paper>

        <Paper index={1} name={text.files[1]}>
          <p className="-mx-6 -mt-6 border-b border-black/15 bg-neutral-100 px-4 py-2.5 font-mono text-xs"><span className="mr-3 text-neutral-600">B5</span>{text.formula}</p>
          <table className="-mx-6 w-[calc(100%+3rem)] table-fixed text-sm tabular-nums">
            <thead className="bg-neutral-100 text-xs text-neutral-600">
              <tr><th className="w-9" />{['A', 'B', 'C'].map(letter => <th key={letter} className="border-l border-black/10 py-1 font-normal">{letter}</th>)}</tr>
            </thead>
            <tbody>
              {[text.sheet, ...text.items.map((item, i) => [item, euros(COSTS[i]), share(COSTS[i])]), [text.total, euros(TOTAL), share(TOTAL)], ['\u00a0', '', '']].map((cells, row) => (
                <tr key={cells[0]} className="border-t border-black/10">
                  <td className="bg-neutral-100 text-center text-xs text-neutral-600">{row + 1}</td>
                  {cells.map((cell, column) => (
                    <td key={column} className={`border-l border-black/10 px-3 py-2 md:py-2.5 ${column ? 'text-right' : ''} ${row === 0 || row === 4 ? 'font-semibold' : ''} ${row === 4 && column === 1 ? 'outline-2 -outline-offset-2 outline-[#910aff]' : ''}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Paper>

        <Paper index={2} name={text.files[2]}>
          <div className="flex h-56 md:h-full flex-col">
            <p className="max-w-sm text-xl md:text-2xl font-semibold leading-tight tracking-tight text-balance">{text.slide}</p>
            <div className="mt-5 flex min-h-0 flex-1 items-end gap-5 border-b border-black/25">
              {COSTS.map((cost, i) => (
                <div key={cost} className="relative flex-1" style={{ height: `${(cost / COSTS[0]) * 82}%` }}>
                  <span className={`paper-bar absolute inset-0 origin-bottom ${i ? 'bg-neutral-300' : 'bg-[#910aff]'}`} style={{ '--i': i }} />
                  <span className="absolute inset-x-0 -top-6 text-center text-sm tabular-nums">{euros(cost)}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 flex gap-5 text-center text-xs text-neutral-600">{text.items.map(item => <span key={item} className="flex-1">{item}</span>)}</p>
            <p className="mt-2 text-xs text-neutral-600">{text.page}</p>
          </div>
        </Paper>
      </ul>
      <figcaption className="mt-6 text-sm text-gray-400">{caption}</figcaption>
    </figure>
  )
}
