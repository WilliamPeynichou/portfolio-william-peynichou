import { useState } from 'react'
import { Download } from 'lucide-react'
import { useLanguage } from '@/context/useLanguage'
import ImageModal from '@/component/ImageModal'
import { profile } from '@/data/profile'
import profileImage from '@/assets/profile.webp'

const resumes = [
  { language: 'fr', label: 'CV en français' },
  { language: 'en', label: 'Resume in English' },
]

function ProfileSection() {
  const { language } = useLanguage()
  const [isPhotoOpen, setIsPhotoOpen] = useState(false)
  const fr = language === 'fr'
  const t = profile[language]
  // Le CV dans la langue de la page est proposé en premier.
  const sorted = [...resumes].sort(a => (a.language === language ? -1 : 1))

  return (
    <section id="about" className="scroll-mt-10 py-24 md:py-32 px-4 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        <button
          onClick={() => setIsPhotoOpen(true)}
          aria-label={fr ? 'Agrandir la photo' : 'Enlarge the photo'}
          className="relative aspect-[3/4] w-full max-w-md mx-auto lg:mx-0 bg-gray-900 rounded-lg overflow-hidden group cursor-zoom-in"
        >
          <img
            src={profileImage}
            alt="William Peynichou"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </button>

        <div className="flex flex-col gap-10">
          <h2 className="text-5xl md:text-7xl font-light tracking-tighter">{fr ? 'Profil' : 'Profile'}</h2>
          <div className="flex flex-col gap-5 max-w-xl text-lg md:text-xl font-light leading-relaxed text-gray-300">
            {t.summary.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <dl className="grid sm:grid-cols-[8rem_1fr] gap-x-6 gap-y-1 sm:gap-y-3 font-light">
            <dt className="text-gray-400">{fr ? 'Langues' : 'Languages'}</dt>
            <dd className="mb-3 sm:mb-0">{t.languages}</dd>
            <dt className="text-gray-400">{fr ? 'Intérêts' : 'Interests'}</dt>
            <dd>{t.interests}</dd>
          </dl>

          <div className="flex flex-col sm:flex-row gap-4">
            {sorted.map((resume, i) => (
              <a
                key={resume.language}
                href={profile.cv[resume.language]}
                download
                hrefLang={resume.language}
                className={`px-6 py-4 rounded-full font-medium transition-colors inline-flex items-center justify-center gap-2 ${i === 0 ? 'bg-white text-black hover:bg-gray-200' : 'border border-white/30 hover:border-white'}`}
              >
                <Download size={18} aria-hidden="true" />
                {resume.label}
              </a>
            ))}
          </div>
          <p className="-mt-5 text-sm text-gray-400">PDF, 2 pages</p>
        </div>
      </div>

      <ImageModal isOpen={isPhotoOpen} onClose={() => setIsPhotoOpen(false)} imageSrc={profileImage} altText="William Peynichou" />
    </section>
  )
}

export default ProfileSection
