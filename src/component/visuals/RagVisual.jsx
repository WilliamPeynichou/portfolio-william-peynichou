import Visual from './Visual'

const COLUMNS = 14
const DOCUMENTS = Array.from({ length: COLUMNS * 4 }, (_, i) => i)
const FOUND = [17, 36, 24] // passages retrouvés
const RATES = { fr: ['20 %', '10 %', '5,5 %', '2,1 %'], en: ['20%', '10%', '5.5%', '2.1%'] }

const documentX = i => 12 + (i % COLUMNS) * 21.4
const documentY = i => 50 + Math.floor(i / COLUMNS) * 21

export default function RagVisual({ fr }) {
  return (
    <Visual caption={fr ? 'La question, les passages retrouvés dans la base documentaire, puis la réponse.' : 'The question, the passages found in the document base, then the answer.'}>
      <svg viewBox="0 0 320 200" className="w-full" role="img" aria-label={fr ? 'Fiscalia retrouve trois passages utiles puis répond : les taux de TVA sont 20, 10, 5,5 et 2,1 %' : 'Fiscalia finds three relevant passages, then answers: VAT rates are 20, 10, 5.5 and 2.1%'}>
        <g className="fade">
          <rect x="12" y="6" width="252" height="28" rx="14" fill="white" fillOpacity="0.1" />
          <text x="26" y="24.5" fontSize="12.5" fill="white">{fr ? 'Quels sont les taux de TVA en France ?' : 'What are the VAT rates in France?'}</text>
        </g>
        {DOCUMENTS.map(i => (
          <g key={i} className="pop" style={{ '--d': 400 + (i % COLUMNS) * 45 }}>
            <rect
              x={documentX(i)} y={documentY(i)} width="15" height="17" rx="2"
              fill="#374151"
              className={FOUND.includes(i) ? 'lit' : undefined}
              style={{ '--d': 1300 + FOUND.indexOf(i) * 200 }}
            />
          </g>
        ))}
        {FOUND.map((i, n) => (
          <path
            key={i}
            d={`M${documentX(i) + 7.5} ${documentY(i) + 17} C${documentX(i) + 7.5} 146 160 132 160 160`}
            pathLength="1" fill="none" stroke="var(--accent-purple)" strokeWidth="1.5"
            className="draw" style={{ '--d': 1900 + n * 150, '--t': 500 }}
          />
        ))}
        {RATES[fr ? 'fr' : 'en'].map((rate, i) => (
          <g key={rate} className="fade" style={{ '--d': 2600 + i * 120 }}>
            <rect x={36 + i * 64} y="162" width="56" height="30" rx="15" fill="none" stroke="white" strokeOpacity="0.5" />
            <text x={64 + i * 64} y="181.5" textAnchor="middle" fontSize="13" fill="white">{rate}</text>
          </g>
        ))}
      </svg>
    </Visual>
  )
}
