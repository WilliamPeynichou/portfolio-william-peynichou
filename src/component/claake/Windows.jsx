import { useCallback, useEffect, useRef, useState } from 'react'
import { Rotate3d } from 'lucide-react'
import { useLanguage } from '@/context/useLanguage'
import Choice from '@/component/Choice'

// Captures de la vraie interface (0.8.1), avec des données d'exemple.
const shots = import.meta.glob('@/assets/claake/*.webp', { eager: true, import: 'default' })

const WINDOWS = [
  {
    id: 'rlm',
    name: 'RLM',
    fr: 'L’agent calcule dans Python. Le modèle ne lit que le résultat.',
    en: 'The agent computes in Python. The model only reads the result.',
  },
  {
    id: 'taff',
    name: 'Taff',
    fr: 'Exemple : une demande en français, trois documents prêts à ouvrir.',
    en: 'Example: one plain request, three documents ready to open.',
  },
  {
    id: 'party',
    name: 'Party',
    fr: 'Exemple : un chat commun en direct, jusqu’à six personnes.',
    en: 'Example: a live shared chat, for up to six people.',
  },
]

const STEP = 360 / WINDOWS.length
const TURN = { ArrowLeft: -1, ArrowRight: 1 }

// Place d'une fenêtre sur le manège, en largeurs de fenêtre (--w).
function pose(angle) {
  const sin = Math.sin((angle * Math.PI) / 180)
  const depth = 1 - Math.cos((angle * Math.PI) / 180)
  return {
    transform: `translate3d(calc(var(--w) * ${(sin * 0.98).toFixed(4)}), 0, calc(var(--w) * ${(-depth).toFixed(4)})) rotateY(${(sin * 34).toFixed(2)}deg)`,
    shade: (depth * 0.3).toFixed(3),
    sheen: `translateX(${(sin * 90).toFixed(1)}%)`,
  }
}

// Trois fenêtres de l'application sur un manège : on le tourne à la souris, au doigt ou au clavier.
export default function Windows() {
  const { language } = useLanguage()
  const fr = language === 'fr'
  const [front, setFront] = useState(0)
  const stage = useRef(null)
  const panels = useRef([])
  const wheel = useRef({ angle: 0, target: 0, frame: 0, drag: null })

  const apply = useCallback(() => {
    panels.current.forEach((panel, i) => {
      const { transform, shade, sheen } = pose(wheel.current.angle + i * STEP)
      panel.style.transform = transform
      panel.querySelector('.window-shade').style.opacity = shade
      panel.querySelector('.window-sheen').style.transform = sheen
    })
  }, [])

  const run = useCallback(() => {
    const state = wheel.current
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let last = performance.now()
    const tick = now => {
      const gap = state.target - state.angle
      const arrived = calm || Math.abs(gap) < 0.05
      state.angle = arrived ? state.target : state.angle + gap * (1 - Math.exp((-6.5 * Math.min(now - last, 34)) / 1000))
      last = now
      apply()
      state.frame = arrived ? 0 : requestAnimationFrame(tick)
    }
    cancelAnimationFrame(state.frame)
    state.frame = requestAnimationFrame(tick)
  }, [apply])

  useEffect(() => () => cancelAnimationFrame(wheel.current.frame), [])

  // Amène au premier rang la fenêtre la plus proche de l'angle demandé.
  const settle = angle => {
    const turns = Math.round(angle / STEP)
    wheel.current.target = turns * STEP
    setFront((((-turns) % WINDOWS.length) + WINDOWS.length) % WINDOWS.length)
    run()
  }

  const show = index => {
    const shift = ((index - front + WINDOWS.length + 1) % WINDOWS.length) - 1
    settle(wheel.current.target - shift * STEP)
  }

  const onPointerDown = event => {
    if (event.button) return
    wheel.current.drag = { x: event.clientX, angle: wheel.current.angle, moved: 0, speed: 0, last: event.clientX }
  }

  const onPointerMove = event => {
    const { drag } = wheel.current
    if (!drag) return
    drag.moved = event.clientX - drag.x
    if (Math.abs(drag.moved) < 5) return
    stage.current.setPointerCapture(event.pointerId)
    drag.speed = drag.speed * 0.6 + (event.clientX - drag.last) * 0.4
    drag.last = event.clientX
    wheel.current.target = drag.angle + (drag.moved / panels.current[0].offsetWidth) * STEP * 0.8
    run()
  }

  const onPointerUp = event => {
    const { drag } = wheel.current
    wheel.current.drag = null
    if (!drag) return
    if (Math.abs(drag.moved) >= 5) return settle(wheel.current.target + drag.speed * 4)
    const index = panels.current.findIndex(panel => panel.contains(event.target))
    if (index >= 0 && index !== front) show(index)
  }

  const onKeyDown = event => {
    const step = TURN[event.key]
    if (!step) return
    event.preventDefault()
    show((front + step + WINDOWS.length) % WINDOWS.length)
  }

  return (
    <figure className="relative flex-1 min-h-0 flex flex-col">
      <div
        ref={stage}
        role="group"
        tabIndex={0}
        aria-label={fr ? 'Trois fenêtres de Claake Code, à tourner' : 'Three Claake Code windows, to rotate'}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="figure-3d windows relative flex-1 min-h-0 select-none cursor-grab active:cursor-grabbing"
      >
        <div className="windows-stage">
          {WINDOWS.map(({ id, name }, i) => {
            const { transform, shade, sheen } = pose(i * STEP)
            return (
              <div key={id} ref={node => { panels.current[i] = node }} className="window" style={{ transform }}>
                <div className="window-pane" style={{ '--from': ['0%', '-70%', '70%'][i], '--i': i }}>
                  <img
                    src={shots[`/src/assets/claake/${id}-${language}.webp`]}
                    alt={fr ? `Capture de Claake Code : ${name}` : `Claake Code screenshot: ${name}`}
                    width="900"
                    height="1388"
                    draggable="false"
                    fetchPriority={i ? 'auto' : 'high'}
                  />
                  <span className="window-shade" style={{ opacity: shade }} />
                  <span className="window-sheen" style={{ transform: sheen }} />
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <div className="flex min-h-10 flex-wrap items-center justify-center gap-2 px-4">
        {WINDOWS.map(({ id, name }, i) => (
          <Choice key={id} active={i === front} onClick={() => show(i)}>{name}</Choice>
        ))}
      </div>
      <figcaption className="mx-auto max-w-xl px-4 pt-4 short:pt-2 text-center text-sm leading-relaxed short:leading-snug text-balance text-gray-400">
        <span className="mb-1 flex items-center justify-center gap-2 text-white">
          <Rotate3d size={18} aria-hidden="true" />
          {fr ? 'Glissez pour tourner' : 'Drag to rotate'}
        </span>
        <span key={front} className="fade-swap block short:hidden">{WINDOWS[front][language]}</span>
      </figcaption>
    </figure>
  )
}
