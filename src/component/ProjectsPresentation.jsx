import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '@/context/useLanguage'
import { featuredProjects } from '@/data/projects'

function ProjectItem({ project, index, setHoveredProject, hoveredProject }) {
  const isHovered = hoveredProject === project.id

  return (
    <Link
      to={`/project/${project.slug}`}
      className="group relative block border-t border-white/20 py-8 md:py-12 transition-colors hover:bg-white/5"
      onMouseEnter={() => setHoveredProject(project.id)}
      onMouseLeave={() => setHoveredProject(null)}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-12 flex flex-col md:flex-row justify-between md:items-baseline gap-4">
        {/* Title & Index */}
        <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 w-full md:w-auto">
          <div className="flex items-center gap-4">
            <span className="text-sm font-mono text-gray-500">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className={`text-3xl md:text-6xl font-light tracking-tight transition-all duration-500 ${isHovered ? 'translate-x-4 text-white' : 'text-gray-400'}`}>
              {project.title}
            </h3>
          </div>
        </div>

        {/* Desktop Metadata */}
        <div className="hidden md:flex items-center gap-8 md:gap-16">
          <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">
            {project.type}
          </span>
          <span className="text-sm font-mono text-gray-500">
            {project.year}
          </span>
        </div>
      </div>
    </Link>
  )
}

export function ProjectsPresentation() {
  const { language } = useLanguage()
  const [hoveredProject, setHoveredProject] = useState(null)

  return (
    <section id="projets" className="relative min-h-screen bg-black text-white py-32 z-20">

      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-12 mb-24">
        <h2 className="text-sm font-mono text-gray-500 mb-4 uppercase tracking-wider">
          {language === 'fr' ? 'Projets Sélectionnés' : 'Selected Works'}
        </h2>
        <p className="text-2xl md:text-3xl max-w-2xl font-light leading-relaxed text-gray-300">
          {language === 'fr'
            ? "Data Scientist / AI Engineer (Harness et Inference Learning) et passionné de développement et d’IA, je conçois des projets à la croisée de la donnée, du sport et du logiciel."
            : "A Data Scientist / AI Engineer (Harness & Inference Learning) passionate about development and AI, building projects at the intersection of data, sport and software."}
        </p>
      </div>

      {/* Projects List */}
      <div className="w-full border-b border-white/20">
        {featuredProjects.map((project, index) => (
          <ProjectItem
            key={project.id}
            project={project}
            index={index}
            hoveredProject={hoveredProject}
            setHoveredProject={setHoveredProject}
          />
        ))}
      </div>
    </section>
  )
}

export default ProjectsPresentation
