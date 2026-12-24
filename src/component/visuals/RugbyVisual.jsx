import Visual from './Visual'

// Blessures pour 1 000 h par poste, saisons 2022 à 2025 (export public de RugbyInjuryPredict).
const INCIDENCE = { prop: 17.5, hooker: 13.7, lock: 17.2, backRow: 21.2, scrumHalf: 31, flyHalf: 32.2, centre: 28.9, wing: 22.1, fullback: 24 }

const PLAYERS = [
  [1, 72, 70, 'prop'], [2, 72, 100, 'hooker'], [3, 72, 130, 'prop'],
  [4, 98, 85, 'lock'], [5, 98, 115, 'lock'],
  [6, 122, 60, 'backRow'], [7, 122, 140, 'backRow'], [8, 128, 100, 'backRow'],
  [9, 156, 120, 'scrumHalf'], [10, 184, 98, 'flyHalf'],
  [12, 210, 78, 'centre'], [13, 234, 58, 'centre'],
  [11, 236, 164, 'wing'], [14, 262, 34, 'wing'], [15, 280, 108, 'fullback'],
]

export default function RugbyVisual({ fr }) {
  return (
    <Visual caption={fr ? 'Plus le point est grand, plus le poste se blesse. En violet, les quatre postes les plus touchés.' : 'The larger the dot, the more injuries. In purple, the four most affected positions.'}>
      <svg viewBox="0 0 320 200" className="w-full" role="img" aria-label={fr ? 'Terrain de rugby : de 14 blessures pour 1 000 heures au talon à 32 à l’ouverture' : 'Rugby pitch: from 14 injuries per 1,000 hours at hooker to 32 at fly-half'}>
        <rect x="12" y="8" width="296" height="184" rx="4" fill="none" stroke="white" strokeOpacity="0.25" />
        <path d="M160 8V192" stroke="white" strokeOpacity="0.25" />
        <path d="M52 8V192M268 8V192" stroke="white" strokeOpacity="0.2" strokeDasharray="4 5" />
        {PLAYERS.map(([number, x, y, position], i) => {
          const rate = INCIDENCE[position]
          return (
            <g key={number} className="pop" style={{ '--d': 150 + i * 60 }}>
              {/* La surface du point est proportionnelle au taux. */}
              <circle cx={x} cy={y} r={2 * Math.sqrt(rate)} fill={rate > 28 ? 'var(--accent-purple)' : '#4b5563'} />
              <text x={x} y={y + 3.5} textAnchor="middle" fontSize="10" fill="white">{number}</text>
            </g>
          )
        })}
        <g className="fade" style={{ '--d': 1300 }} fill="white" fontSize="12">
          <path d="M184 84V36" stroke="white" strokeOpacity="0.5" />
          <text x="184" y="29" textAnchor="middle">{fr ? 'Ouverture : 32' : 'Fly-half: 32'}</text>
          <path d="M46 36L64 96" stroke="white" strokeOpacity="0.5" />
          <text x="20" y="29">{fr ? 'Talon : 14' : 'Hooker: 14'}</text>
        </g>
      </svg>
    </Visual>
  )
}
