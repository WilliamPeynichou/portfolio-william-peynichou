import { useMemo, useRef, useState } from 'react'
import { Color, Vector3 } from 'three'
import Stage from './Stage'
import { useEase } from './motion'
import Choice from '../Choice'
import { Label, Rod, Surface } from './parts'
import { VIOLET, WHITE } from './tools'

const THRESHOLD = 0.82
const REACH = 0.62 // rayon d'une bulle : là où la similarité tombe à 0,82
const RECIPES = [[-1, 0.4, 0.35], [0.55, 0.85, -0.6], [0.2, -0.85, 0.45], [-0.75, -0.6, -0.8], [-1.75, -0.55, 0.1], [1.35, -0.5, -0.85], [-0.55, 1.05, -0.75]]
// Demandes d'exemple.
const REQUESTS = [
  { at: [-0.78, 0.55, 0.52], fr: 'Poulet au citron', en: 'Lemon chicken' },
  { at: [1.45, 0.25, 0.6], fr: 'Menu vegan pour 12', en: 'Vegan menu for 12' },
  { at: [1.3, 0.5, 0.82], fr: 'Buffet vegan', en: 'Vegan buffet' },
  { at: [1.3, 1.3, 0.3], fr: 'Goûter sans gluten', en: 'Gluten-free snack' },
  { at: [0.42, -0.7, 0.68], fr: 'Soupe de courge', en: 'Squash soup' },
  { at: [-0.52, -0.82, -0.68], fr: 'Pâtes au pesto', en: 'Pesto pasta' },
]

const distance = (a, b) => new Vector3(...a).distanceTo(new Vector3(...b))

function closest(recipes, at) {
  const recipe = recipes.reduce((best, item) => (distance(item, at) < distance(best, at) ? item : best))
  return { recipe, similarity: 1 - (distance(recipe, at) / REACH) * (1 - THRESHOLD) }
}

// Bulle visible surtout par son bord, pour laisser voir ce qu'elle contient.
const bubble = color => ({
  uniforms: { color: { value: new Color(color) } },
  vertexShader: `
    varying vec3 vNormal;
    varying vec3 vEye;
    void main() {
      vec4 place = modelViewMatrix * vec4(position, 1.0);
      vNormal = normalize(normalMatrix * normal);
      vEye = normalize(-place.xyz);
      gl_Position = projectionMatrix * place;
    }`,
  fragmentShader: `
    uniform vec3 color;
    varying vec3 vNormal;
    varying vec3 vEye;
    void main() {
      float edge = pow(1.0 - abs(dot(normalize(vNormal), normalize(vEye))), 2.4);
      gl_FragColor = vec4(color, 0.05 + edge * 0.75);
      #include <colorspace_fragment>
    }`,
})

function Recipe({ at, learned }) {
  const ref = useRef(null)
  const material = useMemo(() => bubble(learned ? '#a63bff' : '#c9c9d6'), [learned])
  useEase(1, value => ref.current.scale.setScalar(value), learned ? 0.05 : 1)

  return (
    <group ref={ref} position={at}>
      <mesh>
        <sphereGeometry args={[0.055, 24, 24]} />
        <Surface color={learned ? VIOLET : WHITE} />
      </mesh>
      <mesh>
        <sphereGeometry args={[REACH, 64, 48]} />
        <shaderMaterial args={[material]} transparent depthWrite={false} />
      </mesh>
    </group>
  )
}

function Request({ at, recipe, known, text }) {
  const ref = useRef(null)
  useEase(0, value => { ref.current.position.y = at[1] + value }, 1.4)

  return (
    <>
      <group ref={ref} position={at}>
        <mesh>
          <sphereGeometry args={[0.095, 32, 32]} />
          <meshBasicMaterial color={known ? WHITE : VIOLET} />
        </mesh>
        <Label position={[0, 0.28, 0]}>{text}</Label>
      </group>
      {known && <Rod from={at} to={recipe} radius={0.012}><meshBasicMaterial color={WHITE} /></Rod>}
    </>
  )
}

export default function ThresholdFigure({ fr, stage }) {
  const [step, setStep] = useState(0)
  const [recipes, setRecipes] = useState(RECIPES)
  const request = REQUESTS[step % REQUESTS.length]
  const { recipe, similarity } = closest(recipes, request.at)
  const known = similarity >= THRESHOLD
  const score = similarity.toLocaleString(fr ? 'fr-FR' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

  // Une demande inconnue est mémorisée avant de passer à la suivante.
  const next = () => {
    if (!known) setRecipes(list => [...list, request.at])
    setStep(step + 1)
  }

  const answer = known
    ? (fr ? 'la base répond' : 'the database answers')
    : (fr ? 'Claude répond, puis c’est mémorisé' : 'Claude answers, then it is stored')

  return (
    <Stage
      {...stage}
      polar={1.25}
      controls={(
        <>
          <p className="w-full text-center text-sm text-white" aria-live="polite">{score}{fr ? ' :' : ':'} {answer}</p>
          <Choice onClick={next}>{fr ? 'Envoyer une autre demande' : 'Send another request'}</Choice>
        </>
      )}
    >
      <group position={[0.1, 0, 0]}>
        {recipes.map((at, i) => <Recipe key={at.join()} at={at} learned={i >= RECIPES.length} />)}
        <Request key={step} at={request.at} recipe={recipe} known={known} text={request[fr ? 'fr' : 'en']} />
      </group>
    </Stage>
  )
}
