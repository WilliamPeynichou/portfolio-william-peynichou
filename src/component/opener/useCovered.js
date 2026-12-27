import { useEffect, useState } from 'react'

// L'ouverture reste fixe derrière la page. Une fois recouverte, on la masque :
// Chrome peut sinon dessiner ses figures 3D par-dessus le contenu.
// Marge d'un demi-écran : coins arrondis du contenu et barre d'adresse des téléphones.
export function useCovered() {
  const [covered, setCovered] = useState(false)

  useEffect(() => {
    const update = () => setCovered(window.scrollY > window.innerHeight * 1.5)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return covered
}
