import { useLanguage } from '@/context/useLanguage'
import { profile } from '@/data/profile'

function Experience({ item }) {
  return (
    <li id={item.id} className="relative scroll-mt-28 pl-10 md:pl-0 md:grid md:grid-cols-[13rem_1fr] md:gap-24">
      <span aria-hidden="true" className="timeline-dot absolute left-0 md:left-[16rem] top-2.5 w-4 h-4 -translate-x-1/2 rounded-full border-2 border-[#910aff] bg-[#910aff]" />
      <p className="text-gray-400 tabular-nums md:text-right md:pt-1.5">{item.period}</p>
      <div className="reveal mt-2 md:mt-0">
        <h3 className="text-2xl md:text-4xl font-light tracking-tight">
          {item.link
            ? <a href={item.link} target="_blank" rel="noopener noreferrer" className="underline decoration-white/30 underline-offset-8 hover:decoration-white transition-colors">{item.role}</a>
            : item.role}
        </h3>
        <p className="mt-2 text-lg font-light text-gray-400">{item.place}</p>
        <ul className="mt-6 max-w-2xl flex flex-col gap-3 font-light leading-relaxed text-gray-300">
          {item.points.map(point => <li key={point}>{point}</li>)}
        </ul>
      </div>
    </li>
  )
}

export default function ExperienceSection() {
  const { language } = useLanguage()
  const fr = language === 'fr'
  const { experiences, education } = profile[language]

  return (
    <section id="experience" className="scroll-mt-10 py-24 md:py-32 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-16">{fr ? 'Parcours' : 'Experience'}</h2>

        <div className="relative ml-2 md:ml-0">
          <span aria-hidden="true" className="absolute left-0 md:left-[16rem] top-3 bottom-0 w-px bg-white/20" />
          <span aria-hidden="true" className="timeline-line absolute left-0 md:left-[16rem] top-3 bottom-0 w-px bg-[#910aff]" />
          <ol className="flex flex-col gap-16 md:gap-24">
            {experiences.map(item => <Experience key={item.id} item={item} />)}
          </ol>
        </div>

        <h2 className="mt-28 mb-8 text-3xl md:text-4xl font-light tracking-tight">{fr ? 'Formation' : 'Education'}</h2>
        <ul className="border-b border-white/20">
          {education.map(item => (
            <li key={item.title} className="reveal border-t border-white/20 py-6 grid md:grid-cols-[13rem_1fr_auto] gap-1 md:gap-24 md:items-baseline">
              <span className="text-gray-400 tabular-nums md:text-right">{item.period}</span>
              <span className="text-xl md:text-2xl font-light tracking-tight">{item.title}</span>
              <span className="text-gray-400">{item.place}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
