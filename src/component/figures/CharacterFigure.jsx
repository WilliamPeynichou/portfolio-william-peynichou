import { useGLTF } from '@react-three/drei'
import modelUrl from '@/assets/bonhomme.glb?url'
import Stage from './Stage'
import { Surface } from './parts'
import { COAL, WHITE } from './tools'

const SCALE = 1.95
const FEET = -0.951 * SCALE // bas du modèle

function Model() {
  const { scene } = useGLTF(modelUrl, false)
  return <primitive object={scene} scale={SCALE} position-y={0.05} />
}

export default function CharacterFigure({ stage }) {
  return (
    <Stage {...stage} azimuth={0.3} polar={1.35} scale={1.08}>
      <mesh position-y={FEET}>
        <cylinderGeometry args={[1.05, 1.05, 0.1, 96]} />
        <Surface color={COAL} />
      </mesh>
      <mesh position-y={FEET + 0.05} rotation-x={Math.PI / 2}>
        <torusGeometry args={[1.05, 0.012, 12, 128]} />
        <meshBasicMaterial color={WHITE} />
      </mesh>
      <Model />
    </Stage>
  )
}
