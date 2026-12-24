import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '@/context/useLanguage'
import { projects } from '@/data/projects'
import Footer from '@/component/layout/footer'
import Header from '@/component/layout/header'
import ProjectOpener from '@/component/ProjectOpener'
import { animate, stagger } from 'animejs'

function MarsIA() {
  const { language } = useLanguage()
  const project = projects.find(p => p.slug === 'mars-ia')

  // Refs pour les éléments animés
  const headerRef = useRef(null)
  const metaRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const observerOptions = { threshold: 0.1 }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target === headerRef.current) {
            animate('.fade-up-header', {
              translateY: [30, 0],
              opacity: [0, 1],
              delay: stagger(100),
              easing: 'easeOutExpo',
              duration: 1000
            })
          }
          if (entry.target === metaRef.current) {
            animate('.fade-up-meta', {
              translateY: [20, 0],
              opacity: [0, 1],
              delay: stagger(100),
              easing: 'easeOutExpo',
              duration: 800
            })
          }
          if (entry.target === contentRef.current) {
            animate('.fade-up-content', {
              translateY: [40, 0],
              opacity: [0, 1],
              delay: stagger(200),
              easing: 'easeOutExpo',
              duration: 1200
            })
          }
        }
      });
    }, observerOptions)

    if (headerRef.current) observer.observe(headerRef.current)
    if (metaRef.current) observer.observe(metaRef.current)
    if (contentRef.current) observer.observe(contentRef.current)

    return () => observer.disconnect()
  }, [])

  if (!project) return null

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white/20">
      <Header />

      <ProjectOpener title="MARS IA" subtitle={language === 'fr' ? 'Festival du Court Métrage IA' : 'AI Short Film Festival'} size="text-6xl md:text-[12rem]" />

      <main className="relative z-10 mt-[100vh] pt-48 pb-32 bg-black rounded-t-[3rem]">
        {/* Project Hero Header */}
        <section ref={headerRef} className="max-w-7xl mx-auto px-4 md:px-12 mb-32">
          <h2 className="fade-up-header opacity-0 text-sm font-mono text-gray-400 uppercase tracking-[0.3em] mb-8">
            {language === 'fr' ? 'Présentation du Projet' : 'Project Overview'}
          </h2>
          <h1 className="fade-up-header opacity-0 text-5xl md:text-8xl font-light tracking-tighter leading-tight mb-12">
            Mars IA Festival
          </h1>
          <p className="fade-up-header opacity-0 text-xl md:text-3xl font-light text-gray-400 max-w-3xl leading-relaxed">
            {language === 'fr' 
              ? "Une maquette immersive pour un festival de court métrage pionnier, entièrement dédié aux réalisations par Intelligence Artificielle."
              : "An immersive mockup for a pioneering short film festival, entirely dedicated to Artificial Intelligence creations."}
          </p>
        </section>

        {/* Meta Information Grid */}
        <section ref={metaRef} className="max-w-7xl mx-auto px-4 md:px-12 mb-48 border-t border-white/10 pt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <div className="fade-up-meta opacity-0">
              <h3 className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400 mb-4">
                {language === 'fr' ? 'Année' : 'Year'}
              </h3>
              <p className="text-lg font-light">2026</p>
            </div>
            <div className="fade-up-meta opacity-0">
              <h3 className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400 mb-4">
                {language === 'fr' ? 'Rôle' : 'Role'}
              </h3>
              <p className="text-lg font-light font-bold text-white">
                {language === 'fr' ? 'Lead Design' : 'Lead Design'}
              </p>
            </div>
            <div className="fade-up-meta opacity-0">
              <h3 className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400 mb-4">
                {language === 'fr' ? 'Contexte' : 'Context'}
              </h3>
              <div className="text-lg font-light space-y-1">
                <p>{language === 'fr' ? 'Maquette / Prototype' : 'Mockup / Prototype'}</p>
                <p>{language === 'fr' ? 'Festival de cinéma' : 'Film Festival'}</p>
              </div>
            </div>
            <div className="fade-up-meta opacity-0">
              <h3 className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400 mb-4">
                {language === 'fr' ? 'Liens' : 'Links'}
              </h3>
              <div className="space-y-2">
                <a href="https://williampeynichou.github.io/marsIA/" target="_blank" rel="noopener noreferrer" className="block text-lg font-light hover:underline decoration-1 underline-offset-4 text-orange-500">
                  {language === 'fr' ? 'Démo live' : 'Live Demo'}
                </a>
                <a href="https://github.com/WilliamPeynichou/marsIA" target="_blank" rel="noopener noreferrer" className="block text-lg font-light hover:underline decoration-1 underline-offset-4 text-white/80">
                  {language === 'fr' ? 'Repo GitHub' : 'GitHub Repo'}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Content Sections */}
        <section ref={contentRef} className="max-w-7xl mx-auto px-4 md:px-12 space-y-48">
          
          {/* Section: Context */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-4">
              <h2 className="fade-up-content opacity-0 text-sm font-mono text-gray-400 uppercase tracking-[0.3em]">
                {language === 'fr' ? 'Focus design' : 'Design focus'}
              </h2>
            </div>
            <div className="md:col-span-8">
              <p className="fade-up-content opacity-0 text-2xl md:text-4xl font-light leading-tight text-gray-200">
                {language === 'fr'
                  ? "En tant que Lead Designer sur ce projet, ma mission était de définir l'identité visuelle d'un événement futuriste tout en gardant une accessibilité grand public."
                  : "As Lead Designer on this project, my mission was to define the visual identity of a futuristic event while maintaining mainstream accessibility."}
              </p>
              <div className="fade-up-content opacity-0 mt-12 space-y-6 text-gray-400 text-lg font-light leading-relaxed">
                <p>
                  {language === 'fr'
                    ? "L'esthétique de MarsIA joue sur les codes de la science-fiction et de la technologie, utilisant des contrastes forts et une typographie moderne pour évoquer l'innovation."
                    : "The aesthetics of MarsIA play with science fiction and technology codes, using strong contrasts and modern typography to evoke innovation."}
                </p>
              </div>
            </div>
          </div>

          {/* Section: Live Preview */}
          <div className="fade-up-content opacity-0">
             <div className="w-full aspect-video rounded-lg overflow-hidden border border-white/10 bg-gray-900">
                <iframe 
                  src="https://williampeynichou.github.io/marsIA/" 
                  className="w-full h-full"
                  title="MarsIA Preview"
                />
             </div>
             <div className="flex justify-center mt-4">
                <a 
                  href="https://williampeynichou.github.io/marsIA/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 rounded-full hover:bg-white hover:text-black transition-colors duration-300"
                >
                  {language === 'fr' ? 'Voir le site complet' : 'View Full Site'}
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                </a>
             </div>
          </div>

        </section>
        <Footer />
      </main>
    </div>
  )
}

export default MarsIA
