import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '@/context/useLanguage'

const links = [
  { to: '/#projets', fr: 'Projets', en: 'Projects' },
  { to: '/vision', fr: 'Vision', en: 'Vision', marked: true },
  { to: '/#experience', fr: 'Parcours', en: 'Experience' },
  { to: '/#about', fr: 'CV', en: 'CV' },
  { to: '/#veille', fr: 'Veille', en: 'Insights' },
]

// Point violet : la page à ne pas manquer.
const Mark = () => <span aria-hidden="true" className="mr-2 size-1.5 rounded-full bg-[#9a28ff]" />

function Header() {
  const { language, toggleLanguage, t } = useLanguage()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const fr = language === 'fr'
  const closeMenu = () => setIsMenuOpen(false)

  const languageButton = (
    <button
      onClick={toggleLanguage}
      aria-label={fr ? 'FR, switch to English' : 'EN, passer en français'}
      className="cursor-pointer px-3 py-1 rounded-full border border-white/50 hover:border-white hover:bg-white/10 transition-colors font-mono text-xs"
    >
      {language.toUpperCase()}
    </button>
  )

  return (
    <>
      {/* 99 % : sous un en-tête opaque, Chrome peut rogner un canvas qui défile et laisser un trou. */}
      <header className="site-header fixed top-0 left-0 w-full z-50 bg-black/99 border-b border-white/10 text-white px-4 md:px-8 py-4 flex justify-between items-center">
        <Link to="/" onClick={closeMenu} className="text-xl font-bold tracking-tight">
          William
        </Link>

        <nav aria-label={fr ? 'Navigation principale' : 'Main navigation'} className="hidden md:flex items-center gap-1 lg:gap-3 text-sm uppercase tracking-wide">
          {links.map(link => (
            <Link key={link.to} to={link.to} className="flex items-center px-3 py-2 hover:text-gray-400 transition-colors">
              {link.marked && <Mark />}
              {link[language]}
            </Link>
          ))}
          {languageButton}
          <Link to="/contact" className="ml-2 px-6 py-2 rounded-full border border-white hover:bg-white hover:text-black transition-colors duration-300">
            {t('header.contact')}
          </Link>
        </nav>

        <div className="flex md:hidden items-center gap-3 min-[360px]:gap-4">
          {/* Toujours à un seul geste, sans ouvrir le menu. */}
          <Link to="/vision" onClick={closeMenu} className="flex items-center py-2 text-sm">
            <Mark />
            Vision
          </Link>
          {languageButton}
          <button
            onClick={() => setIsMenuOpen(open => !open)}
            aria-label="Menu"
            aria-expanded={isMenuOpen}
            aria-controls="menu-mobile"
            className="p-2"
          >
            <span className={`block w-6 h-0.5 bg-white mb-1.5 transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white mb-1.5 transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </header>

      <nav
        id="menu-mobile"
        aria-label={fr ? 'Menu mobile' : 'Mobile menu'}
        inert={!isMenuOpen}
        className={`fixed inset-0 bg-black z-40 transition-transform duration-500 ease-in-out md:hidden ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 text-2xl font-light text-white">
          {links.map(link => (
            <Link key={link.to} to={link.to} onClick={closeMenu} className="hover:text-gray-400">
              {link[language]}
            </Link>
          ))}
          <Link to="/photography" onClick={closeMenu} className="hover:text-gray-400 text-lg text-gray-300">
            {fr ? 'Photographie' : 'Photography'}
          </Link>
          <Link to="/archives" onClick={closeMenu} className="hover:text-gray-400 text-lg text-gray-300">
            Archives
          </Link>
          <Link to="/contact" onClick={closeMenu} className="mt-4 px-8 py-3 rounded-full border border-white hover:bg-white hover:text-black transition-colors duration-300 text-xl">
            {t('header.contact')}
          </Link>
        </div>
      </nav>
    </>
  )
}

export default Header
