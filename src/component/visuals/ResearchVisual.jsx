import Visual from './Visual'

const FIRST = 15
const REUSED = 13
const dotX = i => 10 + i * 21.4

export default function ResearchVisual({ fr }) {
  const rows = [
    { y: 34, moves: FIRST, delay: 0, text: fr ? 'Première solution' : 'First solution' },
    { y: 118, moves: REUSED, delay: 1200, text: fr ? 'En réutilisant la mémoire' : 'Reusing the memory', violet: true },
  ]

  return (
    <Visual caption={fr ? 'Le même niveau, avant puis après avoir réutilisé les grilles et les fonctions gardées en mémoire. Un seul jeu testé : une piste, pas une preuve.' : 'The same level, before and after reusing the grids and functions kept in memory. Only one game tested: a lead, not proof.'}>
      <svg viewBox="0 0 320 160" className="w-full" role="img" aria-label={fr ? 'Le niveau est résolu en 15 coups, puis en 13 en réutilisant la mémoire' : 'The level is solved in 15 moves, then in 13 when reusing the memory'}>
        {rows.map(row => (
          <g key={row.y}>
            <text x="4" y={row.y - 14} fontSize="12.5" fill="white" className="fade" style={{ '--d': row.delay }}>{row.text}</text>
            <text x="316" y={row.y - 14} fontSize="12.5" fill="white" textAnchor="end" className="fade" style={{ '--d': row.delay }}>{row.moves} {fr ? 'coups' : 'moves'}</text>
            {Array.from({ length: FIRST }, (_, i) => (
              <g key={i} className="pop" style={{ '--d': row.delay + 200 + i * 60 }}>
                {i < row.moves
                  ? <circle cx={dotX(i)} cy={row.y + 8} r="7" fill={row.violet ? 'var(--accent-purple)' : 'white'} />
                  : <circle cx={dotX(i)} cy={row.y + 8} r="6.5" fill="none" stroke="white" strokeOpacity="0.4" strokeDasharray="3 3" />}
              </g>
            ))}
          </g>
        ))}
      </svg>
    </Visual>
  )
}
