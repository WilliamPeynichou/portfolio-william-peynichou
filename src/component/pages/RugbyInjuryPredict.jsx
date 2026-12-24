import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useLanguage } from '@/context/useLanguage'
import { projects } from '@/data/projects'
import Footer from '@/component/layout/footer'
import Header from '@/component/layout/header'
import ProjectOpener from '@/component/ProjectOpener'
import ImageModal from '@/component/ImageModal'

function RugbyInjuryPredict() {
  const { language } = useLanguage()
  const navigate = useNavigate()
  const [selectedImage, setSelectedImage] = useState(null)
  const fr = language === 'fr'

  const project = projects.find(p => p.slug === 'rugby-injury-predict')

  useEffect(() => {
    if (!project) navigate('/')
  }, [project, navigate])

  if (!project) return null

  const num = (n, digits = 4) => n.toLocaleString(fr ? 'fr-FR' : 'en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })

  const stats = [
    { value: '53 000', label: fr ? 'lignes joueur-match' : 'player-match rows' },
    { value: '1 034', label: fr ? 'joueurs, 3 saisons' : 'players, 3 seasons' },
    { value: '395', label: fr ? 'blessures reconstruites' : 'reconstructed injuries' },
    { value: '464', label: fr ? 'tests, 34 modèles dbt' : 'tests, 34 dbt models' },
  ]

  const pipeline = fr
    ? [
        { k: 'Collecte', v: "Client HTTP poli : autorisation par source, limite de débit, robots.txt, cache. Chaque réponse est écrite telle quelle dans un lac immuable (SHA-256)." },
        { k: 'Entrepôt', v: "Parseurs purs bytes → Pydantic, quarantaine des pages inattendues, schéma en étoile DuckDB + dbt avec tests génériques et métier." },
        { k: 'Entités', v: "Un joueur, plusieurs graphies : rapprochement probabiliste (Splink) avec revue humaine, puis pseudonyme HMAC-SHA256." },
        { k: 'Label', v: "Aucune vérité terrain : blessure = titulaire sorti tôt puis absent 2 matchs au moins, avec score de confiance." },
        { k: 'Anti-fuite', v: "Features figées à as_of_ts, oracle Python indépendant, test de mutation, registre de colonnes interdites." },
        { k: 'Mise en prod', v: "Export k-anonyme (cellules < 10 joueurs supprimées), API FastAPI en lecture seule, tableau de bord Next.js." },
      ]
    : [
        { k: 'Collection', v: 'Polite HTTP client: per-source authorization, rate limit, robots.txt, cache. Every response is stored as-is in an immutable lake (SHA-256).' },
        { k: 'Warehouse', v: 'Pure parsers bytes → Pydantic, quarantine for unexpected pages, DuckDB + dbt star schema with generic and business tests.' },
        { k: 'Entities', v: 'One player, several spellings: probabilistic matching (Splink) with human review, then an HMAC-SHA256 pseudonym.' },
        { k: 'Label', v: 'No ground truth: injury = a starter leaving early then missing at least 2 matches, with a confidence score.' },
        { k: 'Leak-proof', v: 'Features frozen at as_of_ts, independent Python oracle, mutation test, registry of forbidden columns.' },
        { k: 'Serving', v: 'K-anonymous export (cells under 10 players removed), read-only FastAPI API, Next.js dashboard.' },
      ]

  const models = [
    { name: fr ? 'M0 · taux par poste (référence)' : 'M0 · rate by position (baseline)', logloss: 0.1197, auc: 0.56, slope: 0.77 },
    { name: 'M1 · hazard', logloss: 0.1199, auc: 0.62, slope: 0.56 },
    { name: fr ? 'M3 · gradient boosting' : 'M3 · gradient boosting', logloss: 0.1223, auc: 0.60, slope: 0.32 },
    { name: fr ? 'M2 · hiérarchique avec IPW' : 'M2 · hierarchical with IPW', logloss: 0.1210, auc: 0.62, slope: 0.52 },
    { name: fr ? 'M2 · hiérarchique sans IPW' : 'M2 · hierarchical without IPW', logloss: 0.1160, auc: 0.65, slope: 0.88, best: true },
  ]

  const honest = fr
    ? [
        "L'incidence par poste est le résultat fiable : stable d'une saison à l'autre, de 14 / 1 000 h (talonneur) à 32 / 1 000 h (demi d'ouverture).",
        "Le modèle prédit peu : M2 sans IPW est le seul à battre la référence, mais l'écart est dans le bruit (intervalles de Brier qui se recouvrent), sur un seul test.",
        "Aucun effet de l'enchaînement des matchs n'est établi : « pas assez de données pour le voir », pas « pas d'effet ».",
        "Le label n'est pas validé à la main et ne voit que les titulaires sortis avant la 60e minute.",
      ]
    : [
        'Incidence by position is the reliable result: stable season to season, from 14 / 1,000 h (hooker) to 32 / 1,000 h (fly-half).',
        'The model predicts little: M2 without IPW is the only one to beat the baseline, but the gap is within noise (overlapping Brier intervals), on a single test.',
        'No effect of consecutive matches is established: "not enough data to see it", not "no effect".',
        'The label is not hand-validated and only sees starters leaving before the 60th minute.',
      ]

  const lessons = fr
    ? [
        { k: "Fuite par l'exposition", v: "Un modèle libre sur les minutes jouées atteignait 0,90 d'AUC : un joueur blessé sort tôt. Une alerte automatique (AUC > 0,75) l'a signalé ; l'exposition est désormais contrainte." },
        { k: 'Minutes ≠ exposition', v: "Aucune blessure au-delà de 60 minutes car le label exige une sortie précoce : les modèles Poisson avec offset en minutes étaient faux par construction. Le périmètre est restreint aux titularisations." },
      ]
    : [
        { k: 'Exposure leakage', v: 'A model free on minutes played reached 0.90 AUC: an injured player leaves early. An automatic alert (AUC > 0.75) flagged it; exposure is now constrained.' },
        { k: 'Minutes ≠ exposure', v: 'No injury beyond 60 minutes because the label requires an early exit: Poisson models with a minutes offset were wrong by construction. Scope is now restricted to starts.' },
      ]

  const skills = fr
    ? [
        { k: 'Data engineering', v: 'Collecte rejouable, lac brut immuable, entrepôt dbt, orchestration Dagster' },
        { k: 'Qualité des données', v: "Résolution d'entités, tests dbt, quarantaine, version de dataset par hash" },
        { k: 'Modélisation', v: 'Poisson, hazard, bayésien hiérarchique (PyMC), gradient boosting calibré' },
        { k: 'Évaluation', v: 'Découpage par saison, calibration, Brier, bootstrap par joueur, diagnostics MCMC' },
        { k: 'MLOps', v: 'MLflow, artefacts versionnés, promotion humaine explicite, CI' },
        { k: 'Conformité', v: 'Minimisation, pseudonymisation HMAC, export k-anonyme, garde-fous testés' },
      ]
    : [
        { k: 'Data engineering', v: 'Replayable collection, immutable raw lake, dbt warehouse, Dagster orchestration' },
        { k: 'Data quality', v: 'Entity resolution, dbt tests, quarantine, hash-versioned dataset' },
        { k: 'Modeling', v: 'Poisson, hazard, hierarchical Bayesian (PyMC), calibrated gradient boosting' },
        { k: 'Evaluation', v: 'Season-based split, calibration, Brier, player bootstrap, MCMC diagnostics' },
        { k: 'MLOps', v: 'MLflow, versioned artifacts, explicit human promotion, CI' },
        { k: 'Compliance', v: 'Minimization, HMAC pseudonymization, k-anonymous export, tested guardrails' },
      ]

  return (
    <div className="relative font-sans text-white bg-black">
      <Header />

      <ProjectOpener title="RUGBYINJURYPREDICT" subtitle={fr ? 'Data science · risque de blessure par poste en Top 14' : 'Data science · injury risk by position in the Top 14'} />

      <div className="relative z-10 mt-[100vh]">
        <div className="min-h-screen rounded-t-[3rem] bg-black pt-20 pb-20">
          <div role="main" className="max-w-7xl mx-auto px-4 md:px-12">

            <div className="mb-12">
              <Link to="/#projets" className="inline-flex items-center text-sm font-mono text-gray-400 hover:text-white transition-colors">
                {fr ? '← Retour' : '← Back'}
              </Link>
            </div>

            <div className="mb-16">
              <h1 className="text-4xl md:text-8xl font-light tracking-tight mb-4 break-words">{project.title}</h1>
              <p className="text-xl md:text-2xl text-gray-400 font-light">{project.type}</p>
            </div>

            {/* Chiffres clés */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
              {stats.map(s => (
                <div key={s.label} className="flex flex-col gap-2 p-6 rounded-2xl border border-white/10 bg-white/5">
                  <p className="text-3xl md:text-4xl font-light">{s.value}</p>
                  <p className="text-xs text-gray-400 font-mono uppercase tracking-widest">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Info grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">
              <div className="md:col-span-4 space-y-8">
                <div>
                  <h2 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-2">{fr ? 'Année' : 'Year'}</h2>
                  <p className="text-lg">{project.year}</p>
                </div>
                <div>
                  <h2 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-2">{fr ? 'Statut' : 'Status'}</h2>
                  <p className="text-lg">{fr ? "Étude de data science, à vocation d'évoluer en outil prédictif" : 'Data science study, meant to grow into a predictive tool'}</p>
                </div>
                <div>
                  <h2 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-2">Technologies</h2>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map(tech => (
                      <span key={tech} className="px-3 py-1 bg-white/10 rounded-full text-sm">{tech}</span>
                    ))}
                  </div>
                </div>
                <a href={project.githubLink} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 hover:border-white hover:bg-white/5 transition-all text-sm font-mono w-fit">
                  ↗ GitHub
                </a>
              </div>
              <div className="md:col-span-8">
                <h2 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-6">{fr ? 'À propos' : 'About'}</h2>
                <p className="text-gray-300 leading-relaxed text-xl font-light whitespace-pre-line">
                  {project.description[language] || project.description.en}
                </p>
              </div>
            </div>

            {/* Pipeline */}
            <div className="mb-24">
              <h2 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-2">
                {fr ? 'Pipeline de bout en bout' : 'End-to-end pipeline'}
              </h2>
              <p className="text-gray-400 font-mono text-xs mb-10">
                {fr ? 'Chaque couche est rejouable : re-parse depuis le lac brut, reconstruction depuis le staging, réentraînement depuis une table ML versionnée par hash'
                  : 'Every layer is replayable: re-parse from the raw lake, rebuild from staging, retrain from a hash-versioned ML table'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {pipeline.map(item => (
                  <div key={item.k} className="flex flex-col gap-3 p-6 rounded-2xl border border-white/10 bg-white/5">
                    <p className="text-sm font-semibold text-white">{item.k}</p>
                    <p className="text-xs text-gray-400 font-mono leading-relaxed">{item.v}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Résultats */}
            <div className="mb-24">
              <h2 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-2">
                {fr ? 'Résultats et limites honnêtes' : 'Results and honest limits'}
              </h2>
              <p className="text-gray-400 font-mono text-xs mb-10">
                {fr ? 'Test sur la saison 2024-2025 : 5 155 titularisations, 134 blessures · validation par saison uniquement'
                  : 'Test on the 2024-2025 season: 5,155 starts, 134 injuries · season-based validation only'}
              </p>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 overflow-x-auto mb-10">
                <table className="w-full text-sm font-mono">
                  <thead>
                    <tr className="text-gray-400 text-left">
                      <th className="py-2 pr-4 font-normal">{fr ? 'Modèle' : 'Model'}</th>
                      <th className="py-2 pr-4 font-normal">Log-loss</th>
                      <th className="py-2 pr-4 font-normal">AUC</th>
                      <th className="py-2 font-normal">{fr ? 'Pente de calibration' : 'Calibration slope'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {models.map(m => (
                      <tr key={m.name} className={`border-t border-white/10 ${m.best ? 'text-green-400' : 'text-gray-300'}`}>
                        <td className="py-3 pr-4">{m.name}</td>
                        <td className="py-3 pr-4">{num(m.logloss)}</td>
                        <td className="py-3 pr-4">{num(m.auc, 2)}</td>
                        <td className="py-3">{num(m.slope, 2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {honest.map(text => (
                  <li key={text} className="p-6 rounded-2xl border border-white/10 bg-white/5 text-sm text-gray-400 leading-relaxed">
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            {/* Erreurs */}
            <div className="mb-24">
              <h2 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-2">
                {fr ? 'Ce que j’ai appris des erreurs' : 'What I learned from mistakes'}
              </h2>
              <p className="text-gray-400 font-mono text-xs mb-10">
                {fr ? 'Deux erreurs de méthode trouvées par des vérifications systématiques, corrigées et documentées'
                  : 'Two methodology errors caught by systematic checks, fixed and documented'}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {lessons.map(item => (
                  <div key={item.k} className="flex flex-col gap-3 p-6 rounded-2xl border border-white/10 bg-white/5">
                    <p className="text-sm font-semibold text-white">{item.k}</p>
                    <p className="text-xs text-gray-400 font-mono leading-relaxed">{item.v}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Gallery */}
            <div className="mb-24">
              <h2 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-8">{fr ? 'Tableau de bord et méthodologie' : 'Dashboard and methodology'}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.gallery.map((img, i) => (
                  <button key={i} type="button" onClick={() => setSelectedImage(img)}
                    className="rounded-xl overflow-hidden border border-white/10 bg-white hover:border-white/40 transition-colors cursor-zoom-in aspect-[4/3]">
                    <img src={img} alt={`RugbyInjuryPredict ${i + 1}`} loading="lazy" className="w-full h-full object-cover object-top" />
                  </button>
                ))}
              </div>
            </div>

            {/* Compétences */}
            <div className="mb-24">
              <h2 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-8">{fr ? 'Ce que ce projet démontre' : 'What this project demonstrates'}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {skills.map(q => (
                  <div key={q.k} className="flex flex-col gap-3 p-6 rounded-2xl border border-white/10 bg-white/5">
                    <p className="text-sm font-semibold text-white font-mono">{q.k}</p>
                    <p className="text-xs text-gray-400 font-mono leading-relaxed">{q.v}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
          <Footer />
        </div>
      </div>

      <ImageModal
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        imageSrc={selectedImage}
        altText="RugbyInjuryPredict"
      />
    </div>
  )
}

export default RugbyInjuryPredict
