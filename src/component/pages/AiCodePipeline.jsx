import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useLanguage } from '@/context/useLanguage'
import { workflows } from '@/data/workflows'
import Footer from '@/component/layout/footer'
import Header from '@/component/layout/header'
import ProjectOpener from '@/component/ProjectOpener'

function AiCodePipeline() {
  const { language } = useLanguage()
  const navigate = useNavigate()

  const workflow = workflows.find(w => w.slug === 'ai-code-pipeline')

  useEffect(() => {
    if (!workflow) navigate('/')
  }, [workflow, navigate])

  if (!workflow) return null

  return (
    <div className="relative font-sans text-white bg-black">
      <Header />

      {/* Hero */}
      <ProjectOpener title="AI CODE PIPELINE" subtitle="AI Pipeline / Developer Tool" size="text-6xl md:text-[10rem]" />

      <div className="relative z-10 mt-[100vh]">
        <div className="min-h-screen rounded-t-[3rem] bg-black pt-20 pb-20">
          <div role="main" className="max-w-7xl mx-auto px-4 md:px-12">

            <div className="mb-12">
              <Link to="/" className="inline-flex items-center text-sm font-mono text-gray-400 hover:text-white transition-colors">
                ← {language === 'fr' ? 'Retour' : 'Back'}
              </Link>
            </div>

            <div className="mb-16">
              <h1 className="text-4xl md:text-8xl font-light tracking-tight mb-6">{workflow.title}</h1>
              <p className="text-xl md:text-2xl text-gray-400 font-light max-w-2xl">{workflow.type}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">
              <div className="md:col-span-4 space-y-8">
                <div>
                  <h2 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-2">
                    {language === 'fr' ? 'Année' : 'Year'}
                  </h2>
                  <p className="text-lg">{workflow.year}</p>
                </div>

                <div>
                  <h2 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-2">Technologies</h2>
                  <div className="flex flex-wrap gap-2">
                    {workflow.technologies?.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-white/10 rounded-full text-sm">{tech}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-2">GitHub</h2>
                  <a
                    href={workflow.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm font-mono underline underline-offset-4"
                  >
                    {language === 'fr' ? 'Voir le repo →' : 'View repo →'}
                  </a>
                </div>
              </div>

              <div className="md:col-span-8">
                <h2 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-6">
                  {language === 'fr' ? 'À propos' : 'About'}
                </h2>
                <p className="text-gray-300 leading-relaxed text-xl font-light whitespace-pre-line">
                  {workflow.description?.[language] || workflow.description?.['en']}
                </p>
              </div>
            </div>
          </div>
          <Footer />
        </div>
      </div>
    </div>
  )
}

export default AiCodePipeline
