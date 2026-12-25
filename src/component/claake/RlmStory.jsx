import { useCallback, useEffect, useRef, useState } from 'react'
import { useLanguage } from '@/context/useLanguage'
import { claake } from '@/data/claake'
import data from '@/data/steps.json'
import { createDots } from './dots'
import { buildLayouts, cachedShare, dateOf, DOTS } from './layouts'

const PYTHON_STEPS = 3 // les trois premières étapes se passent dans Python
const CHART = { opus: 3, days: 4, cache: 5, price: 6 }
const STEP_HEIGHT = 85 // hauteur de défilement d'une étape, en vh

const isCalm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function zone(node, origin) {
  const box = node.getBoundingClientRect()
  return { x: box.x - origin.x, y: box.y - origin.y, width: box.width, height: box.height }
}

function Swatch({ violet, children }) {
  return (
    <span className="flex items-center gap-2">
      <span className={`size-2 rounded-full ${violet ? 'bg-[#9a28ff]' : 'bg-white'}`} />
      {children}
    </span>
  )
}

// Récit au défilement : un seul nuage de points passe des données brutes au prix payé.
export default function RlmStory() {
  const { language } = useLanguage()
  const text = claake[language].story
  const count = text.steps.length
  const [step, setStep] = useState(0)
  const [entered, setEntered] = useState(false)
  const [labels, setLabels] = useState(null)
  const [tip, setTip] = useState(null)
  const root = useRef(null)
  const screen = useRef(null)
  const canvas = useRef(null)
  const field = useRef(null)
  const chart = useRef(null)
  const block = useRef(null)
  const bullets = useRef([])
  const engine = useRef(null)
  const shown = useRef(null)

  const dateLabel = useCallback(
    (date, month = 'short') => new Date(`${date}T12:00`).toLocaleDateString(language === 'fr' ? 'fr-FR' : 'en-US', { day: 'numeric', month }),
    [language],
  )

  useEffect(() => {
    const dots = createDots(canvas.current, DOTS)
    if (!dots) return

    const measure = () => {
      const origin = screen.current.getBoundingClientRect()
      const layouts = buildLayouts({
        field: zone(field.current, origin),
        chart: zone(chart.current, origin),
        block: zone(block.current, origin),
        bullets: bullets.current.map(node => {
          const { x, y, width, height } = zone(node, origin)
          return [x + width / 2, y + height / 2]
        }),
      })
      dots.resize(origin.width, origin.height)
      dots.show(shown.current === null ? layouts.before : layouts.steps[shown.current], true)
      engine.current = { dots, layouts }
      setLabels(layouts.labels)
    }

    const observer = new ResizeObserver(measure)
    observer.observe(screen.current)
    return () => {
      observer.disconnect()
      dots.stop()
    }
  }, [])

  useEffect(() => {
    const update = () => {
      const { top, height } = root.current.getBoundingClientRect()
      const progress = -top / (height - window.innerHeight)
      if (top < window.innerHeight * 0.5) setEntered(true)
      setStep(Math.min(Math.max(Math.floor(progress * count), 0), count - 1))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [count])

  useEffect(() => {
    if (!entered || !engine.current) return
    shown.current = step
    engine.current.dots.show(engine.current.layouts.steps[step], isCalm())
  }, [step, entered, labels === null]) // eslint-disable-line react-hooks/exhaustive-deps -- rejouer seulement quand l'étape change

  const goTo = index => {
    const { top, height } = root.current.getBoundingClientRect()
    window.scrollTo({
      top: window.scrollY + top + ((index + 0.5) / count) * (height - window.innerHeight),
      behavior: isCalm() ? 'auto' : 'smooth',
    })
  }

  const inspect = event => {
    if (step !== CHART.opus || event.pointerType !== 'mouse') return
    const origin = screen.current.getBoundingClientRect()
    setTip(engine.current.dots.nearest(event.clientX - origin.x, event.clientY - origin.y, data.context.length, 28))
  }

  const inPython = step < PYTHON_STEPS
  const fade = on => `transition-opacity duration-500 ${on ? 'opacity-100 delay-300' : 'opacity-0'}`

  return (
    <section ref={root} id="rlm" className="relative" style={{ height: `${count * STEP_HEIGHT + 100}vh` }}>
      <span id="tokens" className="absolute" style={{ top: `${CHART.opus * STEP_HEIGHT + 6}vh` }} />
      <div ref={screen} onPointerMove={inspect} onPointerLeave={() => setTip(null)} className="sticky top-0 h-svh overflow-hidden">
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full" />

        <div className="relative mx-auto h-full max-w-7xl">
          <ol className="pointer-events-none absolute inset-x-4 top-24 short:top-20 wide:left-12 wide:right-auto wide:top-[15vh] wide:w-[46%] flat:top-18 flat:w-[40%]">
            {text.steps.map(({ kicker, big, title, text: body }, i) => {
              const Heading = kicker ? 'h2' : 'h3'
              const place = i === step ? 'opacity-100 duration-700 delay-150' : `opacity-0 duration-300 ${i < step ? '-translate-y-5' : 'translate-y-8'}`
              return (
                <li key={title} className={`story-text absolute inset-x-0 top-0 transition-[opacity,translate] ${place}`}>
                  {kicker && <p className="mb-4 short:mb-2 font-mono text-xs uppercase tracking-widest text-gray-400">{kicker}</p>}
                  <Heading className="font-light tracking-tight text-balance">
                    {big && <span className="block text-[clamp(5.5rem,min(17vw,27vh),15rem)] short:text-[5rem] leading-[0.86] tracking-[-0.06em] tabular-nums">{big} </span>}
                    <span className={`block leading-[1.04] ${big ? 'mt-3 short:mt-1 text-2xl wide:text-4xl short:text-xl' : 'text-4xl wide:text-[min(3.75rem,7.4vh)] short:text-[1.75rem]'}`}>{title}</span>
                  </Heading>
                  <p className="mt-4 wide:mt-6 short:mt-2 max-w-lg text-base lg:text-lg short:text-[0.9375rem] font-light leading-relaxed short:leading-snug text-gray-300 text-pretty">{body}</p>
                </li>
              )
            })}
          </ol>

          {/* La session Python, et le peu qui en sort. */}
          <div
            aria-hidden="true"
            className={`absolute inset-x-4 bottom-24 top-[41%] flex flex-col wide:inset-x-12 wide:bottom-[max(9vh,4.75rem)] wide:top-[48vh] flat:top-18 flat:bottom-12 flat:left-1/2 flat:right-12 ${fade(inPython)}`}
          >
            <div className="wide:absolute wide:right-0 wide:-top-[33vh] wide:w-[42%] flat:static flat:w-auto">
              <div className="flex items-center justify-between text-sm text-gray-400">
                <span className="flex items-center gap-2 text-white"><span className="size-2 rounded-full bg-[#9a28ff]" />{text.python}</span>
                <span>{text.memory}</span>
              </div>
              <div className="mt-3 wide:mt-5 short:mt-1 font-mono text-[0.8rem] wide:text-lg short:text-[0.8rem] leading-[1.75] short:leading-normal text-white">
                {text.code.map((line, i) => (
                  <code key={line} className={`typed block w-max ${entered && step >= i ? 'typed-on' : ''}`} style={{ '--n': line.length }}>{line}</code>
                ))}
              </div>
            </div>
            <div ref={field} className="mt-4 min-h-0 flex-1 wide:mt-0 short:mt-3" />
            <div className="mt-4 wide:mt-6 short:mt-3 flex items-center justify-between border-t border-white/25 pt-3 short:pt-2 text-sm text-gray-400">
              <span>{text.model}</span>
              <span className={fade(step > 0)}>{text.size}</span>
            </div>
            {text.output.map((line, i) => (
              <p key={line} className="mt-2 short:mt-1 flex items-center gap-3 text-sm wide:text-lg short:text-sm leading-snug">
                <span ref={node => { bullets.current[i] = node }} className="size-3 shrink-0" />
                <span className={`transition-opacity duration-500 ${step > i ? 'opacity-100 delay-[1300ms]' : 'opacity-0'}`}>{line}</span>
              </p>
            ))}
          </div>

          <div ref={chart} className="absolute inset-x-4 bottom-36 top-[50%] wide:inset-x-12 wide:bottom-[17vh] wide:top-[17vh] flat:left-1/2 flat:right-12 flat:top-24 flat:bottom-20" />
          <div ref={block} className="absolute inset-x-4 bottom-36 top-[50%] wide:left-auto wide:right-12 wide:bottom-[19vh] wide:top-[17vh] wide:w-[48%] flat:top-20 flat:bottom-20 flat:w-[42%]" />

          <div className="absolute inset-x-4 bottom-4 wide:inset-x-12 wide:bottom-6 flex flex-col gap-1">
            <div className="relative text-xs leading-relaxed text-gray-400 flat:hidden">
              <p className={fade(!inPython)}>{text.note}</p>
              <p className={`absolute bottom-0 ${fade(inPython)}`}>{text.example}</p>
            </div>
            <div className="flex">
              {text.steps.map(({ title }, i) => (
                <button key={title} onClick={() => goTo(i)} aria-label={text.goTo(i + 1)} aria-current={i === step ? 'step' : undefined} className="group cursor-pointer py-3 pr-2">
                  <span className={`block h-0.5 w-6 transition-colors duration-300 ${i <= step ? 'bg-white' : 'bg-white/25 group-hover:bg-white/60'}`} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {labels && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 text-xs md:text-sm text-gray-300">
            <div className={fade(step === CHART.opus)}>
              <p className="absolute -translate-x-full whitespace-nowrap pr-4 text-white" style={{ left: labels.peak.x, top: labels.peak.y - 10 }}>{text.peak}</p>
              <p className="absolute flex -translate-x-full gap-5 whitespace-nowrap" style={{ left: labels.right, top: labels.bottom + 10 }}>
                <Swatch violet>{text.cached}</Swatch>
                <Swatch>{text.fresh}</Swatch>
              </p>
            </div>
            <div className={fade(step === CHART.days)}>
              {labels.days.map(({ date, count: total, x, top }) => (
                <span key={date}>
                  <span className={`absolute -translate-x-1/2 whitespace-nowrap ${total ? 'text-white' : 'max-md:hidden flat:hidden'}`} style={{ left: x, top: labels.bottom + 10 }}>{dateLabel(date)}</span>
                  {total && <span className="absolute -translate-x-1/2 -translate-y-full pb-2 text-lg text-white tabular-nums" style={{ left: x, top }}>{total}</span>}
                </span>
              ))}
            </div>
            <div className={fade(step === CHART.cache)}>
              <p className="absolute flex gap-5" style={{ left: labels.block.x, top: labels.block.bottom + 12 }}>
                <Swatch violet>{text.cached}</Swatch>
                <Swatch>{text.fresh}</Swatch>
              </p>
            </div>
            <div className={fade(step === CHART.price)}>
              <p className="absolute text-white" style={{ left: labels.block.x, top: labels.block.bottom + 12 }}>{text.withCache}</p>
              <p className="absolute -translate-x-full whitespace-nowrap" style={{ left: labels.block.x + labels.block.width, top: labels.block.bottom + 12 }}>{text.without}</p>
            </div>
          </div>
        )}

        {tip && step === CHART.opus && (
          <p aria-hidden="true" className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-sm text-black" style={{ left: tip.x, top: tip.y - 14 }}>
            {text.tip(dateLabel(dateOf(tip.index), 'long'), data.context[tip.index], Math.round(cachedShare(tip.index) * 100))}
          </p>
        )}
      </div>
    </section>
  )
}
