import { useMemo, useRef } from 'react'
import { CanvasTexture, Color, DoubleSide, Float32BufferAttribute, IcosahedronGeometry, RepeatWrapping, SRGBColorSpace, Vector3 } from 'three'
import { SimplexNoise } from 'three/examples/jsm/math/SimplexNoise.js'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import Stage from './Stage'
import { useLoop } from './motion'
import { seeded } from './tools'

const RADIUS = 1.2
const CRATERS = 34

function planet() {
  const random = seeded(5)
  const noise = new SimplexNoise({ random })
  const craters = Array.from({ length: CRATERS }, () => ({
    center: new Vector3(random() - 0.5, random() - 0.5, random() - 0.5).normalize(),
    size: 0.08 + random() ** 3 * 0.32,
  }))
  const source = new IcosahedronGeometry(1, 60)
  source.deleteAttribute('normal')
  source.deleteAttribute('uv')
  const geometry = mergeVertices(source)
  const { position } = geometry.attributes
  const point = new Vector3()
  const dark = new Color('#5a2413')
  const light = new Color('#d9814f')
  const colors = []

  for (let i = 0; i < position.count; i++) {
    point.fromBufferAttribute(position, i).normalize()
    let height = 0
    for (let octave = 0, scale = 1.6, weight = 0.5; octave < 5; octave++, scale *= 2.1, weight *= 0.5) {
      height += noise.noise3d(point.x * scale, point.y * scale, point.z * scale) * weight
    }
    let relief = height * 0.022
    for (const { center, size } of craters) {
      const away = point.distanceTo(center) / size
      if (away < 1.25) relief += size * (away < 1 ? 0.16 * (away ** 2 - 0.8) : 0.032 * (1.25 - away) * 4)
    }
    colors.push(...dark.clone().lerp(light, Math.min(1, Math.max(0, 0.5 + height * 0.75 + relief * 3))).toArray())
    point.multiplyScalar(RADIUS * (1 + relief))
    position.setXYZ(i, point.x, point.y, point.z)
  }
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
  geometry.computeVertexNormals()
  return geometry
}

// Une image et ses perforations, répétées tout autour de l'anneau.
function filmTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const pen = canvas.getContext('2d')
  pen.fillStyle = '#17171c'
  pen.fillRect(0, 0, 256, 256)
  const glow = pen.createLinearGradient(16, 60, 240, 200)
  glow.addColorStop(0, '#f4f4f6')
  glow.addColorStop(1, '#8a8a96')
  pen.fillStyle = glow
  pen.beginPath()
  pen.roundRect(14, 56, 228, 144, 12)
  pen.fill()
  pen.fillStyle = '#f4f4f6'
  for (let i = 0; i < 4; i++) {
    for (const y of [14, 212]) {
      pen.beginPath()
      pen.roundRect(18 + i * 64, y, 28, 30, 6)
      pen.fill()
    }
  }
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.wrapS = RepeatWrapping
  texture.repeat.x = 26
  texture.anisotropy = 8
  return texture
}

function Festival() {
  const surface = useMemo(() => planet(), [])
  const film = useMemo(() => filmTexture(), [])
  const globe = useRef(null)
  const strip = useRef(null)

  useLoop(delta => {
    globe.current.rotation.y += delta * 0.12
    strip.current.rotation.y -= delta * 0.22
  })

  return (
    <>
      <mesh ref={globe} geometry={surface}>
        <meshStandardMaterial vertexColors roughness={0.95} />
      </mesh>
      <group rotation={[0.32, 0, -0.3]}>
        <mesh ref={strip}>
          <cylinderGeometry args={[2, 2, 0.52, 160, 1, true]} />
          <meshBasicMaterial map={film} side={DoubleSide} />
        </mesh>
      </group>
    </>
  )
}

export default function MarsFigure({ stage }) {
  return (
    <Stage {...stage} azimuth={0.4} polar={1.2}>
      <Festival />
    </Stage>
  )
}
