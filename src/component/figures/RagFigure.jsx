import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { CanvasTexture, DoubleSide, Object3D, SRGBColorSpace, Vector3 } from 'three'
import Stage from './Stage'
import { useEase } from './motion'
import Choice from '../Choice'
import { Label, Rod } from './parts'
import { VIOLET, WHITE } from './tools'

const COUNT = 210
const FOUND = 5
const RADIUS = 1.8
const SHEET = [0.21, 0.28]

const direction = (x, y, z) => new Vector3(x, y, z).normalize()
const QUESTIONS = [
  { toward: direction(0.75, 0.3, 0.6), fr: ['TVA', 'Quels sont les taux de TVA ?'], en: ['VAT', 'What are the VAT rates?'] },
  { toward: direction(-0.75, 0.25, 0.65), fr: ['Micro-entreprise', 'Quel plafond en micro-entreprise ?'], en: ['Micro-business', 'What is the micro-business ceiling?'] },
  { toward: direction(0, -0.35, 0.95), fr: ['Plus-value', 'Comment est taxée une plus-value ?'], en: ['Capital gains', 'How is a capital gain taxed?'] },
]

// Passages répartis régulièrement sur une sphère (spirale de Fibonacci).
const PASSAGES = Array.from({ length: COUNT }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / COUNT
  const turn = i * Math.PI * (3 - Math.sqrt(5))
  const ring = Math.sqrt(1 - y * y)
  return new Vector3(Math.cos(turn) * ring, y, Math.sin(turn) * ring)
})

// Les plus proches sont ceux qui pointent dans la même direction : c'est la similarité cosinus.
const nearest = toward => PASSAGES
  .map((passage, index) => ({ passage, index, similarity: passage.dot(toward) }))
  .sort((a, b) => b.similarity - a.similarity)
  .slice(0, FOUND)

function pageTexture(paper, ink) {
  const canvas = document.createElement('canvas')
  canvas.width = 96
  canvas.height = 128
  const pen = canvas.getContext('2d')
  pen.fillStyle = paper
  pen.fillRect(0, 0, 96, 128)
  pen.fillStyle = ink
  for (let line = 0; line < 8; line++) pen.fillRect(14, 18 + line * 12, line % 4 === 3 ? 38 : 68, 5)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

function placeSheet(object, passage, distance) {
  object.position.copy(passage).multiplyScalar(distance)
  object.lookAt(passage.clone().multiplyScalar(distance * 2))
}

function Library({ found }) {
  const ref = useRef(null)
  const page = useMemo(() => pageTexture('#8d8d99', '#5c5c68'), [])

  useLayoutEffect(() => {
    const dummy = new Object3D()
    const taken = new Set(found.map(({ index }) => index))
    PASSAGES.forEach((passage, i) => {
      placeSheet(dummy, passage, RADIUS)
      dummy.scale.setScalar(taken.has(i) ? 0 : 1)
      dummy.updateMatrix()
      ref.current.setMatrixAt(i, dummy.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  }, [found])

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, COUNT]} frustumCulled={false}>
      <planeGeometry args={SHEET} />
      <meshStandardMaterial map={page} side={DoubleSide} roughness={0.8} />
    </instancedMesh>
  )
}

function Sheet({ passage, page }) {
  const ref = useRef(null)
  const link = useRef(null)

  useEase(1, value => {
    placeSheet(ref.current, passage, RADIUS + value * 0.32)
    ref.current.scale.setScalar(1 + value * 0.45)
    link.current.scale.setScalar(Math.max(value, 0.001))
  }, 0)

  return (
    <>
      <mesh ref={ref}>
        <planeGeometry args={SHEET} />
        <meshBasicMaterial map={page} side={DoubleSide} />
      </mesh>
      <group ref={link}>
        <Rod from={[0, 0, 0]} to={passage.clone().multiplyScalar(RADIUS + 0.3).toArray()} radius={0.012}>
          <meshBasicMaterial color={VIOLET} />
        </Rod>
      </group>
    </>
  )
}

export default function RagFigure({ fr, stage }) {
  const [index, setIndex] = useState(0)
  const language = fr ? 'fr' : 'en'
  const { toward, [language]: [theme, text] } = QUESTIONS[index]
  const found = useMemo(() => nearest(toward), [toward])
  const page = useMemo(() => pageTexture(VIOLET, '#e3c8ff'), [])

  return (
    <Stage
      {...stage}
      azimuth={0.15}
      polar={1.3}
      scale={1.08}
      controls={(
        <>
          <p className="w-full text-center text-sm text-white" aria-live="polite">{text}</p>
          {QUESTIONS.map((question, i) => (
            <Choice key={question.en[0]} active={i === index} onClick={() => setIndex(i)}>{question[language][0]}</Choice>
          ))}
        </>
      )}
    >
      <group>
        <mesh>
          <sphereGeometry args={[0.17, 48, 48]} />
          <meshBasicMaterial color={WHITE} />
        </mesh>
        <Library found={found} />
        {found.map(({ passage, index: sheet }) => <Sheet key={`${index}-${sheet}`} passage={passage} page={page} />)}
        <Label position={toward.clone().multiplyScalar(RADIUS + 0.75).toArray()}>{theme}</Label>
      </group>
    </Stage>
  )
}
