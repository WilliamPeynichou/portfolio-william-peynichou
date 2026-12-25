import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '@/context/useLanguage'
import { profile, skillGroups } from '@/data/profile'
import { projects } from '@/data/projects'

const PLACES = ['claake-code', 'rugby-injury-predict', 'fiscalia', 'at-ifit', 'road-network', 'commis', 'trouvetaboite', 'caisse-epargne', 'atelier', 'publication']
const SHORT_NAMES = {
  'caisse-epargne': { fr: 'Caisse d’Épargne', en: 'Caisse d’Épargne' },
  atelier: { fr: 'L’Atelier', en: 'L’Atelier' },
  publication: { fr: 'Étude Zenodo', en: 'Zenodo study' },
}

const place = (id, language) => {
  const project = projects.find(item => item.slug === id)
  return project
    ? { name: project.title, to: `/project/${id}` }
    : { name: SHORT_NAMES[id][language], to: `/#${id}` }
}

function Stacks() {
  const { language } = useLanguage()
  const fr = language === 'fr'
  const [selected, setSelected] = useState('Python')
  const label = skill => (typeof skill.name === 'string' ? skill.name : skill.name[language])
  const key = skill => (typeof skill.name === 'string' ? skill.name : skill.name.en)
  const active = skillGroups.flatMap(group => group.skills).find(skill => key(skill) === selected)

  return (
    <section id="competences" className="scroll-mt-10 py-24 md:py-32 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-light tracking-tight">{fr ? 'Compétences' : 'Skills'}</h2>
        <p className="mt-6 mb-16 max-w-xl text-lg md:text-xl font-light leading-relaxed text-gray-300">
          {fr ? 'Choisissez une compétence pour voir où je l’ai utilisée.' : 'Pick a skill to see where I used it.'}
        </p>

        <div className="flex flex-col-reverse lg:grid lg:grid-cols-[1fr_20rem] gap-10 lg:gap-20 items-start">
          <div className="w-full flex flex-col gap-10">
            {skillGroups.map(group => (
              <div key={group.title.en}>
                <h3 className="mb-4 text-gray-400">{group.title[language]}</h3>
                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map(skill => {
                    const on = key(skill) === selected
                    return (
                      <button
                        key={key(skill)}
                        onClick={() => setSelected(key(skill))}
                        onMouseEnter={() => setSelected(key(skill))}
                        aria-pressed={on}
                        className={`px-4 py-2 rounded-full border text-sm cursor-pointer transition-colors duration-300 ${on ? 'border-[#910aff] bg-[#910aff] text-white' : 'border-white/20 text-gray-300 hover:text-white'}`}
                      >
                        {label(skill)}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="sticky top-16 lg:top-28 z-10 w-full py-4 lg:py-0 bg-black">
            <p className="mb-3 lg:mb-5 text-gray-400" aria-live="polite">
              <span className="text-white">{label(active)}</span>{fr ? ', utilisé dans :' : ', used in:'}
            </p>
            <ul className="flex flex-wrap lg:flex-col gap-x-4 gap-y-1 lg:gap-y-2 text-lg lg:text-2xl font-light tracking-tight">
              {PLACES.map(id => {
                const { name, to } = place(id, language)
                const used = active.usedIn.includes(id)
                return (
                  <li key={id} className={used ? '' : 'hidden lg:block'}>
                    <Link
                      to={to}
                      tabIndex={used ? undefined : -1}
                      aria-hidden={!used}
                      className={`flex items-center gap-3 transition-all duration-300 ${used ? 'text-white hover:underline underline-offset-8' : 'text-white/40 pointer-events-none'}`}
                    >
                      <span className={`hidden lg:block w-2 h-2 rounded-full bg-[#910aff] transition-transform duration-300 ${used ? '' : 'scale-0'}`} />
                      {name}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <p className="mt-16 text-gray-400">
          {fr ? 'La liste complète est dans le ' : 'The full list is in the '}
          <a href={profile.cv[language]} download className="text-white underline underline-offset-4 hover:no-underline">CV (PDF)</a>.
        </p>
      </div>
    </section>
  )
}

export default Stacks
