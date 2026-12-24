import { useLanguage } from '@/context/useLanguage'

// Ce qu'est le projet, en deux mots : logiciel, agent IA, machine learning, site…
export default function ProjectType({ item }) {
  const { language } = useLanguage()

  return <span className="inline-block rounded-full border border-white/40 px-3 py-1 font-sans text-sm text-white">{item.type[language]}</span>
}
