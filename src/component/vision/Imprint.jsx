import { useEffect, useRef } from 'react'
import { createImprint, TRAIL } from './tracks'

const SPACING = 0.2 // entre deux traces de la souris
const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

// L'empreinte et le circuit. La souris incline la figure et rend humain ce qu'elle touche.
// `limit` : où passe la limite, relue à chaque image. -1.4 : tout est circuit, 1.4 : tout est
// empreinte, null : hors de l'écran. `still` : la limite quand les animations sont réduites.
export default function Imprint({ limit, still, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const imprint = createImprint(canvas)
    if (!imprint) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const trail = new Float32Array(TRAIL * 3)
    let newest = 0
    let pointer = null
    let moved = 0
    let tilt = [0, 0]
    let edge = -1.6
    let age = 0
    let last = 0
    let frame = 0

    const follow = (delta) => {
      const touching = pointer && Math.abs(pointer.x) < 1.1 && Math.abs(pointer.y) < 1.2 && age - moved < 1.5
      for (let i = 0; i < TRAIL; i++) if (i !== newest || !touching) trail[i * 3 + 2] *= Math.exp(-delta * 1.1)
      if (!touching) return
      const gap = Math.hypot(pointer.x - trail[newest * 3], pointer.y - trail[newest * 3 + 1])
      if (gap > SPACING) {
        newest = (newest + 1) % TRAIL
        trail.set([pointer.x, pointer.y, 0], newest * 3)
      }
      trail[newest * 3 + 2] += (1 - trail[newest * 3 + 2]) * (1 - Math.exp(-delta * 9))
    }

    const tick = (time) => {
      const target = limit()
      frame = target === null ? 0 : requestAnimationFrame(tick)
      if (target === null) return
      const delta = Math.min((time - last) / 1000, 1 / 20)
      last = time
      age += delta
      // Le circuit se trace d'abord, puis l'empreinte apparaît.
      if (age > 0.7) edge += (target - edge) * (1 - Math.exp(-delta * 3))
      const aim = pointer ? [clamp(pointer.x, -2, 2) * 0.2, clamp(-pointer.y, -1.5, 1.5) * 0.16] : [0, 0]
      const sway = [Math.sin(age * 0.5) * 0.16, Math.sin(age * 0.37) * 0.07]
      tilt = tilt.map((value, i) => value + (aim[i] + sway[i] - value) * (1 - Math.exp(-delta * 4)))
      follow(delta)
      imprint.draw({ limit: edge, time: age, drawn: age * 3.2, tilt, trail })
    }

    const wake = () => {
      if (frame || calm) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    const point = (event) => {
      const box = canvas.getBoundingClientRect()
      pointer = {
        x: (event.clientX - box.left - box.width / 2) / imprint.scale,
        y: (event.clientY - box.top - box.height / 2) / imprint.scale,
      }
      moved = age
    }

    const observer = new ResizeObserver(([{ contentRect }]) => {
      imprint.resize(contentRect.width, contentRect.height)
      if (calm) imprint.draw({ limit: still, time: 0, drawn: 99, tilt, trail })
      else wake()
    })
    observer.observe(canvas)
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('pointermove', point, { passive: true })
    window.addEventListener('pointerdown', point, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', wake)
      window.removeEventListener('pointermove', point)
      window.removeEventListener('pointerdown', point)
    }
  }, [limit, still])

  return <canvas ref={ref} aria-hidden="true" className={`touch-pan-y ${className}`} />
}
