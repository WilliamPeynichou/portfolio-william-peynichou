import { useState } from 'react'
import { useSeen } from '../claake/useSeen'

// Un dessin par idée du texte. En gris ce qui est imposé, en violet ce qui compte vraiment.
const DIM = 'rgb(255 255 255 / 0.32)'
const BAND = '#2b2b30'
const ACCENT = 'var(--accent-purple)'
const at = (delay, more) => ({ '--d': delay, ...more })

const shapes = [
  <rect key="square" x="-15" y="-15" width="30" height="30" />,
  <circle key="circle" r="16" />,
  <path key="triangle" d="M0 -18 18 14H-18Z" />,
  <path key="diamond" d="M0 -20 20 0 0 20-20 0Z" />,
]

// Clean Architecture : autour, tout se remplace. Le cœur métier ne bouge pas.
function Core() {
  const slots = [[332, 130, 34, 0], [240, 222, 0, 26], [148, 130, -34, 0], [240, 38, 0, -26]]

  return (
    <>
      <circle cx="240" cy="130" r="92" stroke={DIM} />
      <circle cx="240" cy="130" r="54" />
      <circle cx="240" cy="130" r="26" fill={ACCENT} stroke="none" />
      {slots.map(([x, y, dx, dy], i) => (
        <g key={i} transform={`translate(${x} ${y})`} fill="black">
          <g className="swap" style={at(i * -1250, { '--x': `${dx}px`, '--y': `${dy}px` })}>{shapes[i]}</g>
          <g className="swap swap-other" style={at(i * -1250 - 5000, { '--x': `${dx}px`, '--y': `${dy}px` })}>{shapes[(i + 2) % 4]}</g>
        </g>
      ))}
    </>
  )
}

// Bounded Contexts : la même chose porte un autre nom dans chaque équipe.
function Contexts() {
  const teams = [
    { outline: 'M178 146C179 161 169 183 159 195C150 207 134 214 120 217C107 219 91 215 80 207C70 199 62 184 57 169C52 154 45 135 48 119C51 103 63 81 75 75C87 69 107 78 119 83C132 88 143 93 152 104C162 114 177 131 178 146Z', signs: [[88, 118], [134, 138], [100, 180]], sign: 1 },
    { outline: 'M303 94C303 105 295 121 286 129C277 136 263 136 251 138C239 140 226 145 215 141C203 137 187 126 183 115C180 104 188 87 194 77C200 66 207 57 217 51C227 45 241 40 253 41C264 43 276 52 285 60C293 69 303 83 303 94Z', signs: [[220, 82], [266, 80], [244, 118]], sign: 0 },
    { outline: 'M441 152C441 168 430 185 420 197C411 209 398 221 386 224C373 226 357 220 346 212C335 204 326 191 320 176C314 161 305 138 310 124C314 109 332 94 344 89C357 84 371 89 384 91C397 94 414 93 424 103C434 113 442 136 441 152Z', signs: [[352, 128], [400, 128], [374, 182]], sign: 2 },
  ]

  return (
    <>
      <rect className="fade" x="30" y="24" width="420" height="212" stroke={DIM} strokeDasharray="6 8" />
      {teams.map(({ outline, signs, sign }, team) => (
        <g key={team}>
          <path className="draw" pathLength="1" d={outline} style={at(300 + team * 200, { '--t': 1100 })} />
          {signs.map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(0.62)`}>
              <g className="pop" style={at(900 + team * 200 + i * 90)} fill={i === 1 ? ACCENT : 'none'} stroke={i === 1 ? 'none' : 'white'} strokeWidth="3">{shapes[sign]}</g>
            </g>
          ))}
        </g>
      ))}
    </>
  )
}

// Vertical Slices : des couches, puis des tranches complètes que l'on sort une à une.
function Slices() {
  return [0, 1, 2, 3, 4].map(column => (
    <g key={column} className="part" style={at(500, { '--x': `${(column - 2) * 13}px`, '--y': '0px' })}>
      <g className={column === 3 ? 'part part-chosen' : undefined} style={at(1300, { '--x': '0px', '--y': '-22px' })} fill={BAND} stroke="none">
        {[0, 1, 2, 3].map(row => <rect key={row} x={84.5 + column * 62} y={56 + row * 42} width="62.5" height="34" />)}
      </g>
    </g>
  ))
}

// Event Sourcing : chaque décision s'ajoute, aucune n'est effacée.
function Events() {
  const levels = [186, 162, 174, 132, 146, 104, 118, 84, 56]
  const x = i => 56 + i * 46
  const path = levels.map((y, i) => (i ? `H${x(i)}V${y}` : `M${x(0)} ${y}`)).join('')

  return (
    <>
      <path d="M36 220H444" stroke={DIM} />
      {levels.map((y, i) => <path key={i} className="fade" d={`M${x(i)} 220V${y}`} stroke={DIM} strokeDasharray="2 6" style={at(200 + i * 190)} />)}
      <path className="draw" pathLength="1" d={path} style={at(200, { '--t': 1700 })} />
      {levels.map((y, i) => (
        <circle key={i} className="pop" cx={x(i)} cy={y} r={i === 8 ? 11 : 6} fill={i === 8 ? ACCENT : 'white'} stroke="none" style={at(200 + i * 190)} />
      ))}
    </>
  )
}

// Art et design : les mêmes éléments, d'abord posés là, puis composés.
function Composition() {
  const from = (delay, x, y, turn) => at(delay, { '--x': `${x}px`, '--y': `${y}px`, '--r': `${turn}deg` })

  return (
    <>
      <rect className="slide" x="104" y="34" width="164" height="192" style={from(300, -34, 14, -9)} />
      <rect className="slide" x="284" y="34" width="92" height="92" fill={BAND} stroke="none" style={from(420, 46, -6, 14)} />
      <circle className="slide" cx="330" cy="180" r="46" fill={ACCENT} stroke="none" style={from(540, 58, 16, 0)} />
      {[[96, 0], [128, 1], [72, 2]].map(([width, i]) => (
        <path key={i} className="slide" d={`M122 ${164 + i * 20}h${width}`} style={from(480 + i * 80, i * 22 - 40, i * 9 - 26, i * 9 - 12)} />
      ))}
    </>
  )
}

// Psychologie du travail : la charge d'une journée de huit heures, selon l'outil.
function Load() {
  return (
    <>
      <path d="M52 214H428" stroke={DIM} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(hour => <path key={hour} d={`M${52 + hour * 47} 214v8`} stroke={DIM} />)}
      <path className="draw" pathLength="1" stroke="rgb(255 255 255 / 0.6)" d="M52 186 74 160 88 176 112 132 130 158 152 118 172 146 196 98 218 126 240 88 262 112 286 66 306 94 330 58 352 82 376 44 398 66 428 36" style={at(300, { '--t': 1500 })} />
      <path className="draw" pathLength="1" stroke={ACCENT} strokeWidth="4" d="M52 186C90 186 100 168 140 168S200 182 240 180 300 164 340 168 392 180 428 176" style={at(1500, { '--t': 1300 })} />
    </>
  )
}

// Sociologie : l'organigramme, puis les vrais échanges.
function Links() {
  const people = [[240, 40], [104, 124], [240, 124], [376, 124], [60, 214], [148, 214], [206, 214], [274, 214], [332, 214], [420, 214]]
  const chart = 'M240 40V82M104 124V82H376V124M240 82V124M104 124V170M60 214V170H148V214M240 124V170M206 214V170H274V214M376 124V170M332 214V170H420V214'
  const real = [
    'M60 214C70 256 196 256 206 214',
    'M148 214C160 150 300 176 376 124',
    'M274 214C250 150 150 150 104 124',
    'M420 214C440 110 320 40 240 40',
    'M206 214C230 252 308 252 332 214',
    'M60 214C30 120 130 50 240 40',
  ]

  return (
    <>
      <path d={chart} stroke={DIM} />
      {real.map((d, i) => <path key={d} className="draw" pathLength="1" d={d} stroke={ACCENT} strokeWidth="2.5" style={at(500 + i * 220, { '--t': 900 })} />)}
      {people.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill="white" stroke="black" strokeWidth="4" />)}
    </>
  )
}

const drawings = { core: Core, contexts: Contexts, slices: Slices, events: Events, composition: Composition, load: Load, links: Links }

// Joué à l'arrivée à l'écran, rejoué au survol. Le texte à côté dit la même chose.
export default function Diagram({ name }) {
  const { ref, seen, playing } = useSeen(0.4)
  const [run, setRun] = useState(0)
  const Drawing = drawings[name]

  return (
    <div
      ref={ref}
      aria-hidden="true"
      onPointerEnter={event => event.pointerType === 'mouse' && setRun(value => value + 1)}
      className={`visual ${seen ? 'visual-on' : ''} ${playing ? 'visual-playing' : ''}`}
    >
      <svg key={run} viewBox="0 0 480 260" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="block w-full">
        <Drawing />
      </svg>
    </div>
  )
}
