import { useMemo, useRef, useState } from 'react'
import { INCIDENCE, PLAYERS, POSITIONS } from '@/data/rugby'
import Stage from './Stage'
import { useEase } from './motion'
import { Callout, Surface } from './parts'
import { clickable, COAL, textTexture, VIOLET, WHITE } from './tools'

const HIGH = 28 // à partir de ce taux, la colonne passe en violet
const LINES = [[-1.97, 1], [-1.44, 0.5], [0, 1], [1.44, 0.5], [1.97, 1]]
const LIGHT = '#d9d9e0'

function Column({ player, active, label, onHover }) {
  const [number, x, y, position] = player
  const column = useRef(null)
  const top = useRef(null)
  const rate = INCIDENCE[position]
  const high = rate > HIGH
  const height = rate * 0.046
  const texture = useMemo(() => textTexture(number, high ? { color: WHITE, background: VIOLET } : { color: '#111114', background: LIGHT }), [number, high])

  useEase(height, value => {
    column.current.scale.y = value
    column.current.position.y = value / 2
    top.current.position.y = value + 0.002
  }, 0.05)

  return (
    <group position={[(x - 160) / 74, 0.03, (y - 100) / 74]}>
      <group {...clickable(() => onHover(number))} onPointerEnter={() => onHover(number)} onPointerLeave={() => onHover(null)}>
        <mesh ref={column}>
          <cylinderGeometry args={[0.125, 0.125, 1, 40]} />
          <Surface color={high ? VIOLET : LIGHT} />
        </mesh>
        <mesh ref={top} rotation-x={-Math.PI / 2}>
          <circleGeometry args={[0.125, 40]} />
          <meshBasicMaterial map={texture} />
        </mesh>
      </group>
      {active && <Callout from={height} to={height + 0.75}>{label}</Callout>}
    </group>
  )
}

export default function RugbyFigure({ fr, stage }) {
  const [hovered, setHovered] = useState(null)
  const shown = hovered ? [hovered] : [2, 10]
  const names = POSITIONS[fr ? 'fr' : 'en']

  return (
    <Stage {...stage} azimuth={0.42} polar={0.95} scale={1.06}>
      <group position-y={-0.45}>
        <mesh position-y={-0.03}>
          <boxGeometry args={[4.5, 0.06, 2.9]} />
          <Surface color={COAL} />
        </mesh>
        {LINES.map(([x, opacity]) => (
          <mesh key={x} position={[x, 0.004, 0]} rotation-x={-Math.PI / 2}>
            <planeGeometry args={[0.022, 2.6]} />
            <meshBasicMaterial color={WHITE} transparent opacity={opacity * 0.6} />
          </mesh>
        ))}
        {[-1.3, 1.3].map(z => (
          <mesh key={z} position={[0, 0.004, z]} rotation-x={-Math.PI / 2}>
            <planeGeometry args={[3.96, 0.022]} />
            <meshBasicMaterial color={WHITE} transparent opacity={0.6} />
          </mesh>
        ))}
        {PLAYERS.map(player => (
          <Column
            key={player[0]}
            player={player}
            active={shown.includes(player[0])}
            label={`${names[player[3]]}${fr ? ' :' : ':'} ${INCIDENCE[player[3]].toLocaleString(fr ? 'fr-FR' : 'en-US')}`}
            onHover={setHovered}
          />
        ))}
      </group>
    </Stage>
  )
}
