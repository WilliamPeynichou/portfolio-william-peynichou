import { useRef, useState } from 'react'
import { Html, RoundedBox } from '@react-three/drei'
import Stage from './Stage'
import { useEase, useLoop } from './motion'
import { Label, Surface } from './parts'
import { clickable, COAL, GRAPHITE, VIOLET, WHITE } from './tools'

const TOOLS = ['read', 'glob', 'grep', 'edit_file', 'bash', 'web', 'image', 'todo']
const PLUG = 0.72 // départ du câble, au bord du harness
const REACH = 0.72 // longueur du câble

function Tool({ name, angle, offset, on, onToggle }) {
  const cable = useRef(null)
  const block = useRef(null)
  const pulse = useRef(null)
  const time = useRef(offset)

  useEase(on ? 1 : 0, value => {
    cable.current.scale.x = Math.max(value, 0.001)
    cable.current.position.x = PLUG + (REACH * value) / 2
    block.current.position.x = 1.98 - 0.3 * value
  })

  useLoop(delta => {
    time.current = (time.current + delta * 0.4) % 1
    pulse.current.position.x = PLUG + REACH * (1 - Math.abs(time.current * 2 - 1))
  })

  return (
    <group rotation-y={angle}>
      <mesh ref={cable} position-y={-0.2}>
        <boxGeometry args={[REACH, 0.05, 0.05]} />
        <Surface color={VIOLET} />
      </mesh>
      <mesh ref={pulse} position={[PLUG, -0.2, 0]} visible={on}>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshBasicMaterial color={WHITE} />
      </mesh>
      <group ref={block} {...clickable(onToggle)}>
        <RoundedBox args={[0.5, 0.5, 0.5]} radius={0.09} smoothness={4}>
          <Surface color={on ? WHITE : GRAPHITE} />
        </RoundedBox>
        <Html center position-y={0.6} zIndexRange={[5, 0]}>
          <button role="switch" aria-checked={on} onClick={onToggle} className={`figure-label cursor-pointer font-mono text-sm whitespace-nowrap ${on ? 'text-white' : 'text-gray-400 line-through'}`}>
            {name}
          </button>
        </Html>
      </group>
    </group>
  )
}

export default function HarnessFigure({ stage }) {
  const [disabled, setDisabled] = useState(['web'])
  const toggle = name => setDisabled(list => (list.includes(name) ? list.filter(item => item !== name) : [...list, name]))

  return (
    <Stage {...stage} polar={0.98}>
      <mesh position-y={-0.34}>
        <cylinderGeometry args={[2.35, 2.35, 0.08, 96]} />
        <Surface color={COAL} />
      </mesh>
      <mesh position-y={-0.2} rotation-x={Math.PI / 2}>
        <torusGeometry args={[PLUG, 0.045, 16, 96]} />
        <Surface color={WHITE} />
      </mesh>
      <mesh position-y={0.16}>
        <sphereGeometry args={[0.46, 64, 64]} />
        <Surface color={VIOLET} roughness={0.25} />
      </mesh>
      <Label position={[0, 1.02, 0]}>Agent</Label>
      {TOOLS.map((name, i) => (
        <Tool
          key={name}
          name={name}
          angle={((i + 0.5) / TOOLS.length) * Math.PI * 2}
          offset={(i * 0.37) % 1}
          on={!disabled.includes(name)}
          onToggle={() => toggle(name)}
        />
      ))}
    </Stage>
  )
}
