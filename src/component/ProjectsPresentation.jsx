import { Link } from 'react-router-dom'
import { useLanguage } from '@/context/useLanguage'
import { featuredProjects, study } from '@/data/projects'
import ProjectType from './ProjectType'
import HarnessVisual from './visuals/HarnessVisual'
import MemoryVisual from './visuals/MemoryVisual'
import RaceVisual from './visuals/RaceVisual'
import RagVisual from './visuals/RagVisual'
import ResearchVisual from './visuals/ResearchVisual'
import RoadVisual from './visuals/RoadVisual'
import RugbyVisual from './visuals/RugbyVisual'

const visuals = {
  'claake-code': HarnessVisual,
  'rlm-harnesses': ResearchVisual,
  'rugby-injury-predict': RugbyVisual,
  fiscalia: RagVisual,
  'at-ifit': RaceVisual,
  'road-network': RoadVisual,
  commis: MemoryVisual,
}

const [first, ...others] = featuredProjects
const items = [first, study, ...others]

function ProjectItem({ project, index }) {
  const { language } = useLanguage()
  const Visual = visuals[project.slug]
  const proof = project.proof[language]

  return (
    <li className="group relative border-t border-white/20 transition-colors hover:bg-white/5">
      <div className="reveal max-w-7xl mx-auto px-4 md:px-12 py-12 md:py-16 grid lg:grid-cols-[1fr_25rem] gap-10 lg:gap-20 items-center">
        <div>
          <p className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-mono text-gray-400">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <ProjectType item={project} />
            <span>{project.year}</span>
          </p>
          <h3 className="mt-3 text-4xl md:text-6xl font-light tracking-tight lg:text-gray-400 transition-all duration-500 lg:group-hover:translate-x-4 lg:group-hover:text-white">
            {project.href
              ? <a href={project.href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">{project.title}</a>
              : <Link to={`/project/${project.slug}`} className="after:absolute after:inset-0">{project.title}</Link>}
          </h3>
          <p className="mt-5 max-w-xl text-lg md:text-xl font-light leading-relaxed text-gray-300">{project.summary[language]}</p>
          <p className="mt-6 flex flex-wrap items-baseline gap-x-3">
            <span className="text-4xl font-light tabular-nums">{proof.value}</span>
            <span className="text-gray-300">{proof.label}</span>
          </p>
          <p className="mt-6 text-sm text-gray-400">{project.technologies.slice(0, 6).join(' · ')}</p>
        </div>
        <div className="relative z-10">
          <Visual fr={language === 'fr'} />
        </div>
      </div>
    </li>
  )
}

export default function ProjectsPresentation() {
  const { language } = useLanguage()

  return (
    <section id="projets" className="scroll-mt-10 py-24 md:py-32">
      <h2 className="max-w-7xl mx-auto px-4 md:px-12 mb-16 text-4xl md:text-6xl font-light tracking-tight">
        {language === 'fr' ? 'Projets' : 'Projects'}
      </h2>
      <ol className="border-b border-white/20">
        {items.map((project, index) => (
          <ProjectItem key={project.id} project={project} index={index} />
        ))}
      </ol>
    </section>
  )
}
