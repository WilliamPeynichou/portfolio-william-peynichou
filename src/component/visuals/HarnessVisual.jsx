import { useState } from 'react'
import { Check, X } from 'lucide-react'
import Visual from './Visual'

const TOOLS = [
  { name: 'read', fr: 'Lire le code', en: 'Read the code' },
  { name: 'web', fr: 'Chercher sur le web', en: 'Search the web' },
  { name: 'edit_file', fr: 'Modifier un fichier', en: 'Edit a file' },
  { name: 'bash', fr: 'Lancer les tests', en: 'Run the tests' },
]

export default function HarnessVisual({ fr }) {
  const [disabled, setDisabled] = useState(['web'])
  const toggle = name => setDisabled(list => (list.includes(name) ? list.filter(item => item !== name) : [...list, name]))

  return (
    <Visual caption={fr ? 'À essayer : chaque outil s’active ou se coupe, et l’agent ne voit que ceux qui restent.' : 'Try it: each tool can be turned on or off, and the agent only sees what is left.'}>
      <ul className="flex flex-col gap-2">
        {TOOLS.map((tool, i) => {
          const on = !disabled.includes(tool.name)
          return (
            <li key={tool.name} className="fade" style={{ '--d': i * 150 }}>
              <button
                role="switch"
                aria-checked={on}
                onClick={() => toggle(tool.name)}
                className="w-full grid grid-cols-[2.75rem_5.5rem_1fr_1.25rem] items-center gap-3 px-4 py-3 rounded-xl border border-white/10 bg-white/5 hover:border-white/40 text-left cursor-pointer transition-colors"
              >
                <span className={`flex w-9 h-5 p-0.5 rounded-full transition-colors duration-300 ${on ? 'bg-[#910aff]' : 'bg-white/20'}`}>
                  <span className={`w-4 h-4 rounded-full bg-white transition-transform duration-300 ${on ? 'translate-x-4' : ''}`} />
                </span>
                <span className="font-mono text-sm">{tool.name}</span>
                <span className={`text-sm transition-colors duration-300 ${on ? 'text-white' : 'text-gray-400 line-through'}`}>{tool[fr ? 'fr' : 'en']}</span>
                {on ? <Check size={16} aria-hidden="true" /> : <X size={16} aria-hidden="true" className="text-gray-400" />}
              </button>
            </li>
          )
        })}
      </ul>
    </Visual>
  )
}
