import { lazy, Suspense, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, Download } from 'lucide-react'
import { useLanguage } from '@/context/useLanguage'
import { profile } from '@/data/profile'
import SceneBoundary from '@/component/SceneBoundary'
import posterWide from '@/assets/hero-poster.webp'
import posterTall from '@/assets/hero-poster-mobile.webp'
import { useCovered } from './useCovered'

const Scene = lazy(() => import('./background'))

function Character() {
  const [showScene, setShowScene] = useState(false)
  const [ready, setReady] = useState(false)

  // Le personnage suit la souris : sans souris, l'image suffit et la 3D n'est pas téléchargée.
  useEffect(() => {
    const interactive = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const timer = setTimeout(() => setShowScene(interactive.matches), 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div aria-hidden="true">
      {/* Image rendue par la même caméra, calée sur la hauteur : elle se superpose à la 3D. */}
      <picture className={`transition-opacity duration-500 ${ready ? 'opacity-0' : ''}`}>
        <source media="(min-width: 48rem) and (min-aspect-ratio: 11/10)" srcSet={posterWide} width="2160" height="1350" />
        <img
          src={posterTall}
          alt=""
          width="1170"
          height="2532"
          fetchPriority="high"
          className="absolute top-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2"
        />
      </picture>
      {showScene && (
        <div className={`absolute inset-0 transition-opacity duration-500 ${ready ? '' : 'opacity-0'}`}>
          <SceneBoundary>
            <Suspense fallback={null}>
              <Scene onReady={() => setReady(true)} />
            </Suspense>
          </SceneBoundary>
        </div>
      )}
    </div>
  )
}

export default function Opener() {
  const { language } = useLanguage()
  const fr = language === 'fr'
  const t = profile[language]
  const covered = useCovered()

  return (
    <section className={`fixed inset-0 z-0 bg-black text-white ${covered ? 'invisible' : ''}`}>
      <Character />

      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 md:px-12 pt-24 wide:pt-16 flex flex-col wide:justify-center">
        <div className="max-w-xl flat:max-w-md flex flex-col items-start gap-4 wide:gap-6 flat:gap-3">
          <p className="rise text-sm md:text-base text-gray-300">{t.current}</p>
          <h1 className="rise-name text-5xl md:text-7xl xl:text-8xl flat:text-5xl font-light tracking-tighter leading-[0.95]">
            William<br />Peynichou
          </h1>
          <p className="rise text-xl md:text-3xl flat:text-xl font-light tracking-tight text-balance" style={{ '--i': 1 }}>{t.title}</p>
          <p className="rise hidden sm:block flat:hidden text-lg font-light text-gray-300 leading-relaxed" style={{ '--i': 2 }}>{t.pitch}</p>
          <div className="rise flex flex-wrap gap-3" style={{ '--i': 3 }}>
            <Link to="/#projets" className="px-5 sm:px-6 py-3 rounded-full bg-white text-black text-sm sm:text-base font-medium hover:bg-gray-200 transition-colors">
              {fr ? 'Voir les projets' : 'View projects'}
            </Link>
            {/* Petit écran : le lien du haut suffit, le personnage garde la place. */}
            <Link to="/vision" className="short:hidden px-5 sm:px-6 py-3 rounded-full bg-[#910aff] text-sm sm:text-base font-medium hover:bg-[#7a00db] transition-colors">
              {fr ? 'Ma vision' : 'My vision'}
            </Link>
            <a
              href={profile.cv[language]}
              download
              className="px-5 sm:px-6 py-3 rounded-full border border-white/40 bg-black/40 text-sm sm:text-base hover:border-white transition-colors inline-flex items-center gap-2"
            >
              <Download size={16} aria-hidden="true" />
              {fr ? 'Mon CV (PDF)' : 'My CV (PDF)'}
            </a>
          </div>
        </div>

        <ul className="rise hidden wide:flex flat:hidden gap-10 mt-12" style={{ '--i': 4 }}>
          {t.proofs.map(proof => (
            <li key={proof.to}>
              <Link to={proof.to} className="group block max-w-[11rem]">
                <span className="block text-3xl font-light tabular-nums">{proof.value}</span>
                <span className="block mt-1 text-sm text-gray-400 group-hover:text-white transition-colors">{proof.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <ArrowDown aria-hidden="true" className="opener-title hidden wide:block absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60" />
    </section>
  )
}
