import Visual from './Visual'

const PROFILE = 'M8 132 C30 128 44 112 62 98 S92 60 112 58 S140 92 160 96 S190 40 214 30 S248 74 266 92 S298 116 312 118'
const STOPS = [
  { km: 9, x: 112, y: 58, label: [112, 44, 'middle'] },
  { km: 19, x: 214, y: 30, label: [214, 16, 'middle'] },
  { km: 26, x: 266, y: 92, label: [277, 86, 'start'] },
]
const SECTIONS = [{ x: 8, width: 104, pace: '6:40' }, { x: 112, width: 48, pace: '4:50' }, { x: 160, width: 54, pace: '7:10' }, { x: 214, width: 98, pace: '4:35' }]

export default function RaceVisual({ fr }) {
  return (
    <Visual caption={fr ? 'Exemple de plan de course : le profil du fichier GPX, les ravitaillements et l’allure par section.' : 'Sample race plan: the GPX elevation profile, the aid stations and the pace for each section.'}>
      <svg viewBox="0 0 320 200" className="w-full" role="img" aria-label={fr ? 'Profil d’altitude d’une course avec trois ravitaillements et une allure par section' : 'Race elevation profile with three aid stations and a pace per section'}>
        <path d={`${PROFILE} V150 H8 Z`} fill="white" fillOpacity="0.08" className="fade" style={{ '--d': 1300 }} />
        <path d={PROFILE} pathLength="1" fill="none" stroke="white" strokeWidth="2.5" className="draw" style={{ '--d': 100, '--t': 1500 }} />
        {STOPS.map((stop, i) => (
          <g key={stop.km}>
            <path d={`M${stop.x} ${stop.y}V150`} stroke="white" strokeOpacity="0.35" strokeDasharray="3 4" className="fade" style={{ '--d': 1500 + i * 200 }} />
            <g className="pop" style={{ '--d': 1500 + i * 200 }}>
              <circle cx={stop.x} cy={stop.y} r="7" fill="var(--accent-purple)" />
            </g>
            <text x={stop.label[0]} y={stop.label[1]} textAnchor={stop.label[2]} fontSize="12" fill="white" className="fade" style={{ '--d': 1600 + i * 200 }}>km {stop.km}</text>
          </g>
        ))}
        {SECTIONS.map((section, i) => (
          <g key={section.x} className="fade" style={{ '--d': 2300 + i * 150 }}>
            <rect x={section.x + 1} y="158" width={section.width - 2} height="6" rx="3" fill="white" fillOpacity={0.3 + (i % 2) * 0.4} />
            <text x={section.x + section.width / 2} y="182" textAnchor="middle" fontSize="12" fill="white">{section.pace}</text>
          </g>
        ))}
      </svg>
    </Visual>
  )
}
