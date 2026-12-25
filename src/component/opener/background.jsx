import { Suspense, useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, useGLTF } from '@react-three/drei'
import modelUrl from '@/assets/bonhomme.glb?url'

const FACING = -0.3 // tourné vers le texte
const FEET = -0.951 // bas du modèle, à l'échelle 1

function Character({ onReady }) {
  const { scene } = useGLTF(modelUrl, false)
  const ref = useRef(null)
  const target = useRef(FACING)
  const invalidate = useThree(state => state.invalidate)
  // Même seuil que la variante CSS « wide ».
  const wide = useThree(({ size }) => size.width >= 768 && size.width / size.height >= 1.1)

  useEffect(() => {
    onReady()
    const onMove = (event) => {
      if (window.scrollY > window.innerHeight) return
      target.current = FACING + (event.clientX / window.innerWidth - 0.5) * 0.7
      invalidate()
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [onReady, invalidate])

  useFrame((_, delta) => {
    const gap = target.current - ref.current.rotation.y
    if (Math.abs(gap) < 0.001) return
    ref.current.rotation.y += gap * Math.min(delta, 1 / 30) * 4
    invalidate()
  })

  const scale = wide ? 1.35 : 1.15
  const [x, y] = wide ? [1.45, 0] : [0, -1.62]

  return (
    <>
      <primitive ref={ref} object={scene} scale={scale} position={[x, y, 0]} rotation={[0, FACING, 0]} />
      <ContactShadows position={[x, y + FEET * scale, 0]} opacity={0.5} scale={4} blur={2} far={3} frames={1} />
    </>
  )
}

// frameloop="demand" : une image n'est calculée que si le personnage bouge.
export default function Scene({ onReady }) {
  return (
    <Canvas
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      camera={{ position: [0, 0, 5], fov: 45 }}
      frameloop="demand"
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} />
      <directionalLight position={[-5, 2, -3]} intensity={0.4} color="#aabbff" />
      <Suspense fallback={null}>
        <Character onReady={onReady} />
        {/* Éclairage calculé sur place : aucun fichier externe à télécharger. */}
        <Environment resolution={128} frames={1}>
          <Lightformer intensity={2.2} position={[0, 4, 4]} scale={[8, 4, 1]} />
          <Lightformer intensity={1.2} position={[-5, 1, 2]} scale={[3, 6, 1]} />
          <Lightformer intensity={1.2} position={[5, 1, 2]} scale={[3, 6, 1]} />
          <Lightformer intensity={0.8} position={[0, 2, -5]} scale={[8, 5, 1]} />
        </Environment>
      </Suspense>
    </Canvas>
  )
}
