import { useMemo, useRef } from 'react'
import { BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, PlaneGeometry, TubeGeometry, Vector3 } from 'three'
import Stage from './Stage'
import { useLoop } from './motion'
import { Callout, Label, Surface } from './parts'
import { VIOLET, WHITE } from './tools'

const WIDTH = 2.3
const DEPTH = 1.6
const DISTANCE_KM = 30
const HILLS = [[-0.85, -0.3, 1.1, 0.46], [0.8, -0.45, 1.5, 0.5], [0.05, 0.95, 0.3, 0.45], [-1.75, 0.75, 0.28, 0.4], [1.75, 0.75, 0.4, 0.36], [-1.7, -1.05, 0.45, 0.34]]
const COURSE = [[-2.1, 1.15], [-1.7, 0.45], [-1.25, 0.1], [-0.85, -0.3], [-0.4, -0.05], [-0.02, -0.02], [0.4, 0], [0.8, -0.45], [1.25, -0.25], [1.35, 0.3], [0.9, 0.75], [1.3, 1.2], [2.1, 1.2]]
const PACES = ['6:40', '4:50', '7:10', '4:35']

const fade = (value, limit) => Math.min(1, Math.max(0, (limit - Math.abs(value)) / 0.45))
const altitude = (x, z) => fade(x, WIDTH) * fade(z, DEPTH) * HILLS.reduce((sum, [cx, cz, height, size]) => sum + height * Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / (2 * size * size)), 0)

const flat = new CatmullRomCurve3(COURSE.map(([x, z]) => new Vector3(x, 0, z)))
const course = new CatmullRomCurve3(flat.getSpacedPoints(160).map(({ x, z }) => new Vector3(x, altitude(x, z) + 0.03, z)))

// Position sur le parcours (0 à 1) du point le plus proche.
const progress = (x, z) => {
  const distances = course.getSpacedPoints(400).map(point => Math.hypot(point.x - x, point.z - z))
  return distances.indexOf(Math.min(...distances)) / 400
}
const first = progress(-0.85, -0.3)
const second = progress(0.8, -0.45)
const SECTIONS = [first, progress(-0.02, -0.02), second, 1]
const STOPS = [first, second, 0.87]

function reliefLines() {
  const points = []
  const colors = []
  const low = new Color('#2e2e38')
  const high = new Color('#ffffff')
  for (let row = 0; row <= 44; row++) {
    const z = -DEPTH + (row / 44) * DEPTH * 2
    for (let i = 0; i < 120; i++) {
      for (const step of [i, i + 1]) {
        const x = -WIDTH + (step / 120) * WIDTH * 2
        const y = altitude(x, z)
        points.push(x, y, z)
        colors.push(...low.clone().lerp(high, Math.min(1, y / 1.1)).toArray())
      }
    }
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(points), 3))
  geometry.setAttribute('color', new BufferAttribute(new Float32Array(colors), 3))
  return geometry
}

function ground() {
  const geometry = new PlaneGeometry(WIDTH * 2, DEPTH * 2, 120, 80).rotateX(-Math.PI / 2)
  const { position } = geometry.attributes
  for (let i = 0; i < position.count; i++) position.setY(i, altitude(position.getX(i), position.getZ(i)))
  return geometry
}

function Runner({ fr }) {
  const ref = useRef(null)
  const text = useRef(null)
  const time = useRef(0.12)

  const place = () => {
    course.getPointAt(time.current, ref.current.position)
    const section = SECTIONS.findIndex(end => time.current <= end)
    if (text.current) text.current.textContent = `km ${Math.floor(time.current * DISTANCE_KM)} · ${PACES[section]} /km`
  }

  useLoop(delta => {
    time.current = (time.current + delta / 26) % 1
    place()
  })

  return (
    <group ref={ref} position={course.getPointAt(0.12)}>
      <mesh>
        <sphereGeometry args={[0.075, 32, 32]} />
        <meshBasicMaterial color={WHITE} />
      </mesh>
      <Callout from={0.07} to={0.55}><span ref={text} className="tabular-nums">{fr ? 'Départ' : 'Start'}</span></Callout>
    </group>
  )
}

export default function RaceFigure({ fr, stage }) {
  const relief = useMemo(() => reliefLines(), [])
  const floor = useMemo(() => ground(), [])
  const track = useMemo(() => new TubeGeometry(course, 420, 0.026, 10), [])

  return (
    <Stage {...stage} azimuth={0.35} polar={1} scale={1.1}>
      <group position-y={-0.6}>
        <mesh geometry={floor}>
          <meshBasicMaterial color="#060608" polygonOffset polygonOffsetFactor={1} polygonOffsetUnits={1} />
        </mesh>
        <lineSegments geometry={relief}>
          <lineBasicMaterial vertexColors />
        </lineSegments>
        <mesh geometry={track}>
          <Surface color={VIOLET} emissiveIntensity={1} />
        </mesh>
        {STOPS.map(at => (
          <mesh key={at} position={course.getPointAt(at)}>
            <sphereGeometry args={[0.06, 24, 24]} />
            <Surface color={VIOLET} emissiveIntensity={1} />
          </mesh>
        ))}
        {STOPS.map(at => {
          const { x, y, z } = course.getPointAt(at)
          return <Label key={at} position={[x, y + 0.22, z]} className="text-gray-300">km {Math.round(at * DISTANCE_KM)}</Label>
        })}
        <Runner fr={fr} />
      </group>
    </Stage>
  )
}
