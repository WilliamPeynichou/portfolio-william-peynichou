import { Html } from '@react-three/drei'
import { Quaternion, Vector3 } from 'three'
import { GRAPHITE, VIOLET, WHITE } from './tools'

const UP = new Vector3(0, 1, 0)

export function Surface({ color = GRAPHITE, ...props }) {
  return <meshStandardMaterial color={color} roughness={0.42} metalness={0.05} emissive={color} emissiveIntensity={color === VIOLET ? 0.5 : 0} {...props} />
}

export function Label({ className = '', children, ...props }) {
  return (
    <Html center zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }} {...props}>
      <span className={`figure-label block whitespace-nowrap text-sm text-white ${className}`}>{children}</span>
    </Html>
  )
}

// Tige droite entre deux points.
export function Rod({ from, to, radius = 0.012, children }) {
  const start = new Vector3(...from)
  const direction = new Vector3(...to).sub(start)
  const length = direction.length()
  const rotation = new Quaternion().setFromUnitVectors(UP, direction.clone().normalize())

  return (
    <mesh position={start.addScaledVector(direction, 0.5)} quaternion={rotation}>
      <cylinderGeometry args={[radius, radius, length, 8]} />
      {children}
    </mesh>
  )
}

// Texte relié à l'objet qu'il nomme, au-dessus de ses voisins.
export function Callout({ from, to, children }) {
  return (
    <>
      <Rod from={[0, from, 0]} to={[0, to, 0]} radius={0.006}>
        <meshBasicMaterial color={WHITE} />
      </Rod>
      <Label position={[0, to + 0.12, 0]}>{children}</Label>
    </>
  )
}

export function Choice({ active, onClick, children }) {
  return (
    <button
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm cursor-pointer transition-colors ${active ? 'border-[#910aff] bg-[#910aff] text-white' : 'border-white/30 bg-black/60 text-gray-300 hover:border-white hover:text-white'}`}
    >
      {children}
    </button>
  )
}
