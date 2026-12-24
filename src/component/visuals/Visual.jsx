import { useEffect, useRef, useState } from 'react'

const REDUCED = '(prefers-reduced-motion: reduce)'

// Cadre commun : lance l'animation à l'arrivée à l'écran et légende ce qu'on voit.
// `children` peut être une fonction, pour les visuels qui tournent tant qu'ils sont visibles.
export default function Visual({ caption, children }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const calm = window.matchMedia(REDUCED).matches
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setSeen(true)
      setPlaying(entry.isIntersecting && !calm)
    }, { threshold: 0.4 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <figure ref={ref} className={`visual ${seen ? 'visual-on' : ''}`}>
      {typeof children === 'function' ? children(playing) : children}
      <figcaption className="mt-4 text-sm text-gray-400 leading-relaxed">{caption}</figcaption>
    </figure>
  )
}
