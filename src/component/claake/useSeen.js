import { useEffect, useRef, useState } from 'react'

// `animated` : les animations sont permises, on peut partir d'une scène vide.
// `seen` : l'élément est arrivé à l'écran. `playing` : il y est encore.
export function useSeen(threshold = 0.35) {
  const ref = useRef(null)
  const [state, setState] = useState({ animated: false, seen: false, playing: false })

  useEffect(() => {
    const animated = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const observer = new IntersectionObserver(([{ isIntersecting }]) => {
      setState(({ seen }) => ({ animated, seen: seen || isIntersecting, playing: animated && isIntersecting }))
    }, { threshold })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, ...state }
}
