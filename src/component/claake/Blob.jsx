// Personnages de Claake Code : la même graine donne toujours la même forme et le même visage.
const COLORS = { blue: '#5fb0ee', sun: '#f5b93f', indigo: '#5b6cf0', rose: '#e8608f', leaf: '#4fb477', lilac: '#a68bf7' }
const INK = '#24325c'
const SHAPES = [[0, 0], [5, 0.13], [2, 0.09], [3, 0.07], [6, 0.08], [4, 0.06]] // lobes, amplitude
const POINTS = 48

function hash(seed) {
  let value = 0x811c9dc5
  for (const letter of seed) value = Math.imul(value ^ letter.charCodeAt(0), 0x01000193)
  return value >>> 0
}

function outline(code) {
  const [lobes, amplitude] = SHAPES[(code >>> 3) % SHAPES.length]
  const phase = ((code % 360) * Math.PI) / 180
  const wobble = (((code >>> 9) % 360) * Math.PI) / 180
  const points = Array.from({ length: POINTS }, (_, i) => {
    const t = (i / POINTS) * Math.PI * 2
    const radius = 16.2 * (1 + amplitude * Math.cos(lobes * t + phase) + 0.035 * Math.cos(2 * t + wobble) + 0.02 * Math.sin(3 * t + wobble))
    return `${(20 + radius * Math.cos(t) * 1.04).toFixed(2)} ${(20.5 + radius * Math.sin(t) * 0.96).toFixed(2)}`
  })
  return `M${points.join('L')}Z`
}

const FACES = [
  <path key="sleepy" d="M12.5 15.6h5.6M22 15.6h5.6M13 19.2q2.6 3.6 5.2 0M22.2 19.2q2.6 3.6 5.2 0" />,
  <path key="content" d="M13 20.4q2.6-3.4 5.2 0M22.2 20.4q2.6-3.4 5.2 0M18.4 24.6q1.8 1.4 3.6 0" />,
  <path key="dots" d="M15.6 19.4h.01M24.8 19.4h.01M18.3 24q1.9 1.6 3.8 0" />,
  <path key="grumpy" d="M12.6 16.6l5.4 1.4M27.8 16.6l-5.4 1.4M13.4 20.6h4.6M22.4 20.6h4.6" />,
  <path key="wink" d="M13 20.4q2.6-3.4 5.2 0M25 19.4h.01M18 24.2q2.2 1.8 4.4 0" />,
]

export default function Blob({ seed, color, className }) {
  const code = hash(seed)

  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <g transform={`rotate(${((code >>> 13) % 17) - 8} 20 20)`} fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d={outline(code)} fill={COLORS[color]} stroke="none" />
        {FACES[(code >>> 7) % FACES.length]}
      </g>
    </svg>
  )
}
