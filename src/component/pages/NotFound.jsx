import { Link } from 'react-router-dom'
import { useLanguage } from '@/context/useLanguage'
import Header from '@/component/layout/header'
import Footer from '@/component/layout/footer'

export default function NotFound() {
  const { language } = useLanguage()
  const fr = language === 'fr'

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <Header />
      <main className="pt-40 pb-24 px-4 md:px-12 max-w-7xl mx-auto flex flex-col items-start gap-8">
        <h1 className="text-5xl md:text-8xl font-light tracking-tighter">
          {fr ? 'Cette page n’existe pas' : 'This page doesn’t exist'}
        </h1>
        <p className="text-xl text-gray-400 font-light max-w-2xl">
          {fr ? 'Le lien est peut-être ancien. Les projets sont sur la page d’accueil.' : 'The link may be old. The projects are on the home page.'}
        </p>
        <Link to="/#projets" className="px-8 py-4 rounded-full bg-white text-black font-medium hover:bg-gray-200 transition-colors">
          {fr ? 'Voir les projets' : 'View projects'}
        </Link>
      </main>
      <Footer />
    </div>
  )
}
