import Visual from './Visual'

const THRESHOLD = 0.82
const height = similarity => 184 - similarity * 164

export default function MemoryVisual({ fr }) {
  const requests = [
    { score: 0.91, y: 34, text: fr ? 'Poulet au citron' : 'Lemon chicken', target: fr ? 'Base' : 'Database', detail: fr ? 'aucun appel' : 'no call' },
    { score: 0.41, y: 134, text: fr ? 'Menu vegan pour 12' : 'Vegan menu for 12', target: 'Claude', detail: fr ? 'puis mémorisé' : 'then stored' },
  ]
  const number = value => value.toLocaleString(fr ? 'fr-FR' : 'en-US')

  return (
    <Visual caption={fr ? 'Deux demandes d’exemple. Assez proche d’une recette connue, la réponse vient de la base. Sinon, Claude répond et la base s’enrichit.' : 'Two sample requests. Close enough to a known recipe, the answer comes from the database. Otherwise Claude answers and the database grows.'}>
      <svg viewBox="0 0 320 200" className="w-full" role="img" aria-label={fr ? 'Au-dessus de 0,82 de similarité, Commis répond depuis sa base ; en dessous, il appelle Claude' : 'Above 0.82 similarity, Commis answers from its database; below, it calls Claude'}>
        <path d="M160 20V184" stroke="white" strokeOpacity="0.25" strokeWidth="2" />
        <path d={`M128 ${height(THRESHOLD)}H192`} stroke="white" strokeDasharray="4 4" />
        <text x="122" y={height(THRESHOLD) + 26} fontSize="12" fill="white" textAnchor="end">{fr ? 'Seuil' : 'Threshold'} {number(THRESHOLD)}</text>
        {requests.map((request, i) => {
          const start = 300 + i * 1500
          const y = height(request.score)
          return (
            <g key={request.score}>
              <text x="4" y={request.y - 9} fontSize="12" fill="white" className="fade" style={{ '--d': start }}>{request.text}</text>
              <path d={`M4 ${request.y}H100C140 ${request.y} 130 ${y} 160 ${y}`} pathLength="1" fill="none" stroke="var(--accent-purple)" strokeWidth="2" className="draw" style={{ '--d': start + 200, '--t': 500 }} />
              <g className="pop" style={{ '--d': start + 650 }}>
                <circle cx="160" cy={y} r="6" fill="white" />
              </g>
              <text x="172" y={y - 9} fontSize="12" fill="white" className="fade" style={{ '--d': start + 700 }}>{number(request.score)}</text>
              <path d={`M160 ${y}C195 ${y} 190 ${request.y} 232 ${request.y}`} pathLength="1" fill="none" stroke="var(--accent-purple)" strokeWidth="2" className="draw" style={{ '--d': start + 800, '--t': 400 }} />
              <g className="fade" style={{ '--d': start + 1150 }}>
                <rect x="232" y={request.y - 20} width="86" height="40" rx="8" fill="black" stroke="white" strokeOpacity="0.5" />
                <text x="275" y={request.y - 2} textAnchor="middle" fontSize="12.5" fill="white">{request.target}</text>
                <text x="275" y={request.y + 12} textAnchor="middle" fontSize="10.5" fill="#9ca3af">{request.detail}</text>
              </g>
            </g>
          )
        })}
        <path d="M275 114V58M270 65L275 58L280 65" pathLength="1" fill="none" stroke="white" strokeOpacity="0.6" className="draw" style={{ '--d': 3300, '--t': 500 }} />
      </svg>
    </Visual>
  )
}
