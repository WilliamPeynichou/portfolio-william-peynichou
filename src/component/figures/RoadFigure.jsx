import { useMemo, useRef, useState } from 'react'
import { Line } from '@react-three/drei'
import { BufferGeometry, CatmullRomCurve3, DoubleSide, Float32BufferAttribute, Vector3 } from 'three'
import { DRIVING } from '@/data/roads'
import Stage from './Stage'
import { useLoop } from './motion'
import Choice from '../Choice'
import { Surface } from './parts'
import { COAL, VIOLET, WHITE } from './tools'

const ROAD_WIDTH = 0.2
const STEPS = 100
const CARS_PER_ROAD = 3
const FLASHES = 5
const FLASH_TIME = 0.7

const START = [[-2.15, 0, 0.1], [-1.5, 0.02, 0.05], [-0.95, 0.06, -0.25]]
const ROADS = [
  [...START, [-0.3, 0.3, 0.02], [0.35, 0.5, 0.28], [1.1, 0.34, 0.08], [2.15, 0, -0.05]],
  [...START, [-0.35, 0.06, -0.85], [0.45, 0.02, -1.2], [1.3, 0.02, -0.75], [2.15, 0, -0.05]],
  [...START, [-0.4, 0.04, 0.75], [0.45, 0.02, 1.2], [1.35, 0.02, 0.75], [2.15, 0, -0.05]],
].map(points => new CatmullRomCurve3(points.map(point => new Vector3(...point))))

// Bords gauche et droit de la chaussée, à l'horizontale.
function borders(curve) {
  const left = []
  const right = []
  for (let i = 0; i <= STEPS; i++) {
    const { x, y, z } = curve.getPointAt(i / STEPS)
    const tangent = curve.getTangentAt(i / STEPS)
    const side = new Vector3(-tangent.z, 0, tangent.x).normalize().multiplyScalar(ROAD_WIDTH / 2)
    left.push(new Vector3(x + side.x, y, z + side.z))
    right.push(new Vector3(x - side.x, y, z - side.z))
  }
  return { left, right }
}

function Road({ curve }) {
  const { left, right, surface } = useMemo(() => {
    const edges = borders(curve)
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new Float32BufferAttribute(edges.left.flatMap((point, i) => [...point.toArray(), ...edges.right[i].toArray()]), 3))
    geometry.setIndex(edges.left.slice(1).flatMap((_, i) => [i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2]))
    geometry.computeVertexNormals()
    return { ...edges, surface: geometry }
  }, [curve])

  return (
    <>
      <mesh geometry={surface}>
        <Surface color="#43434f" side={DoubleSide} polygonOffset polygonOffsetFactor={1} />
      </mesh>
      <Line points={left} color={WHITE} lineWidth={1} transparent opacity={0.8} />
      <Line points={right} color={WHITE} lineWidth={1} transparent opacity={0.8} />
    </>
  )
}

function Traffic({ rate }) {
  const cars = useRef(null)
  const flashes = useRef(null)
  const time = useRef(0)
  const nextHit = useRef(0.6)
  const count = useRef(0)

  useLoop(delta => {
    time.current += delta
    cars.current.children.forEach((car, i) => {
      const curve = ROADS[i % ROADS.length]
      const at = (time.current / 9 + i / (ROADS.length * CARS_PER_ROAD)) % 1
      curve.getPointAt(at, car.position)
      car.position.y += 0.05
      car.lookAt(car.getWorldPosition(new Vector3()).add(curve.getTangentAt(at).transformDirection(cars.current.matrixWorld)))
    })

    // Un éclat sur une voiture, à la fréquence réellement mesurée.
    if (time.current > nextHit.current) {
      nextHit.current = time.current + 60 / rate
      const flash = flashes.current.children[count.current % FLASHES]
      flash.position.copy(cars.current.children[(count.current * 4 + 2) % cars.current.children.length].position)
      flash.userData.start = time.current
      count.current += 1
    }
    flashes.current.children.forEach(flash => {
      const age = (time.current - (flash.userData.start ?? -1)) / FLASH_TIME
      flash.visible = age < 1
      flash.scale.setScalar(0.4 + age * 2.6)
      flash.children.forEach(part => { part.material.opacity = 1 - age })
    })
  })

  return (
    <>
      <group ref={cars}>
        {Array.from({ length: ROADS.length * CARS_PER_ROAD }, (_, i) => (
          <mesh key={i} position={ROADS[i % ROADS.length].getPointAt(i / (ROADS.length * CARS_PER_ROAD)).add(new Vector3(0, 0.05, 0))}>
            <boxGeometry args={[0.085, 0.07, 0.17]} />
            <Surface color={WHITE} />
          </mesh>
        ))}
      </group>
      <group ref={flashes}>
        {Array.from({ length: FLASHES }, (_, i) => (
          <group key={i} visible={false}>
            <mesh>
              <sphereGeometry args={[0.1, 24, 24]} />
              <meshBasicMaterial color={VIOLET} transparent />
            </mesh>
            <mesh rotation-x={Math.PI / 2}>
              <torusGeometry args={[0.16, 0.018, 12, 48]} />
              <meshBasicMaterial color="#c58bff" transparent />
            </mesh>
          </group>
        ))}
      </group>
    </>
  )
}

export default function RoadFigure({ fr, stage }) {
  const [mode, setMode] = useState(0)
  const language = fr ? 'fr' : 'en'

  return (
    <Stage
      {...stage}
      azimuth={0.3}
      polar={0.88}
      scale={1.06}
      controls={DRIVING.map((item, i) => (
        <Choice key={item.rate} active={i === mode} onClick={() => setMode(i)}>{item[language]} · {Math.round(item.rate)} / min</Choice>
      ))}
    >
      <group position-y={-0.1}>
        <mesh position-y={-0.09}>
          <boxGeometry args={[4.6, 0.08, 3.1]} />
          <Surface color={COAL} />
        </mesh>
        {ROADS.map((curve, i) => <Road key={i} curve={curve} />)}
        {[0.42, 0.52, 0.62, 0.72, 0.82].map(at => {
          const { x, y, z } = ROADS[0].getPointAt(at)
          return (
            <mesh key={at} position={[x, y / 2 - 0.03, z]}>
              <cylinderGeometry args={[0.025, 0.025, y, 12]} />
              <Surface color="#8a8a96" />
            </mesh>
          )
        })}
        <Traffic rate={DRIVING[mode].rate} />
      </group>
    </Stage>
  )
}
