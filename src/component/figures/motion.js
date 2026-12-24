import { createContext, useContext, useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'

const CALM = '(prefers-reduced-motion: reduce)'
const MAX_STEP = 1 / 30

export const Running = createContext(false)
export const isCalm = () => window.matchMedia(CALM).matches

// Appelle `step(secondes)` à chaque image, tant que la figure est visible.
export function useLoop(step) {
  const running = useContext(Running)
  const invalidate = useThree(state => state.invalidate)

  useEffect(() => {
    if (running) invalidate()
  }, [running, invalidate])

  useFrame((_, delta) => {
    if (!running) return
    step(Math.min(delta, MAX_STEP))
    invalidate()
  })
}

// Rapproche une valeur de sa cible, puis laisse la scène au repos.
// Avec les animations réduites, la valeur saute directement à la cible.
export function useEase(target, apply, from = target) {
  const value = useRef(from)
  const moving = useRef(true)
  const invalidate = useThree(state => state.invalidate)

  useEffect(() => {
    moving.current = true
    invalidate()
  }, [target, invalidate])

  useFrame((_, delta) => {
    if (!moving.current) return
    const gap = target - value.current
    moving.current = Math.abs(gap) > 0.001 && !isCalm()
    value.current = moving.current ? value.current + gap * (1 - Math.exp(-7 * Math.min(delta, MAX_STEP))) : target
    apply(value.current)
    if (moving.current) invalidate()
  })
}
