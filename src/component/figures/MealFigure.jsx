import { useRef, useState } from 'react'
import Stage from './Stage'
import { useEase } from './motion'
import { Callout, Label, Surface } from './parts'
import { clickable, COAL, VIOLET, WHITE } from './tools'

const DAYS = { fr: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'], en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] }
// Recettes d'exemple. Chaque élément posé dans l'assiette : forme, taille, x, z.
const DISHES = [
  { fr: 'Curry de pois chiches', en: 'Chickpea curry', food: [['ball', 0.06, -0.06, 0.02], ['ball', 0.06, 0.06, 0.05], ['ball', 0.06, 0.01, -0.07]] },
  { fr: 'Risotto aux champignons', en: 'Mushroom risotto', food: [['mound', 0.13, 0, 0]] },
  { fr: 'Poulet au citron', en: 'Lemon chicken', food: [['slab', 0.09, -0.04, 0], ['ring', 0.045, 0.09, 0.05]] },
  { fr: 'Gratin de courge', en: 'Squash gratin', food: [['slab', 0.12, 0, 0]] },
  { fr: 'Tajine de légumes', en: 'Vegetable tagine', food: [['cone', 0.12, 0, 0]] },
  { fr: 'Pâtes au pesto', en: 'Pesto pasta', food: [['ring', 0.09, 0, 0], ['ring', 0.05, 0, 0]] },
  { fr: 'Salade de lentilles', en: 'Lentil salad', food: [['mound', 0.09, -0.05, 0], ['ball', 0.05, 0.09, 0.03]] },
  { fr: 'Omelette aux herbes', en: 'Herb omelette', food: [['mound', 0.11, 0.02, 0], ['ring', 0.04, -0.1, 0.06]] },
]

const SHAPES = {
  ball: size => <sphereGeometry args={[size, 24, 24]} />,
  mound: size => <sphereGeometry args={[size, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />,
  slab: size => <boxGeometry args={[size * 1.6, size * 0.6, size * 1.1]} />,
  cone: size => <coneGeometry args={[size, size * 1.7, 32]} />,
  ring: size => <torusGeometry args={[size, size * 0.32, 16, 40]} />,
}
const LIFT = { ball: 0.05, mound: 0, slab: 0.04, cone: 0.1, ring: 0.03 }

function Plate({ position, dish, chosen, turns, language, onChange }) {
  const ref = useRef(null)
  useEase(turns * Math.PI * 2, value => { ref.current.rotation.x = value })
  useEase(chosen ? 0.24 : 0, value => { ref.current.position.y = value })

  return (
    <group position={position}>
      <group ref={ref} {...clickable(onChange)}>
        <mesh>
          <cylinderGeometry args={[0.26, 0.19, 0.05, 48]} />
          <Surface color={WHITE} />
        </mesh>
        <group position-y={0.03}>
          {DISHES[dish].food.map(([shape, size, x, z], i) => (
            <mesh key={i} position={[x, LIFT[shape], z]} rotation-x={shape === 'ring' ? Math.PI / 2 : 0}>
              {SHAPES[shape](size)}
              <Surface color={chosen ? VIOLET : '#55555f'} />
            </mesh>
          ))}
        </group>
      </group>
      {chosen && <Callout from={0.5} to={1.15}>{DISHES[dish][language]}</Callout>}
    </group>
  )
}

export default function MealFigure({ fr, stage }) {
  const [meals, setMeals] = useState(() => Array.from({ length: 14 }, (_, i) => ({ dish: (i * 3) % DISHES.length, turns: 0 })))
  const [chosen, setChosen] = useState(9)
  const language = fr ? 'fr' : 'en'
  const change = index => {
    setChosen(index)
    setMeals(list => list.map((meal, i) => (i === index ? { dish: (meal.dish + 1) % DISHES.length, turns: meal.turns + 1 } : meal)))
  }

  return (
    <Stage {...stage} azimuth={0.32} polar={0.82} scale={1.2}>
      <group position-y={-0.15}>
        <mesh position-y={-0.07}>
          <boxGeometry args={[4.6, 0.08, 1.75]} />
          <Surface color={COAL} />
        </mesh>
        {meals.map((meal, i) => (
          <Plate
            key={i}
            position={[-1.89 + (i % 7) * 0.63, 0, i < 7 ? -0.42 : 0.28]}
            dish={meal.dish}
            turns={meal.turns}
            chosen={i === chosen}
            language={language}
            onChange={() => change(i)}
          />
        ))}
        {DAYS[language].map((day, i) => <Label key={day} position={[-1.89 + i * 0.63, 0, 0.72]} className="text-gray-300">{day}</Label>)}
      </group>
    </Stage>
  )
}
