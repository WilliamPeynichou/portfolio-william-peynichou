import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react'
import { useLanguage } from '@/context/useLanguage'
import { projects } from '@/data/projects'
import { claake } from '@/data/claake'
import Footer from '@/component/layout/footer'
import Header from '@/component/layout/header'
import ProjectOpener from '@/component/ProjectOpener'
import PartyScene from '@/component/claake/PartyScene'
import RlmStory from '@/component/claake/RlmStory'
import TaffScene from '@/component/claake/TaffScene'
import Versions from '@/component/claake/Versions'
import Windows from '@/component/claake/Windows'

const project = projects.find(({ slug }) => slug === 'claake-code')

const container = 'max-w-7xl mx-auto px-4 md:px-12'
const section = `${container} scroll-mt-20 pt-32 md:pt-48`
const heading = 'reveal text-4xl md:text-6xl font-light tracking-tight leading-[1.04] text-balance'

function Action({ href, primary, children }) {
  const Icon = primary ? Download : ArrowUpRight

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm transition-colors ${primary ? 'bg-white text-black hover:bg-gray-200' : 'border border-white/30 hover:border-white'}`}
    >
      <Icon size={16} aria-hidden="true" />
      {children}
    </a>
  )
}

// Liste à filets : une ligne, une idée.
function Rows({ rows }) {
  return (
    <dl className="mt-12 md:mt-20 border-b border-white/15">
      {rows.map(({ tag, name, text }) => (
        <div key={name} className="reveal grid gap-x-8 gap-y-2 border-t border-white/15 py-6 md:grid-cols-12 md:items-baseline md:py-7">
          <dt className="text-xl md:text-2xl font-light tracking-tight md:col-span-5">{name}</dt>
          <dd className="max-w-xl text-gray-400 leading-relaxed md:col-span-6">{text}</dd>
          {tag && <dd className="font-mono text-xs text-gray-400 max-md:order-first md:text-right">{tag}</dd>}
        </div>
      ))}
    </dl>
  )
}

function Facts({ facts, className }) {
  return (
    <dl className={`mt-14 md:mt-20 grid gap-x-8 gap-y-10 ${className}`}>
      {facts.map(({ name, text }) => (
        <div key={name} className="reveal border-t border-white/25 pt-5">
          <dt className="text-lg">{name}</dt>
          <dd className="mt-2 text-gray-400 leading-relaxed">{text}</dd>
        </div>
      ))}
    </dl>
  )
}

function Intro({ kicker, title, text }) {
  return (
    <div className="mb-14 md:mb-20">
      <p className="reveal mb-4 font-mono text-xs uppercase tracking-widest text-gray-400">{kicker}</p>
      <h2 className={heading}>{title}</h2>
      <p className="reveal mt-6 max-w-2xl text-lg md:text-2xl font-light leading-relaxed text-gray-300">{text}</p>
    </div>
  )
}

function ClaakeCode() {
  const { language } = useLanguage()
  const fr = language === 'fr'
  const text = claake[language]

  return (
    <div className="relative font-sans text-white bg-black">
      <Header />
      <ProjectOpener item={project} title={'CLAAKE\nCODE'} figure={<Windows />} />

      <div className="relative z-10 mt-[100vh]">
        <div role="main" className="min-h-screen rounded-t-[3rem] bg-black pt-20 pb-20">
          <div className={container}>
            <Link to="/#projets" className="inline-flex items-center text-sm font-mono text-gray-400 hover:text-white transition-colors">
              {fr ? '← Retour' : '← Back'}
            </Link>

            <h1 className="mt-12 text-4xl md:text-8xl font-light tracking-tight">{project.title}</h1>
            <p className="mt-6 max-w-4xl text-2xl md:text-4xl font-light leading-snug text-gray-300 text-pretty">{text.lead}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Action href={project.downloadLink} primary>{fr ? 'Télécharger' : 'Download'}</Action>
              <Action href={project.githubLink}>GitHub</Action>
              <Action href={project.liveLink}>claake.com</Action>
            </div>

            <nav aria-label={fr ? 'Sur cette page' : 'On this page'} className="mt-20 md:mt-28 border-b border-white/15">
              {text.index.map(({ to, name, text: detail }) => (
                <Link key={to} to={`#${to}`} className="reveal group grid grid-cols-[1fr_auto] items-center gap-x-8 gap-y-1 border-t border-white/15 py-5 md:grid-cols-[5fr_6fr_auto] md:py-6">
                  <span className="text-2xl md:text-4xl font-light tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3">{name}</span>
                  <span className="max-md:row-start-2 text-gray-400 transition-colors group-hover:text-white">{detail}</span>
                  <ArrowDown size={22} aria-hidden="true" className="text-gray-400 transition-[color,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-1 group-hover:text-white" />
                </Link>
              ))}
            </nav>
          </div>

          <RlmStory />

          <section className={`${container} pt-24 md:pt-40`}>
            <h2 className={heading}>{text.solid.title}</h2>
            <Rows rows={text.solid.rows} />
          </section>

          <section id="taff" className={section}>
            <Intro {...text.taff} />
            <TaffScene />
            <Facts facts={text.taff.facts} className="sm:grid-cols-2 lg:grid-cols-4" />
          </section>

          <section id="party" className={section}>
            <Intro {...text.party} />
            <PartyScene />
            <Facts facts={text.party.facts} className="sm:grid-cols-2" />
          </section>

          <section id="versions" className={section}>
            <h2 className={heading}>{text.versions.title}</h2>
            <p className="reveal mt-6 max-w-2xl text-lg md:text-2xl font-light leading-relaxed text-gray-300">{text.versions.text}</p>
            <Versions />
            <a href={`${project.githubLink}/releases`} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-gray-300 underline decoration-white/30 underline-offset-8 transition-colors hover:text-white hover:decoration-white">
              {text.versions.all}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </section>

          <section className={section}>
            <h2 className={heading}>{text.base.title}</h2>
            <Rows rows={text.base.rows} />
            <Facts facts={text.craft} className="sm:grid-cols-2 lg:grid-cols-4" />
            <p className="mt-14 max-w-2xl text-sm leading-relaxed text-gray-400">{text.credits}</p>
          </section>
        </div>
        <Footer />
      </div>
    </div>
  )
}

export default ClaakeCode
