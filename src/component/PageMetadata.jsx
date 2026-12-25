import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLanguage } from '@/context/useLanguage'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { workflows } from '@/data/workflows'

const ORIGIN = 'https://williampeynichou.fr'

const sectionPages = {
  '/vision': { fr: ['Ma vision de l’ingénierie', 'La création est sûrement la compétence la plus importante de notre ère. Être un bon ingénieur demande d’être plus proche de l’humain que de la machine.'], en: ['My vision of engineering', 'Creation is surely the most important skill of our time. Being a good engineer means being closer to people than to the machine.'] },
  '/contact': { fr: ['Contact', 'Une idée de projet ? Contactez William Peynichou.'], en: ['Contact', 'Have a project in mind? Contact William Peynichou.'] },
  '/photography': { fr: ['Photographie', 'Galerie photo de William Peynichou.'], en: ['Photography', 'Photography gallery by William Peynichou.'] },
  '/veille': { fr: ['Veille & recommandations', 'Les créateurs, comptes, sites et outils que je suis sur le développement et l’IA.'], en: ['Insights & recommendations', 'The creators, accounts, sites and tools I follow on development and AI.'] },
  '/archives': { fr: ['Archives', 'Projets full stack et front-end de William Peynichou.'], en: ['Archives', 'Full stack and front-end projects by William Peynichou.'] },
}

function setMeta(selector, attributes, content) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value))
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

// Titre et balises lors de la navigation. Au premier chargement, ils viennent du pré-rendu.
export default function PageMetadata() {
  const { pathname } = useLocation()
  const { language } = useLanguage()

  useEffect(() => {
    const project = projects.find(item => pathname === `/project/${item.slug}`)
    const workflow = workflows.find(item => pathname === `/workflow/${item.slug}`)
    const section = sectionPages[pathname]
    const title = project?.title || workflow?.title || section?.[language]?.[0]
      || (language === 'fr' ? 'Page introuvable' : 'Page not found')
    const description = project?.description?.[language]?.split('\n')[0]
      || section?.[language]?.[1]
      || workflow?.summary[language]
      || profile[language].metaDescription
    const url = `${ORIGIN}${pathname === '/' ? '/' : pathname}`
    const fullTitle = pathname === '/'
      ? `${profile.name} | ${profile[language].title} | Portfolio`
      : `${title} | ${profile.name}`

    document.title = fullTitle
    document.documentElement.lang = language
    setMeta('meta[name="description"]', { name: 'description' }, description)
    setMeta('meta[property="og:title"]', { property: 'og:title' }, fullTitle)
    setMeta('meta[property="og:description"]', { property: 'og:description' }, description)
    setMeta('meta[property="og:url"]', { property: 'og:url' }, url)
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, fullTitle)
    setMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, description)
    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url
  }, [pathname, language])

  return null
}
