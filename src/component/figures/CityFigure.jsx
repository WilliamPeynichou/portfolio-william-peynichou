import { useMemo, useRef, useState } from 'react'
import { Color, Object3D } from 'three'
import Stage from './Stage'
import { useEase } from './motion'
import { Surface } from './parts'
import { COAL, seeded, VIOLET, WHITE } from './tools'

const CELL = 0.235
const HALF = 9
const LIMIT = 2.15
const KM = 0.2 // un kilomètre sur la maquette

const random = seeded(23)
const CITY = []
for (let i = -HALF; i <= HALF; i++) {
  for (let j = -HALF; j <= HALF; j++) {
    const x = i * CELL
    const z = j * CELL
    const distance = Math.hypot(x, z)
    const river = Math.abs(Math.hypot(x - 2.5, z + 0.2) - 1.75) < 0.17
    if (distance > LIMIT || river || distance < 0.1) continue
    CITY.push({ x, z, distance, height: 0.07 + random() ** 2 * 0.62 * (1.2 - distance / 2.6), company: random() < 0.34 })
  }
}

const IDLE = new Color('#33333d')
const OUTSIDE = new Color('#8a8a96')
const INSIDE = new Color(VIOLET)

function Buildings({ radius }) {
  const ref = useRef(null)
  const dummy = useMemo(() => new Object3D(), [])

  useEase(radius * KM, reach => {
    CITY.forEach(({ x, z, distance, height, company }, i) => {
      const found = company && distance <= reach
      const size = found ? height + 0.22 : height
      dummy.position.set(x, size / 2, z)
      dummy.scale.set(0.165, size, 0.165)
      dummy.updateMatrix()
      ref.current.setMatrixAt(i, dummy.matrix)
      ref.current.setColorAt(i, found ? INSIDE : company ? OUTSIDE : IDLE)
    })
    ref.current.instanceMatrix.needsUpdate = true
    ref.current.instanceColor.needsUpdate = true
  })

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, CITY.length]} frustumCulled={false}>
      <boxGeometry />
      <meshStandardMaterial roughness={0.45} />
    </instancedMesh>
  )
}

function Reach({ radius }) {
  const ref = useRef(null)
  useEase(radius * KM, value => ref.current.scale.set(value, 1, value))

  return (
    <group ref={ref}>
      <mesh position-y={0.012} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[1, 96]} />
        <meshBasicMaterial color={VIOLET} transparent opacity={0.28} />
      </mesh>
      <mesh position-y={0.2}>
        <cylinderGeometry args={[1, 1, 0.4, 96, 1, true]} />
        <meshBasicMaterial color="#b56bff" transparent opacity={0.16} side={2} depthWrite={false} />
      </mesh>
    </group>
  )
}

export default function CityFigure({ fr, stage }) {
  const [radius, setRadius] = useState(5)
  const found = CITY.filter(({ company, distance }) => company && distance <= radius * KM).length

  return (
    <Stage
      {...stage}
      azimuth={0.6}
      polar={0.9}
      scale={1.18}
      controls={(
        <label className="flex items-center gap-3 md:gap-4 rounded-full border border-white/30 px-4 md:px-5 py-2.5 text-sm text-white">
          <span className="tabular-nums whitespace-nowrap">{fr ? 'Rayon :' : 'Radius:'} {radius} km</span>
          <input type="range" min="1" max="10" value={radius} onChange={event => setRadius(Number(event.target.value))} className="w-24 md:w-44 cursor-pointer accent-[#910aff]" />
          <span className="tabular-nums whitespace-nowrap">{found} {fr ? 'entreprises' : 'companies'}</span>
        </label>
      )}
    >
      <group position-y={-0.25}>
        <mesh position-y={-0.045}>
          <cylinderGeometry args={[LIMIT + 0.2, LIMIT + 0.2, 0.09, 96]} />
          <Surface color={COAL} />
        </mesh>
        <Buildings radius={radius} />
        <Reach radius={radius} />
        <mesh position-y={0.5} rotation-x={Math.PI}>
          <coneGeometry args={[0.1, 0.34, 32]} />
          <meshBasicMaterial color={WHITE} />
        </mesh>
        <mesh position-y={0.72}>
          <sphereGeometry args={[0.12, 32, 32]} />
          <meshBasicMaterial color={WHITE} />
        </mesh>
      </group>
    </Stage>
  )
}
