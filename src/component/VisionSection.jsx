import { lazy, Suspense, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '@/context/useLanguage'
import { vision } from '@/data/vision'
import { useSeen } from './claake/useSeen'

const Imprint = lazy(() => import('./vision/Imprint'))

export default function VisionSection() {
  const { language } = useLanguage()
  const fr = language === 'fr'
  const { title, end } = vision[language]
  const { ref, seen } = useSeen(0)

  // Moitié empreinte, moitié circuit quand le bloc est au milieu de l'écran.
  const limit = useCallback(() => {
    const box = ref.current?.getBoundingClientRect() // vide pendant qu'on quitte la page
    if (!box || box.top > window.innerHeight || box.bottom < 0) return null
    return (0.5 - (box.top + box.bottom) / 2 / window.innerHeight) * 2.2
  }, [ref])

  return (
    <section ref={ref} id="vision" className="group relative">
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-24 md:py-40 grid items-center gap-12 md:grid-cols-[1fr_minmax(0,24rem)] lg:grid-cols-[1fr_minmax(0,32rem)] lg:gap-20">
        <div className="reveal">
          <p className="inline-block rounded-full border border-white/40 px-3 py-1 text-sm">{fr ? 'Ma vision' : 'My vision'}</p>
          <h2 className="mt-6 text-4xl lg:text-6xl font-light tracking-tight leading-[1.06] text-balance">{title}</h2>
          <p className="mt-6 max-w-xl text-lg md:text-xl font-light leading-relaxed text-gray-300 text-pretty">{end[1]}</p>
          <Link to="/vision" className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#910aff] px-6 py-3 font-medium transition-colors group-hover:bg-[#7a00db] after:absolute after:inset-0">
            {fr ? 'Lire ma vision' : 'Read my vision'}
            <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="relative aspect-[9/10] max-md:mx-auto max-md:w-full max-md:max-w-sm">
          {seen && (
            <Suspense fallback={null}>
              <Imprint limit={limit} still={0} className="absolute inset-0 h-full w-full" />
            </Suspense>
          )}
        </div>
      </div>
    </section>
  )
}
