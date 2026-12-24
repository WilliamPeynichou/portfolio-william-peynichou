import ScreenLoginAtIfit from '@/assets/ScreenLoginAt-Ifit.webp'
import HomeAtIfit from '@/assets/HomeAt-Ifit.webp'
import FormAddWeightAtIfit from '@/assets/FormAddWeightAt-Ifit.webp'
import GraphiqueWeightAtIfit from '@/assets/GraphiqueWeightAt-Ifit.webp'
import N8nAtIfit from '@/assets/8nAt-Ifit.webp'
import FiscaliaInterface from '@/assets/Fiscalia-interface.png'
import FiscaliaResponse from '@/assets/Fiscalia-response.png'
import ClaakeCodePoster from '@/assets/ClaakeCodePoster.webp'
import ClaakeCodePreview from '@/assets/ClaakeCodePreview.webp'
import RoadNetworkReseau from '@/assets/RoadNetwork-reseau.webp'
import RoadNetworkApprentissage from '@/assets/RoadNetwork-apprentissage.webp'
import RoadNetworkComparaison from '@/assets/RoadNetwork-comparaison.webp'
import RugbyInjuryDashboard from '@/assets/RugbyInjury-dashboard.webp'
import RugbyInjuryMethodologie from '@/assets/RugbyInjury-methodologie.webp'

// Projets mis en avant, dans l'ordre d'affichage : ceux du CV d'abord.
const featuredOrder = [
  'claake-code',
  'rugby-injury-predict',
  'fiscalia',
  'at-ifit',
  'road-network',
  'commis',
]

// Projets full stack / front, relégués dans les archives.
const archivedOrder = [
  'trouvetaboite',
  'portfolio',
  'mars-ia',
]

const projectOrder = [...featuredOrder, ...archivedOrder]

export const projects = [
  {
    id: 8,
    slug: 'claake-code',
    summary: {
      fr: 'Un IDE de bureau open source où l’on décide de ce que l’agent IA a le droit de faire, avec 7 fournisseurs de modèles.',
      en: 'An open-source desktop IDE where you decide what the AI agent is allowed to do, across 7 model providers.',
    },
    proof: {
      fr: { value: '100+', label: 'versions publiées pour macOS, Windows et Linux' },
      en: { value: '100+', label: 'releases for macOS, Windows and Linux' },
    },
    title: "Claake Code",
    type: { fr: 'Logiciel · agents IA', en: 'Software · AI agents' },
    year: "2026",
    image: ClaakeCodePoster,
    description: {
      fr: "Claake Code est un IDE desktop open source (MIT) pour coder avec des agents IA — en gardant la main sur tout le harness de l'agent. Chaque outil peut être activé, désactivé ou réécrit, chaque provider est branchable, et l'agent ne voit que la surface que tu lui laisses.\n\nLe projet est parti d'un fork de Sinew, puis a été entièrement rebrandé et étendu : 4 modes (Act, Ask en lecture seule, Goal, Plan) avec un modèle et un prompt éditable par mode, sous-agents et swarms avec tableau de tâches partagé, serveurs MCP, skills en Markdown (34 embarquées, plus la gestion de dépôts Git), sources de bases de données sécurisées (lecture seule, limite de lignes, confirmation des opérations destructives), rollback par checkpoints, compaction et nettoyage de contexte, éditeur Monaco et terminal xterm.\n\nLa v0.2 ajoute Claaky, un compagnon desktop toujours au premier plan qui réagit en temps réel à l'état de l'agent, avec sa salle 3D animée dans l'IDE ; un chat RLM (moteur Prime Agent avec noyau Python persistant, expérimental sur macOS) ; un benchmark des modèles (usage mesuré, estimations de coût configurables), un panneau de quota Anthropic et de nouveaux modèles (Kimi 3.1 Pro, Mistral Large 4).\n\nMulti-provider sur la même boucle d'agent : Anthropic, OpenAI, Google, Kimi, Mistral, xAI et OpenRouter — par clé API ou via OAuth. Aucune télémétrie. Distribué pour macOS, Windows et Linux avec auto-updater (plus de 100 versions publiées), et accompagné de son site vitrine, claake.com.",
      en: "Claake Code is an open-source (MIT) desktop IDE for coding with AI agents — while keeping full control over the agent harness. Every tool can be toggled or rewritten, every provider is pluggable, and the agent only sees the surface area you keep.\n\nThe project started as a fork of Sinew and was fully rebranded and extended: 4 modes (Act, read-only Ask, Goal, Plan) each with its own model and editable prompt, sub-agents and swarms with a shared task board, MCP servers, Markdown skills (34 bundled, plus Git repository management), safeguarded database sources (read-only mode, row limits, destructive-operation confirmation), checkpoint rollback, compaction and context cleaning, a Monaco editor and an xterm terminal.\n\nv0.2 adds Claaky, an always-on-top desktop companion that reacts in real time to the agent's state, with his animated 3D room inside the IDE; an RLM chat (Prime Agent engine with a persistent Python kernel, experimental on macOS); a model benchmark (measured usage, configurable cost estimates), an Anthropic quota panel and new models (Kimi 3.1 Pro, Mistral Large 4).\n\nMulti-provider on the same agent loop: Anthropic, OpenAI, Google, Kimi, Mistral, xAI and OpenRouter — through API keys or OAuth. No telemetry. Shipped for macOS, Windows and Linux with an auto-updater (100+ releases), alongside its product website, claake.com."
    },
    technologies: ["Tauri 2", "Rust", "React", "TypeScript", "Monaco", "xterm.js", "MCP", "Python (RLM)", "GitHub Actions", "Vercel"],
    liveLink: "https://claake.com/",
    githubLink: "https://github.com/WilliamPeynichou/ClaakeCode",
    downloadLink: "https://github.com/WilliamPeynichou/ClaakeCode/releases/latest",
    gallery: [ClaakeCodePreview]
  },
  {
    id: 9,
    slug: 'road-network',
    summary: {
      fr: 'Des véhicules apprennent seuls à éviter les collisions, avec un Q-learning écrit à la main.',
      en: 'Vehicles learn on their own to avoid collisions, with hand-written Q-learning.',
    },
    proof: {
      fr: { value: '−89 %', label: 'de collisions après apprentissage' },
      en: { value: '−89%', label: 'collisions after learning' },
    },
    title: "RoadNetwork",
    type: { fr: 'Machine learning', en: 'Machine learning' },
    year: "2026",
    image: RoadNetworkReseau,
    description: {
      fr: "RoadNetwork est un projet de machine learning appliqué à la circulation : des véhicules apprennent par renforcement à choisir leur trajectoire et leur allure pour réduire les collisions. Le projet comprend aussi un générateur procédural de réseau routier sur une grille, avec animation de la construction des routes et circulation des véhicules, entièrement rendu avec Matplotlib (animation, widgets, patches). Projet d'équipe du Bootcamp Python B3 — Sup de Vinci.\n\nLa fenêtre propose des curseurs (routes, intersections visées, véhicules), une seed reproductible, le plus court chemin START → END (BFS) surligné, la détection et le comptage des collisions, et trois conduites au choix : hasard, règle de divergence, ou conduite apprise.\n\nLa conduite apprise repose sur un Q-learning écrit à la main (~170 lignes, sans librairie ML) : les véhicules apprennent seuls à choisir leur sortie et leur allure pour éviter les collisions. Sur 20 réseaux jamais vus, ils passent de 86 collisions/min (hasard) à moins de 10, avec des trajets plus courts. Le tout couvert par 137 tests pytest, ruff et un balayage automatique de 120 réseaux.",
      en: "RoadNetwork is a machine learning project applied to traffic: vehicles learn through reinforcement to choose routes and speeds that reduce collisions. It also includes a procedural road-network generator on a grid, with animated road construction and vehicle traffic, fully rendered with Matplotlib (animation, widgets, patches). Team project for the Python B3 Bootcamp — Sup de Vinci.\n\nThe window offers sliders (roads, target intersections, vehicles), a reproducible seed, the START → END shortest path (BFS) highlighted, collision detection and counting, and three driving modes: random, divergence rule, or learned driving.\n\nLearned driving relies on hand-written Q-learning (~170 lines, no ML library): vehicles learn by themselves which exit and pace to pick to avoid collisions. On 20 unseen networks, they go from 86 collisions/min (random) to under 10, with shorter trips. Everything is covered by 137 pytest tests, ruff and an automated sweep over 120 networks."
    },
    technologies: ["Python 3.14", "Matplotlib", "Q-learning", "BFS", "pytest", "ruff"],
    githubLink: "https://github.com/WilliamPeynichou/Matplotlib",
    gallery: [RoadNetworkReseau, RoadNetworkApprentissage, RoadNetworkComparaison]
  },
  {
    id: 10,
    slug: 'rugby-injury-predict',
    summary: {
      fr: 'Quel poste se blesse le plus en Top 14 ? Un pipeline complet, de la collecte à l’API, sans aucune donnée nominative.',
      en: 'Which position gets injured most in the Top 14? A full pipeline, from collection to API, with no personal data.',
    },
    proof: {
      fr: { value: '53 000', label: 'lignes joueur-match sur 3 saisons' },
      en: { value: '53,000', label: 'player-match rows over 3 seasons' },
    },
    title: "RugbyInjuryPredict",
    type: { fr: 'Machine learning', en: 'Machine learning' },
    year: "2026",
    image: RugbyInjuryDashboard,
    description: {
      fr: "RugbyInjuryPredict étudie le risque de blessure d'un joueur de Top 14 à sa prochaine titularisation, selon son poste et le nombre de matchs enchaînés. La question est traitée par poste, jamais par joueur : la blessure est une donnée de santé (RGPD art. 9), le projet ne publie aucune donnée nominative.\n\nLe pipeline va de bout en bout : collecte polie et rejouable de sources publiques, lac brut immuable, entrepôt en étoile (DuckDB + dbt, 34 modèles), résolution d'entités (Splink), table d'apprentissage sans fuite temporelle, modèles (Poisson, hazard en temps discret, hiérarchique bayésien PyMC, gradient boosting calibré avec SHAP), suivi MLflow, puis API FastAPI et tableau de bord Next.js.\n\nAucune base publique de blessures du Top 14 n'existe : le label est reconstruit à partir de signaux croisés (sortie précoce d'un titulaire puis absence d'au moins 2 matchs), avec un score de confiance — 395 événements sur 3 saisons.\n\nLe projet assume ses limites : le pouvoir prédictif est faible et l'incidence observée par poste (de 14 à 32 blessures / 1 000 h) est le résultat fiable. Deux erreurs de méthode ont été trouvées par des vérifications systématiques (fuite par l'exposition, minutes de jeu mal prises pour une exposition), corrigées et documentées plutôt que cachées.",
      en: "RugbyInjuryPredict studies the injury risk of a Top 14 player at his next start, depending on his position and the number of consecutive matches played. The question is handled by position, never by player: an injury is health data (GDPR art. 9), so the project publishes no personal data.\n\nThe pipeline is end to end: polite and replayable collection from public sources, an immutable raw lake, a star-schema warehouse (DuckDB + dbt, 34 models), entity resolution (Splink), a leak-free training table, models (Poisson, discrete-time hazard, PyMC hierarchical Bayesian, calibrated gradient boosting with SHAP), MLflow tracking, then a FastAPI API and a Next.js dashboard.\n\nNo public Top 14 injury database exists: the label is rebuilt from cross signals (a starter leaving early, then missing at least 2 matches), with a confidence score — 395 events over 3 seasons.\n\nThe project owns its limits: predictive power is weak, and the observed incidence by position (14 to 32 injuries / 1,000 h) is the reliable result. Two methodology errors were caught by systematic checks (exposure leakage, playing minutes mistaken for exposure), fixed and documented rather than hidden."
    },
    technologies: ["Python 3.12", "Polars", "DuckDB", "dbt", "Dagster", "Splink", "PyMC", "scikit-learn", "SHAP", "MLflow", "FastAPI", "Next.js", "pytest", "mypy"],
    githubLink: "https://github.com/WilliamPeynichou/RugbyInjuryPredict",
    gallery: [RugbyInjuryDashboard, RugbyInjuryMethodologie]
  },
  {
    id: 0,
    slug: 'trouvetaboite',
    summary: {
      fr: 'Un lieu, un rayon, un secteur : les entreprises à contacter s’affichent sur une carte.',
      en: 'A place, a radius, a sector: the companies to contact show up on a map.',
    },
    title: "TrouveTaBoite",
    type: { fr: 'Site web · open data', en: 'Website · open data' },
    year: "2025 — 2026",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2670&auto=format&fit=crop",
    description: {
      fr: "TrouveTaBoite est un outil de recherche d'entreprises basé sur les données open data du gouvernement français. En quelques clics : un lieu, un rayon, un secteur d'activité, une forme juridique — et tu obtiens toutes les entreprises autour de toi avec leurs coordonnées, sur une carte.\n\nL'idée est née d'un constat simple : les meilleurs recrutements passent par la candidature spontanée. Encore faut-il savoir qui contacter. Plutôt que d'utiliser des données privées ou payantes, le projet exploite les APIs officielles et gratuites mises à disposition par les services publics français.\n\nL'outil est devenu une boîte à outils de recherche d'emploi : recherche d'associations, sélection de candidatures avec suivi (à contacter, contactée, à relancer) et export sans compte, guide de l'alternance, et un générateur de CV assisté par IA adapté au type de contrat (CDI, CDD, intérim, alternance) et au secteur, en version ATS ou design.\n\nL'application totalise plus de 1 000 utilisateurs par mois : stagiaires, alternants, freelances et patrons qui cherchent des prestataires à proximité.",
      en: "TrouveTaBoite is a company search tool built on French government open data. A few clicks — a location, a radius, a business sector, a legal form — and you get every company around you with their contact details, on a map.\n\nThe idea came from a simple observation: the best recruitments happen through direct outreach, not job listings. But that requires knowing who to contact. Rather than using private or paid data, the project leverages the official, free APIs provided by French public services.\n\nThe tool has grown into a job-search toolkit: association search, an application shortlist with tracking (to contact, contacted, follow up) and export with no account needed, a work-study guide, and an AI-assisted CV builder adapted to the contract type (permanent, fixed-term, temp, work-study) and the sector, in ATS or design flavour.\n\nThe app reaches over 1,000 users per month: interns, apprentices, freelancers, and business owners looking for nearby service providers."
    },
    technologies: ["React", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "API Recherche Entreprises", "API Sirene", "geo.gouv.fr", "Vercel", "Railway", "GitHub Actions"],
    liveLink: "https://www.trouvetaboite.com",
    githubLink: "https://github.com/WilliamPeynichou/FindYourCompany",
    gallery: []
  },
  {
    id: 1,
    slug: 'at-ifit',
    summary: {
      fr: 'Poids, nutrition et activités Strava réunis, avec un planificateur de course et un coach IA.',
      en: 'Weight, nutrition and Strava activities in one place, with a race planner and an AI coach.',
    },
    proof: {
      fr: { value: '3', label: 'sports analysés : vélo, course et natation' },
      en: { value: '3', label: 'sports analyzed: cycling, running and swimming' },
    },
    title: "At Ifit",
    type: { fr: 'Site web · data science', en: 'Website · data science' },
    year: "2025 — 2026",
    image: HomeAtIfit,
    description: {
      fr: "At Ifit est mon projet de data science appliquée au sport : une application de suivi sportif et nutritionnel connectée à Strava. Elle met en corrélation l'évolution du poids avec les activités importées, et propose des dashboards dédiés au vélo, à la course et à la natation, avec un sélecteur temporel global (3M, 6M, 12M, personnalisé) et des modales d'analyse plein écran.\n\nLe calculateur KCAL estime le métabolisme (Mifflin-St Jeor) et l'ajuste avec l'activité réelle pour donner une cible calorique journalière. Un coach IA agentique interroge les données de l'utilisateur via des outils.\n\nL'application s'est enrichie d'un planificateur de course : on importe un fichier GPX, un assistant guide la préparation (course, objectif, stratégie), calcule les sections d'allure, place les ravitaillements sur une carte avec profil d'élévation zoomable, génère un plan de ravitaillement et un plan d'entraînement. Un prototype de machine learning prédit le temps de déplacement de sorties vélo à partir de l'historique personnel, évalué en walk-forward et présenté comme expérimental.\n\nL'ensemble a été optimisé (limiteur de quota Strava, requêtes en lot, dashboards ciblés avec cache) et dispose d'une identité visuelle dédiée. Mode sombre, multilingue (FR, EN, IT, TR), conformité RGPD complète (consentement, pages légales, export et suppression des données).\n\nL'application est inclusive et adaptée à tous : femmes, hommes et personnes transgenres.",
      en: "At Ifit is my sports data science project: a sports and nutrition tracking app connected to Strava. It correlates weight evolution with imported activities and offers dedicated cycling, running and swimming dashboards, with a global time selector (3M, 6M, 12M, custom) and full-screen analysis modals.\n\nThe KCAL calculator estimates metabolism (Mifflin-St Jeor) and adjusts it with real activity to give a daily caloric target. An agentic AI coach queries the user's data through tools.\n\nThe app has grown a race planner: import a GPX file and a guided assistant walks through preparation (race, goal, strategy), computes pacing sections, places aid stations on a map with a zoomable elevation profile, and generates a fueling plan and a training plan. A machine learning prototype predicts the moving time of cycling rides from personal history, evaluated walk-forward and presented as experimental.\n\nThe whole app was optimized (Strava quota limiter, batched queries, targeted dashboards with caching) and has its own visual identity. Dark mode, multilingual (FR, EN, IT, TR), full GDPR compliance (consent, legal pages, data export and deletion).\n\nThe platform is inclusive and designed for everyone: women, men, and transgender individuals."
    },
    technologies: [
      "React",
      "Node.js",
      "Express",
      "Tailwind CSS",
      "Recharts",
      "Leaflet",
      "Strava API",
      "GPX",
      "Python",
      "scikit-learn",
      "AI agent (Anthropic / Mistral)",
      "MySQL",
      "Sequelize",
      "Railway"
    ],
    liveLink: "https://atifit.up.railway.app/",
    githubLink: "https://github.com/WilliamPeynichou/At-ifit",
    n8nImage: N8nAtIfit,
    gallery: [
      ScreenLoginAtIfit,
      FormAddWeightAtIfit,
      GraphiqueWeightAtIfit,
    ]
  },
  {
    id: 3,
    slug: 'commis',
    summary: {
      fr: 'Un planificateur de recettes qui retient ses réponses, pour ne pas rappeler l’IA sur une demande similaire.',
      en: 'A recipe planner that remembers its answers, so similar requests don’t call the AI again.',
    },
    proof: {
      fr: { value: '0,82', label: 'de similarité suffisent pour répondre sans appeler l’IA' },
      en: { value: '0.82', label: 'similarity is enough to answer without calling the AI' },
    },
    title: "Commis",
    type: { fr: 'Site web · agent IA', en: 'Website · AI agent' },
    year: "2026",
    image: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?q=80&w=2680&auto=format&fit=crop",
    description: {
      fr: "Commis est un planificateur de recettes intelligent propulsé par Claude Haiku (Anthropic). L'application génère, organise et planifie des recettes personnalisées grâce à un assistant IA intégré.\n\nChaque appel à l'API Haiku 4.5 enrichit automatiquement une base de données vectorielle. Avec le temps, les requêtes similaires sont résolues directement depuis cette mémoire sémantique — sans appel API — rendant l'application progressivement autonome et moins coûteuse.\n\nL'architecture est un monorepo : frontend React/TypeScript sur Vercel, backend Express/Prisma sur Railway avec PostgreSQL + pgvector.",
      en: "Commis is an intelligent recipe planner powered by Claude Haiku (Anthropic). The app lets users generate, organize, and plan personalized recipes through an integrated AI assistant.\n\nEvery Haiku 4.5 API call automatically enriches a vector database. Over time, similar queries are resolved directly from this semantic memory — no API call needed — making the app progressively autonomous and cheaper to run.\n\nThe architecture is a monorepo: React/TypeScript frontend on Vercel, Express/Prisma backend on Railway with PostgreSQL + pgvector."
    },
    technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Express", "Prisma", "Claude Haiku 4.5", "pgvector", "Railway", "Vercel"],
    liveLink: "https://commis-frontend.vercel.app/",
    githubLink: "https://github.com/WilliamPeynichou/Commis",
    gallery: []
  },
  {
    id: 7,
    slug: 'fiscalia',
    summary: {
      fr: 'Un agent qui répond aux questions de fiscalité française à partir d’une base documentaire.',
      en: 'An agent that answers French tax questions from a document base.',
    },
    proof: {
      fr: { value: '2', label: 'modes : chat web et agent autonome' },
      en: { value: '2', label: 'modes: web chat and autonomous agent' },
    },
    title: "Fiscalia",
    type: { fr: 'Agent IA · RAG', en: 'AI agent · RAG' },
    year: "2026",
    image: FiscaliaInterface,
    description: {
      fr: "Fiscalia est un agent IA spécialisé dans la fiscalité et la bureaucratie française. L'objectif côté produit est simple : transformer des démarches complexes en réponses compréhensibles, actionnables et contextualisées.\n\nSous le capot, le projet repose sur un pipeline RAG complet avec base de données vectorielle, embeddings Voyage AI, PostgreSQL + pgvector et une interface web Next.js pensée pour un usage conversationnel fluide.",
      en: "Fiscalia is an AI agent focused on French tax and administrative topics. From a product perspective, the goal is simple: turn complex procedures into understandable, actionable, and contextualized answers.\n\nUnder the hood, the project relies on a full RAG pipeline with a vector database, Voyage AI embeddings, PostgreSQL + pgvector, and a Next.js web interface designed for smooth conversational use."
    },
    technologies: [
      "Next.js 15",
      "React 19",
      "Claude Sonnet 4.6",
      "Voyage AI",
      "PostgreSQL 16",
      "pgvector",
      "Drizzle ORM",
      "Docker Compose"
    ],
    githubLink: "https://github.com/WilliamPeynichou/fiscalia",
    gallery: [FiscaliaInterface, FiscaliaResponse]
  },
  {
    id: 4,
    slug: 'portfolio',
    summary: {
      fr: 'Ce site : conception, développement et animations.',
      en: 'This website: design, development and animation.',
    },
    title: "Portfolio",
    type: { fr: 'Site web', en: 'Website' },
    year: "2025",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=2574&auto=format&fit=crop",
    description: {
      fr: "Mon portfolio personnel présentant mes projets et compétences.",
      en: "My personal portfolio showcasing my projects and skills."
    },
    technologies: ["React", "Tailwind CSS", "Three.js", "React Three Fiber", "Anime.js"],
    githubLink: "https://github.com/WilliamPeynichou/Portfolio_",
    gallery: []
  },
  {
    id: 5,
    slug: 'mars-ia',
    summary: {
      fr: 'La maquette d’un festival de courts métrages réalisés par IA.',
      en: 'The mockup of a festival for AI-made short films.',
    },
    title: "MarsIA",
    type: { fr: 'Maquette de site', en: 'Website mockup' },
    year: "2026",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=2574&auto=format&fit=crop",
    description: {
      fr: "Maquette pour un festival de court métrage basé sur la réalisation IA.",
      en: "Mockup for an AI-based short film festival."
    },
    technologies: ["React", "CSS", "Design"],
    githubLink: "https://github.com/WilliamPeynichou/marsIA",
    gallery: []
  }
].sort((a, b) => projectOrder.indexOf(a.slug) - projectOrder.indexOf(b.slug))

// Toutes les pages projet restent accessibles via `projects` ; l'accueil n'affiche
// que les projets data science / IA, les autres vivent dans les archives.
export const featuredProjects = projects.filter(p => featuredOrder.includes(p.slug))
export const archivedProjects = projects.filter(p => archivedOrder.includes(p.slug))

// Étude publiée : elle figure parmi les projets, mais se lit sur Zenodo.
export const study = {
  id: 'study',
  slug: 'rlm-harnesses',
  href: 'https://doi.org/10.5281/zenodo.24391172',
  title: 'RLM Harnesses and Inference-Time Learning',
  type: { fr: 'Recherche', en: 'Research' },
  year: '2026',
  summary: {
    fr: 'Un agent travaille-t-il mieux quand son environnement Python garde tout en mémoire ? Une étude exploratoire menée dans Claake Code, à lire sur Zenodo.',
    en: 'Does an agent work better when its Python environment keeps everything in memory? An exploratory study run in Claake Code, available on Zenodo.',
  },
  proof: {
    fr: { value: '15 → 13', label: 'coups pour finir un niveau pilote d’ARC-AGI-3' },
    en: { value: '15 → 13', label: 'moves to finish an ARC-AGI-3 pilot level' },
  },
  technologies: ['Claake Code', 'Prime Agent', 'Python', 'ARC-AGI-3'],
}
