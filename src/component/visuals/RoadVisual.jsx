import { useEffect, useState } from 'react'
import Visual from './Visual'

// Collisions par minute, mesurées sur 20 réseaux jamais vus à l'entraînement.
const MODES = [
  { rate: 86.2, fr: 'Au hasard', en: 'Random' },
  { rate: 35.4, fr: 'Règle fixe', en: 'Fixed rule' },
  { rate: 9.8, fr: 'Apprise', en: 'Learned' },
]
const LEARNED = MODES.length - 1

const ROADS = [
  'M12 80 C52 80 62 54 98 58 S146 92 188 90 S252 40 308 70',
  'M12 80 C52 80 62 54 98 58 S146 12 200 16 S262 40 308 70',
  'M12 80 C52 80 62 54 98 58 S136 132 196 134 S272 100 308 70',
]
const CROSSINGS = [[98, 58], [188, 90], [200, 16], [196, 134], [276, 58]]

function Network({ fr, playing }) {
  const [mode, setMode] = useState(0)
  const [guided, setGuided] = useState(true)
  const [paused, setPaused] = useState(false)
  const [hits, setHits] = useState([])
  const running = playing && !paused

  // Passe d'elle-même du hasard à la conduite apprise, puis s'arrête là.
  useEffect(() => {
    if (!running || !guided || mode === LEARNED) return
    const timer = setTimeout(() => setMode(mode + 1), 4000)
    return () => clearTimeout(timer)
  }, [running, guided, mode])

  // Un éclat par collision, à la fréquence réellement mesurée.
  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => {
      setHits(previous => {
        const id = (previous.at(-1)?.id ?? 0) + 1
        return [...previous.slice(-3), { id, at: CROSSINGS[id % CROSSINGS.length] }]
      })
    }, 60000 / MODES[mode].rate)
    return () => clearInterval(timer)
  }, [running, mode])

  return (
    <>
      <svg viewBox="0 0 320 150" className="w-full" aria-hidden="true">
        {ROADS.map(d => <path key={d} d={d} fill="none" stroke="white" strokeOpacity="0.25" strokeWidth="2" />)}
        {ROADS.flatMap((d, road) => [0, 1, 2].map(car => (
          <circle
            key={`${road}-${car}`}
            r="4"
            fill="white"
            className="car"
            style={{ offsetPath: `path('${d}')`, animationDelay: `${-(road * 0.7 + car * 1.87)}s`, animationPlayState: running ? 'running' : 'paused' }}
          />
        )))}
        {hits.map(({ id, at }) => (
          <circle key={id} cx={at[0]} cy={at[1]} r="7" fill="none" stroke="var(--accent-purple)" strokeWidth="4" className="hit" />
        ))}
      </svg>

      <div className="mt-2 flex flex-col">
        {MODES.map((item, i) => (
          <button
            key={item.rate}
            onClick={() => { setMode(i); setGuided(false) }}
            aria-pressed={i === mode}
            className={`grid grid-cols-[5.5rem_1fr_5.5rem] items-center gap-3 py-1.5 text-left text-sm cursor-pointer transition-colors ${i === mode ? 'text-white' : 'text-gray-400 hover:text-white'}`}
          >
            <span>{item[fr ? 'fr' : 'en']}</span>
            <span className={`h-1 rounded-full transition-colors ${i === mode ? 'bg-[#910aff]' : 'bg-white/25'}`} style={{ width: `${(item.rate / MODES[0].rate) * 100}%` }} />
            <span className="text-right tabular-nums">{Math.round(item.rate)} / min</span>
          </button>
        ))}
      </div>
      <button
        onClick={() => setPaused(value => !value)}
        className={`mt-2 text-sm text-gray-400 underline underline-offset-4 hover:text-white cursor-pointer ${playing || paused ? '' : 'invisible'}`}
      >
        {paused ? (fr ? 'Reprendre' : 'Resume') : (fr ? 'Mettre en pause' : 'Pause')}
      </button>
    </>
  )
}

export default function RoadVisual({ fr }) {
  return (
    <Visual caption={fr ? 'Un éclat violet est une collision, à la fréquence mesurée sur 20 réseaux de test.' : 'A purple flash is a collision, at the rate measured on 20 test networks.'}>
      {playing => <Network fr={fr} playing={playing} />}
    </Visual>
  )
}
