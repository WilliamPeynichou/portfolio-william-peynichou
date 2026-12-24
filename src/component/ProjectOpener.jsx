import { ArrowDown } from 'lucide-react'

// Écran d'ouverture des pages projet. Décoratif : le vrai titre de la page est dans le contenu.
export default function ProjectOpener({ title, subtitle, size = 'text-4xl md:text-8xl', titleClassName = '', children }) {
  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 overflow-hidden bg-black">
      {children}
      <div className={`opener-title absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center ${titleClassName}`}>
        <p className={`${size} font-bold tracking-tighter leading-none`} style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>{title}</p>
        <p className="mt-4 text-xl md:text-2xl font-light text-white/70">{subtitle}</p>
      </div>
      <ArrowDown size={32} className="opener-title absolute z-20 bottom-10 left-1/2 -translate-x-1/2 text-white/80" />
    </div>
  )
}
