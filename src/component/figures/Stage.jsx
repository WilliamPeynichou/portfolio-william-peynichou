import { Suspense, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Canvas, useThree } from '@react-three/fiber'
import { Environment, Lightformer, OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { isCalm, Running, useLoop } from './motion'

const FOV = 30
const FRAME = 4 / 3 // cadre toujours visible en entier, aux proportions des images de secours
const DISTANCE = 9.5
const TURN = { ArrowLeft: 0.3, ArrowRight: -0.3 }

function Camera({ azimuth, polar }) {
  const aspect = useThree(({ size }) => size.width / size.height)
  const fov = aspect < FRAME ? (Math.atan((Math.tan((FOV * Math.PI) / 360) * FRAME) / aspect) * 360) / Math.PI : FOV

  return (
    <PerspectiveCamera
      makeDefault
      fov={fov}
      position={[DISTANCE * Math.sin(polar) * Math.sin(azimuth), DISTANCE * Math.cos(polar), DISTANCE * Math.sin(polar) * Math.cos(azimuth)]}
    />
  )
}

// Léger balancement qui montre la 3D, jusqu'à ce que la personne prenne la main.
function Sway({ scale, children }) {
  const ref = useRef(null)
  const time = useRef(0)

  useLoop(delta => {
    time.current += delta
    ref.current.rotation.y = Math.sin(time.current * 0.5) * 0.28
  })

  return <group ref={ref} scale={scale}>{children}</group>
}

function Ready({ onReady }) {
  useEffect(() => onReady(), [onReady])
  return null
}

// Scène commune aux figures des pages projet : on la tourne à la souris, au doigt ou au clavier.
// `slot` : emplacement des réglages, sous la figure.
export default function Stage({ label, onReady, slot, controls, azimuth = 0.5, polar = 1.08, scale = 1.15, children }) {
  const orbit = useRef(null)
  const [visible, setVisible] = useState(true)
  const [held, setHeld] = useState(false)
  const running = visible && !isCalm()

  // La page glisse par-dessus la figure : une fois couverte, elle ne calcule plus rien.
  useEffect(() => {
    const update = () => setVisible(window.scrollY < window.innerHeight * 0.6)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  const turn = event => {
    const step = TURN[event.key]
    if (!step || event.target !== event.currentTarget) return
    event.preventDefault()
    setHeld(true)
    orbit.current.setAzimuthalAngle(orbit.current.getAzimuthalAngle() + step)
  }

  return (
    <>
      <div role="group" aria-label={label} tabIndex={0} onKeyDown={turn} className="figure-3d absolute inset-0 cursor-grab active:cursor-grabbing">
        <Canvas flat frameloop="demand" dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
          <Camera azimuth={azimuth} polar={polar} />
          <OrbitControls ref={orbit} enableZoom={false} enablePan={false} minPolarAngle={0.35} maxPolarAngle={1.5} rotateSpeed={0.8} onStart={() => setHeld(true)} />
          <ambientLight intensity={0.35} />
          <directionalLight position={[4, 7, 5]} intensity={1.6} />
          <directionalLight position={[-6, 3, -4]} intensity={1.1} color="#c9b3ff" />
          <Running value={running && !held}>
            <Suspense fallback={null}>
              <Sway scale={scale}>
                <Running value={running}>{children}</Running>
              </Sway>
              <Environment resolution={128} frames={1}>
                <Lightformer intensity={1.6} position={[0, 5, 2]} scale={[8, 3, 1]} />
                <Lightformer intensity={0.9} position={[-5, 1, 2]} scale={[2, 6, 1]} />
                <Lightformer intensity={0.9} position={[5, 1, -2]} scale={[2, 6, 1]} />
              </Environment>
              <Ready onReady={onReady} />
            </Suspense>
          </Running>
        </Canvas>
      </div>
      {slot && createPortal(controls, slot)}
    </>
  )
}
