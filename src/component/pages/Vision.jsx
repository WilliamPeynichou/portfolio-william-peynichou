import { useCallback, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown } from 'lucide-react'
import { useLanguage } from '@/context/useLanguage'
import { profile } from '@/data/profile'
import { vision } from '@/data/vision'
import Footer from '@/component/layout/footer'
import Header from '@/component/layout/header'
import Diagram from '@/component/vision/Diagrams'
import Imprint from '@/component/vision/Imprint'
import { useCovered } from '@/component/opener/useCovered'

const container = 'max-w-7xl mx-auto px-4 md:px-12'
const screen = 'flex flex-col wide:flex-row wide:items-center'
const column = 'px-4 md:px-12 wide:w-[55%] wide:shrink-0'
const heading = 'text-4xl md:text-6xl font-light tracking-tight leading-[1.04] text-balance'
const body = 'max-w-2xl text-lg md:text-xl font-light leading-relaxed text-gray-300 text-pretty'
const drawings = { code: ['core', 'contexts', 'slices', 'events'], people: ['composition', 'load', 'links'] }

// Ouverture : moitié empreinte, moitié circuit. En descendant, l'empreinte gagne.
const openerLimit = () => (window.scrollY < window.innerHeight ? (window.scrollY / window.innerHeight) * 1.5 : null)

// Phrase clé, qui s'éclaire au fil de la lecture.
function Key({ children, className = '' }) {
  return (
    <p className={`sweep font-light tracking-tight text-balance ${className}`}>
      <span>{children}</span>
    </p>
  )
}

function Chapter({ title, children }) {
  return (
    <div className={`${container} grid gap-x-8 gap-y-10 pt-32 md:pt-48 lg:grid-cols-12`}>
      <h2 className={`reveal ${heading} lg:col-span-6 lg:sticky lg:top-32 lg:self-start`}>{title}</h2>
      <div className="space-y-8 lg:col-span-6 lg:pt-2">{children}</div>
    </div>
  )
}

function Ideas({ items, names, className }) {
  return (
    <ul className={`${container} mt-20 md:mt-28 grid gap-x-8 gap-y-16 md:gap-y-24 ${className}`}>
      {items.map(({ name, text }, i) => (
        <li key={name} className="border-t border-white/15 pt-10">
          <Diagram name={names[i]} />
          <p className="reveal mt-10 max-w-md text-lg md:text-xl font-light leading-relaxed text-gray-400 text-pretty">
            <span className="text-white">{name}</span>{text}
          </p>
        </li>
      ))}
    </ul>
  )
}

function Vision() {
  const { language } = useLanguage()
  const fr = language === 'fr'
  const { title, intro, organic, code, people, end } = vision[language]
  const finale = useRef(null)

  const covered = useCovered()

  // Fin : on part du circuit seul, on arrive à l'empreinte entière.
  const finaleLimit = useCallback(() => {
    const box = finale.current?.getBoundingClientRect() // vide pendant qu'on quitte la page
    if (!box || box.top > window.innerHeight || box.bottom < 0) return null
    const progress = Math.min(Math.max(-box.top / (box.height - window.innerHeight), 0), 1)
    return -1.4 + Math.min(progress * 1.25, 1) * 2.8
  }, [])

  return (
    <div className="relative bg-black font-sans text-white">
      <Header />

      <main>
        <section className={`fixed inset-0 z-0 overflow-hidden bg-black pt-20 pb-14 wide:pt-16 wide:pb-0 ${screen} ${covered ? 'invisible' : ''}`}>
          <div className={`opener-title ${column} xl:pl-[max(3rem,calc(50vw-37rem))]`}>
            <p className="rise inline-block rounded-full border border-white/40 px-3 py-1 text-sm">{fr ? 'Ma vision' : 'My vision'}</p>
            <h1 className="rise-name mt-5 wide:mt-8 short:mt-3 text-[min(11.4vw,6.6vh)] wide:text-[min(6vw,11.2vh)] font-light tracking-tighter leading-[1.02] text-balance">{title}</h1>
          </div>
          <div className="relative min-h-0 flex-1 wide:h-full">
            <Imprint limit={openerLimit} still={0} className="absolute inset-0 h-full w-full" />
          </div>
          <p className="opener-title flat:hidden pointer-events-none absolute inset-x-0 bottom-5 flex items-center justify-center gap-2 px-4 text-sm text-gray-400">
            <ArrowDown size={16} aria-hidden="true" />
            {fr ? '3 min de lecture' : '3 min read'}
          </p>
        </section>

        <article className="relative z-10 mt-[100vh] rounded-t-[3rem] bg-black pt-24 md:pt-40">
          <div className={container}>
            <p className="reveal max-w-5xl text-2xl md:text-5xl font-light leading-snug md:leading-[1.25] tracking-tight text-pretty">{intro.text}</p>
            <Key className="py-28 md:py-48 text-5xl md:text-8xl leading-[1.02]">{intro.key}</Key>
            <p className={`reveal ${body} lg:ml-[50%] lg:pl-4`}>{intro.after}</p>
          </div>

          <Chapter title={organic.title}>
            {organic.text.map(text => <p key={text} className={`reveal ${body}`}>{text}</p>)}
            <Key className="py-8 md:py-14 text-3xl md:text-5xl leading-[1.12]">{organic.key}</Key>
            <p className={`reveal ${body}`}>{organic.after}</p>
          </Chapter>

          <Chapter title={code.title}>
            {code.text.map(text => <p key={text} className={`reveal ${body}`}>{text}</p>)}
          </Chapter>
          <Ideas items={code.items} names={drawings.code} className="sm:grid-cols-2" />
          <div className={container}>
            <Key className="pt-28 md:pt-44 text-3xl md:text-6xl leading-[1.12]">{code.key}</Key>
            <p className={`reveal ${body} mt-12 md:mt-20 lg:ml-[50%] lg:pl-4`}>{code.after}</p>
          </div>

          <Chapter title={people.title}>
            {people.text.map(text => <p key={text} className={`reveal ${body}`}>{text}</p>)}
          </Chapter>
          <Ideas items={people.items} names={drawings.people} className="md:grid-cols-3" />
          <div className={`${container} pt-28 md:pt-44`}>
            <p className={`reveal ${body}`}>{people.after}</p>
            <Key className="mt-8 max-w-5xl text-3xl md:text-6xl leading-[1.12]">{people.key}</Key>
          </div>

          <div ref={finale} className="sweep-stage relative mt-32 md:mt-48 h-[260vh]">
            <div className={`sticky top-0 h-svh overflow-hidden pt-20 pb-6 wide:flex-row-reverse wide:pt-16 wide:pb-0 ${screen}`}>
              <div className={`${column} xl:pr-[max(3rem,calc(50vw-37rem))]`}>
                <p className="text-lg md:text-2xl short:text-base font-light leading-snug text-gray-300 text-balance">{end[0]}</p>
                <p className="sweep-late mt-4 wide:mt-8 text-[min(7vw,4vh)] wide:text-[min(3.7vw,7vh)] font-light tracking-tight leading-[1.1] text-balance"><span>{end[1]}</span></p>
                <div className="mt-6 wide:mt-12 flex flex-wrap gap-3">
                  <Link to="/#projets" className="rounded-full bg-white px-5 py-3 text-sm text-black transition-colors hover:bg-gray-200">{fr ? 'Voir les projets' : 'View projects'}</Link>
                  <a href={profile.cv[language]} download className="rounded-full border border-white/30 px-5 py-3 text-sm transition-colors hover:border-white">{fr ? 'Mon CV (PDF)' : 'My CV (PDF)'}</a>
                </div>
              </div>
              <div className="relative min-h-0 flex-1 wide:h-full">
                <Imprint limit={finaleLimit} still={1.4} className="absolute inset-0 h-full w-full" />
              </div>
            </div>
          </div>
        </article>
      </main>

      <div className="relative z-10 bg-black">
        <Footer />
      </div>
    </div>
  )
}

export default Vision
