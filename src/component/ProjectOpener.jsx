import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { ArrowDown, Rotate3d } from 'lucide-react'
import { useLanguage } from '@/context/useLanguage'
import { figures } from '@/data/figures'
import ProjectType from './ProjectType'
import SceneBoundary from './SceneBoundary'
import { useCovered } from './opener/useCovered'

// Image de chaque figure, montrée avant la 3D et gardée si elle échoue.
const posters = import.meta.glob('@/assets/figures/*.webp', { eager: true, import: 'default' })

const scenes = {
  'rugby-injury-predict': lazy(() => import('./figures/RugbyFigure')),
  fiscalia: lazy(() => import('./figures/RagFigure')),
  'at-ifit': lazy(() => import('./figures/RaceFigure')),
  'road-network': lazy(() => import('./figures/RoadFigure')),
  commis: lazy(() => import('./figures/MealFigure')),
  trouvetaboite: lazy(() => import('./figures/CityFigure')),
  portfolio: lazy(() => import('./figures/CharacterFigure')),
  'mars-ia': lazy(() => import('./figures/MarsFigure')),
  'ai-code-pipeline': lazy(() => import('./figures/CodeFigure')),
  'commis-ai': lazy(() => import('./figures/ThresholdFigure')),
  'bot-veille-py': lazy(() => import('./figures/FeedFigure')),
}

function Figure({ slug, fr }) {
  const [mounted, setMounted] = useState(false)
  const [ready, setReady] = useState(false)
  const [slot, setSlot] = useState(null)
  const Scene = scenes[slug]
  const { controls, [fr ? 'fr' : 'en']: caption } = figures[slug]
  const onReady = useCallback(() => setReady(true), [])

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <figure className="relative flex-1 min-h-0 flex flex-col">
      <div className="relative flex-1 min-h-0">
        <img
          src={posters[`/src/assets/figures/${slug}.webp`]}
          alt=""
          className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-500 ${ready ? 'opacity-0' : ''}`}
        />
        <div className={`absolute inset-0 transition-opacity duration-500 ${ready ? '' : 'opacity-0'}`}>
          {mounted && (
            <SceneBoundary>
              <Suspense fallback={null}>
                <Scene fr={fr} stage={{ label: caption, onReady, slot }} />
              </Suspense>
            </SceneBoundary>
          )}
        </div>
      </div>
      <div ref={setSlot} className={`flex flex-wrap items-center justify-center gap-2 px-4 ${controls ? 'min-h-10' : ''} ${ready ? '' : 'invisible'}`} />
      <figcaption className="mx-auto max-w-xl px-4 pt-4 short:pt-2 text-center text-sm leading-relaxed short:leading-snug text-balance text-gray-400">
        <span className={`mb-1 flex items-center justify-center gap-2 text-white transition-opacity ${ready ? '' : 'opacity-0'}`}>
          <Rotate3d size={18} aria-hidden="true" />
          {fr ? 'Glissez pour tourner' : 'Drag to rotate'}
        </span>
        {/* Petit écran : les réglages parlent d'eux-mêmes, la figure garde la place. */}
        <span className={controls ? 'short:hidden' : ''}>{caption}</span>
      </figcaption>
    </figure>
  )
}

// Écran d'ouverture des pages projet : ce que c'est, en une phrase et une figure.
// Le titre y est décoratif : celui de la page est dans le contenu.
// `figure` remplace la figure 3D habituelle.
export default function ProjectOpener({ item, title, figure }) {
  const { language } = useLanguage()
  const covered = useCovered()
  const lines = title.split('\n')

  return (
    <section aria-label={item.title} className={`fixed inset-0 z-0 overflow-hidden bg-black text-white flex flex-col wide:flex-row pt-20 wide:pt-14 pb-14 wide:pb-20 short:pb-12 ${covered ? 'invisible' : ''}`}>
      <div className="opener-title flex flex-col items-start gap-3 wide:gap-6 short:gap-3 wide:justify-center px-4 md:px-12 wide:w-[42vw] wide:pr-0 xl:pl-[max(3rem,calc(50vw-37rem))]">
        <ProjectType item={item} />
        <p
          aria-hidden="true"
          className="opener-name font-bold tracking-tighter leading-[0.92]"
          style={{ fontFamily: 'Helvetica, Arial, sans-serif', '--n': Math.max(...lines.map(line => line.length)) }}
        >
          {lines.map(line => <span key={line} className="block">{line}</span>)}
        </p>
        <p className="max-w-md text-base md:text-xl short:text-base font-light leading-relaxed short:leading-snug text-gray-300">{item.summary[language]}</p>
      </div>
      {figure ?? <Figure slug={item.slug} fr={language === 'fr'} />}
      <ArrowDown size={28} aria-hidden="true" className="opener-title absolute z-20 bottom-3 wide:bottom-6 left-1/2 -translate-x-1/2 text-white/60" />
    </section>
  )
}
