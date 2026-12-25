import { useEffect, useState } from 'react'
import { LockKeyhole } from 'lucide-react'
import { useLanguage } from '@/context/useLanguage'
import { claake } from '@/data/claake'
import Blob from './Blob'
import { useSeen } from './useSeen'

const VISIBLE = 4 // messages affichés à la fois
const BEAT = 2300
const REST = 5000
const CLEAR = 450
const CIPHER = '0123456789abcdef'

// Place des six membres, en % de la scène : autour du chat sur ordinateur, au-dessus et en dessous sur téléphone.
const MEMBERS = {
  julie: { color: 'indigo', wide: [11, 17], tall: [17, 7] },
  marc: { color: 'sun', wide: [5, 50], tall: [50, 7] },
  claire: { color: 'blue', wide: [11, 83], tall: [83, 7] },
  ines: { color: 'rose', wide: [89, 17], tall: [17, 93] },
  tom: { color: 'leaf', wide: [95, 50], tall: [50, 93] },
  sofia: { color: 'lilac', wide: [89, 83], tall: [83, 93] },
}

// Tracé d'un membre jusqu'au bord du chat, pour chaque format : [largeur, hauteur] de la scène et courbe en %.
const LINKS = {
  wide: { size: [1024, 432], curve: ([x, y]) => (x < 50 ? [[x, y], [x + 12, y], [22, 50], [32, 50]] : [[x, y], [x - 12, y], [78, 50], [68, 50]]) },
  tall: { size: [358, 608], curve: ([x, y]) => (y < 50 ? [[x, y], [x, 14], [50, 13], [50, 19]] : [[x, y], [x, 86], [50, 87], [50, 81]]) },
}

function linkPath(format, place) {
  const { size, curve } = LINKS[format]
  const [start, ...rest] = curve(place).map(point => point.map((value, axis) => Math.round((value * size[axis]) / 10) / 10).join(' '))
  return `M${start}C${rest.join(' ')}`
}

// Le message arrive chiffré, puis se lit.
function Decoded({ text, play }) {
  const [clear, setClear] = useState(play ? 0 : text.length)

  useEffect(() => {
    if (!play) return
    let frame
    const start = performance.now() + 420
    const tick = now => {
      const progress = Math.min(Math.max((now - start) / 560, 0), 1)
      setClear(Math.floor(progress * text.length))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [play, text])

  if (clear >= text.length) return text
  return (
    <>
      {text.slice(0, clear)}
      <span className="font-mono text-[#b978ff]">
        {[...text.slice(clear)].map((letter, i) => (letter === ' ' ? ' ' : CIPHER[(i * 7 + clear * 3) % CIPHER.length])).join('')}
      </span>
    </>
  )
}

function Links({ format, speaker, turn, className }) {
  return (
    <svg viewBox={`0 0 ${LINKS[format].size.join(' ')}`} preserveAspectRatio="none" className={`absolute inset-0 h-full w-full ${className}`}>
      {Object.entries(MEMBERS).map(([name, member]) => {
        const d = linkPath(format, member[format])
        return (
          <g key={name} fill="none">
            <path d={d} stroke="white" strokeOpacity="0.18" />
            {speaker && (
              <path key={turn} d={d} pathLength="100" stroke="#9a28ff" strokeWidth="2.5" strokeLinecap="round" className={name === speaker ? 'link-out' : 'link-in'} />
            )}
          </g>
        )
      })}
    </svg>
  )
}

// Six personnes, un chat commun : chaque message part d'un membre, passe chiffré, et arrive chez tous.
export default function PartyScene() {
  const { language } = useLanguage()
  const { ref, animated, playing } = useSeen()
  const { talk, room, caption } = claake[language].party
  const [turn, setTurn] = useState(0) // nombre de messages envoyés
  const done = turn === talk.length
  const cleared = turn > talk.length // la conversation s'efface avant de reprendre

  useEffect(() => {
    if (!playing) return
    const wait = cleared || turn === 0 ? CLEAR : done ? REST : BEAT
    const timer = setTimeout(() => setTurn(cleared ? 1 : turn + 1), wait)
    return () => clearTimeout(timer)
  }, [playing, turn, done, cleared])

  const said = animated ? talk.slice(0, turn) : talk
  const speaker = animated && !cleared ? talk[turn - 1]?.[0] : null

  return (
    <figure ref={ref}>
      <div aria-hidden="true" className="relative mx-auto h-[38rem] max-w-5xl md:h-[27rem]">
        <Links format="wide" speaker={speaker} turn={turn} className="max-md:hidden" />
        <Links format="tall" speaker={speaker} turn={turn} className="md:hidden" />

        {Object.entries(MEMBERS).map(([name, { color, wide, tall }]) => (
          <div
            key={name}
            style={{ '--x': `${tall[0]}%`, '--y': `${tall[1]}%`, '--wide-x': `${wide[0]}%`, '--wide-y': `${wide[1]}%` }}
            className="absolute left-(--x) top-(--y) md:left-(--wide-x) md:top-(--wide-y) -translate-x-1/2 -translate-y-1/2 bg-black p-2 text-center"
          >
            <Blob seed={name} color={color} className={`size-14 md:size-20 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${name === speaker ? 'scale-120' : ''}`} />
            <p className={`text-sm transition-colors ${name === speaker ? 'text-white' : 'text-gray-400'}`}>{name}</p>
          </div>
        ))}

        <div className="absolute inset-x-0 top-[19%] bottom-[19%] md:inset-x-[32%] md:inset-y-0 flex flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#101012]">
          <p className="flex items-center justify-between border-b border-white/12 px-5 py-4">
            <span>{room}</span>
            <span className="flex items-center gap-2 text-sm text-gray-400"><LockKeyhole size={14} />6/6</span>
          </p>
          <ul className={`flex min-h-0 flex-1 flex-col justify-end gap-4 overflow-hidden p-5 transition-opacity duration-300 ${cleared ? 'opacity-0' : ''}`}>
            {said.slice(-VISIBLE).map(([name, line], i, shown) => (
              <li key={name} className="message flex items-start gap-3">
                <Blob seed={name} color={MEMBERS[name].color} className="mt-0.5 size-8 shrink-0" />
                <span className="min-w-0">
                  <span className="block text-xs text-gray-400">{name}</span>
                  <span className="block leading-snug"><Decoded text={line} play={animated && i === shown.length - 1} /></span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="mt-6 text-sm text-gray-400">{caption}</figcaption>
    </figure>
  )
}
