import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Object3D } from 'three'
import Stage from './Stage'
import { useEase } from './motion'
import Choice from '../Choice'
import { Surface } from './parts'
import { COAL, GRAPHITE, seeded, VIOLET } from './tools'

const COLUMNS = 4
const ROWS = 3
const LINES = 11
const PASSAGE = 3 // lignes par passage
const FOUND = 5
const LIFT = 0.75

const random = seeded(31)
const FILES = Array.from({ length: COLUMNS * ROWS }, (_, i) => ({
  x: ((i % COLUMNS) - (COLUMNS - 1) / 2) * 1.12,
  z: (Math.floor(i / COLUMNS) - (ROWS - 1) / 2) * 1.12,
  lines: Array.from({ length: LINES }, (_, line) => {
    const indent = line % PASSAGE ? 0.08 + Math.floor(random() * 2) * 0.08 : 0
    return { indent, width: 0.22 + random() * (0.52 - indent), z: -0.42 + line * 0.084 }
  }),
}))

// Fichier et première ligne des cinq passages retrouvés, pour chaque recherche.
const SEARCHES = Array.from({ length: 4 }, () => {
  const files = FILES.map((_, i) => i).sort(() => random() - 0.5).slice(0, FOUND)
  return files.map(file => ({ file, from: Math.floor(random() * 3) * PASSAGE }))
})

const lineX = (file, { indent, width }) => file.x - 0.4 + indent + width / 2

function Code() {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const dummy = new Object3D()
    FILES.forEach((file, i) => file.lines.forEach((line, j) => {
      dummy.position.set(lineX(file, line), 0.03, file.z + line.z)
      dummy.scale.set(line.width, 0.03, 0.045)
      dummy.updateMatrix()
      ref.current.setMatrixAt(i * LINES + j, dummy.matrix)
    }))
    ref.current.instanceMatrix.needsUpdate = true
  }, [])

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, FILES.length * LINES]} frustumCulled={false}>
      <boxGeometry />
      <Surface color="#8a8a96" />
    </instancedMesh>
  )
}

function Passage({ found }) {
  const ref = useRef(null)
  const beam = useRef(null)
  const file = FILES[found.file]
  const lines = file.lines.slice(found.from, found.from + PASSAGE)
  const center = file.z + lines[1].z

  useEase(LIFT, value => {
    ref.current.position.y = value
    beam.current.scale.y = value
    beam.current.position.y = value / 2
  }, 0.02)

  return (
    <>
      <group ref={ref}>
        <mesh position={[file.x, 0, center]}>
          <boxGeometry args={[0.94, 0.02, 0.3]} />
          <Surface color={GRAPHITE} />
        </mesh>
        {lines.map(line => (
          <mesh key={line.z} position={[lineX(file, line), 0.035, file.z + line.z]} scale={[line.width, 0.05, 0.055]}>
            <boxGeometry />
            <Surface color={VIOLET} />
          </mesh>
        ))}
      </group>
      <mesh ref={beam} position={[file.x, 0, center]}>
        <boxGeometry args={[0.92, 1, 0.28]} />
        <meshBasicMaterial color={VIOLET} transparent opacity={0.16} depthWrite={false} />
      </mesh>
    </>
  )
}

export default function CodeFigure({ fr, stage }) {
  const [search, setSearch] = useState(0)
  const passages = useMemo(() => SEARCHES[search % SEARCHES.length], [search])

  return (
    <Stage
      {...stage}
      azimuth={0.55}
      polar={0.88}
      scale={1.04}
      controls={<Choice onClick={() => setSearch(value => value + 1)}>{fr ? 'Lancer une autre recherche' : 'Run another search'}</Choice>}
    >
      <group position-y={-0.15}>
        {FILES.map(file => (
          <mesh key={`${file.x} ${file.z}`} position={[file.x, 0, file.z]}>
            <boxGeometry args={[1, 0.03, 1]} />
            <Surface color={COAL} />
          </mesh>
        ))}
        <Code />
        {passages.map(found => <Passage key={`${search}-${found.file}`} found={found} />)}
      </group>
    </Stage>
  )
}
