import { useMemo, useRef } from 'react'
import { RoundedBox } from '@react-three/drei'
import { CatmullRomCurve3, TubeGeometry, Vector3 } from 'three'
import Stage from './Stage'
import { useLoop } from './motion'
import { Label, Surface } from './parts'
import { COAL, GRAPHITE, VIOLET, WHITE } from './tools'

const FEEDS = [
  { x: -1.35, z: 1.1, fr: 'IA pour développeurs', en: 'AI for developers' },
  { x: 1.35, z: 1.1, fr: 'Frameworks web', en: 'Web frameworks' },
  { x: 1.35, z: -1.1, fr: 'Sécurité', en: 'Security' },
  { x: -1.35, z: -1.1, fr: 'Emploi', en: 'Jobs' },
]
const CARDS = 4
const REPORT = -0.42

const curves = FEEDS.map(({ x, z }) => new CatmullRomCurve3([
  new Vector3(x, 0.8, z),
  new Vector3(x * 0.72, 0.92, z * 0.72),
  new Vector3(x * 0.3, 0.55, z * 0.3),
  new Vector3(0, REPORT + 0.12, 0),
]))

function Feed({ feed, curve, offset, text }) {
  const cards = useRef(null)
  const time = useRef(offset)
  const rail = useMemo(() => new TubeGeometry(curve, 60, 0.008, 8), [curve])

  const place = () => cards.current.children.forEach((card, i) => {
    const at = (time.current + i / CARDS) % 1
    curve.getPointAt(at, card.position)
    card.rotation.y = at * 4
    card.scale.setScalar(Math.min(1, at * 8, (1 - at) * 6))
  })

  useLoop(delta => {
    time.current = (time.current + delta * 0.14) % 1
    place()
  })

  return (
    <>
      <mesh geometry={rail}>
        <meshBasicMaterial color={WHITE} transparent opacity={0.35} />
      </mesh>
      <RoundedBox args={[0.5, 0.5, 0.5]} radius={0.09} smoothness={4} position={[feed.x, 0.8, feed.z]}>
        <Surface color={WHITE} />
      </RoundedBox>
      <mesh position={[feed.x, 0.12, feed.z]}>
        <cylinderGeometry args={[0.03, 0.03, 1.1, 16]} />
        <Surface color={GRAPHITE} />
      </mesh>
      <Label position={[feed.x, 1.36, feed.z]}>{text}</Label>
      <group ref={cards}>
        {Array.from({ length: CARDS }, (_, i) => (
          <mesh key={i} position={curve.getPointAt((offset + i / CARDS) % 1)}>
            <boxGeometry args={[0.15, 0.02, 0.19]} />
            <Surface color={VIOLET} />
          </mesh>
        ))}
      </group>
    </>
  )
}

export default function FeedFigure({ fr, stage }) {
  const language = fr ? 'fr' : 'en'

  return (
    <Stage {...stage} azimuth={0.35} polar={1.05}>
      <group position-y={-0.15}>
        <mesh position-y={REPORT - 0.06}>
          <cylinderGeometry args={[2.2, 2.2, 0.08, 96]} />
          <Surface color={COAL} />
        </mesh>
        {[0, 1, 2, 3].map(i => (
          <mesh key={i} position-y={REPORT + i * 0.035} rotation-y={0.12 * ((i * 7) % 4) - 0.2}>
            <boxGeometry args={[0.95, 0.025, 0.72]} />
            <Surface color={i === 3 ? VIOLET : WHITE} />
          </mesh>
        ))}
        <Label position={[0, REPORT + 0.02, 0.95]}>{fr ? 'Rapport Discord, lundi 11 h' : 'Discord report, Monday 11 am'}</Label>
        {FEEDS.map((feed, i) => <Feed key={feed.en} feed={feed} curve={curves[i]} offset={i * 0.07} text={feed[language]} />)}
      </group>
    </Stage>
  )
}
