import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

// Nouvelle page : haut de page, ou ancre demandée. Retour arrière : le navigateur restaure la position.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  const previousPath = useRef(null)

  useEffect(() => {
    const firstLoad = previousPath.current === null
    const samePage = previousPath.current === pathname
    previousPath.current = pathname
    if (navigationType === 'POP' && !firstLoad) return

    const target = hash && document.getElementById(hash.slice(1))
    if (target) {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: samePage && !calm ? 'smooth' : 'auto' })
    } else if (!firstLoad) {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash, key, navigationType])

  return null
}
