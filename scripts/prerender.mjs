// Pré-rendu SEO / GEO, exécuté après `vite build`.
//
// Le site est une SPA : sans JavaScript, les moteurs et les robots IA
// (GPTBot, ClaudeBot, PerplexityBot…) ne voyaient qu'un <div id="root"> vide
// et le même titre sur toutes les pages. Ce script génère, pour chaque route,
// un fichier HTML statique avec ses propres balises (title, description,
// canonical, Open Graph, JSON-LD) et un contenu texte lisible. React remplace
// ce contenu au montage, l'expérience utilisateur ne change pas.
//
// Il génère aussi sitemap.xml, llms.txt et llms-full.txt depuis les mêmes
// données que le site, pour qu'ils ne se désynchronisent jamais.

import { createServer } from 'vite'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'dist')
const ORIGIN = 'https://williampeynichou.fr'
const OG_IMAGE = `${ORIGIN}/og-image.jpg`
const TODAY = new Date().toISOString().slice(0, 10)

const PERSON = {
  name: 'William Peynichou',
  jobTitle: 'Data Scientist / AI Engineer (Harness et Inference Learning)',
  jobTitleEn: 'Data Scientist / AI Engineer (Harness & Inference Learning)',
  email: 'williampeynichou@gmail.com',
  location: 'Bordeaux, France',
  github: 'https://github.com/WilliamPeynichou',
  linkedin: 'https://www.linkedin.com/in/william-peynichou-b8b925180/',
}

const HOME_DESCRIPTION =
  'William Peynichou, Data Scientist / AI Engineer (Harness et Inference Learning), en master Big Data & IA à Sup de Vinci, avec un background de développeur full stack. Projets de data science, machine learning et ingénierie IA.'

// ---------------------------------------------------------------------------
// Chargement des données via Vite (gère l'alias @ et les imports d'images)
// ---------------------------------------------------------------------------

async function loadData() {
  const server = await createServer({
    root: ROOT,
    logLevel: 'error',
    server: { middlewareMode: true, hmr: false },
    appType: 'custom',
  })
  try {
    const projectsMod = await server.ssrLoadModule('/src/data/projects.js')
    const { workflows } = await server.ssrLoadModule('/src/data/workflows.js')
    const { veilleCategories } = await server.ssrLoadModule('/src/data/veille.js')
    return { ...projectsMod, workflows, veilleCategories }
  } finally {
    await server.close()
  }
}

// ---------------------------------------------------------------------------
// Utilitaires
// ---------------------------------------------------------------------------

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const paragraphs = (text = '') =>
  text.split(/\n+/).filter(Boolean).map(p => `<p>${esc(p)}</p>`).join('\n')

const firstSentence = (text = '', max = 158) => {
  const first = text.split('\n')[0].trim()
  if (first.length <= max) return first
  const cut = first.slice(0, max)
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`
}

// En SSR Vite, un import d'image vaut "/src/assets/X.webp" : on retrouve le
// fichier hashé correspondant dans dist/assets pour obtenir une URL publique.
let distAssets = []
const absolute = (url) => {
  if (!url || typeof url !== 'string') return undefined
  if (url.startsWith('http')) return undefined // photos de stock : on garde l'image du site
  const m = url.match(/\/src\/assets\/(.+)\.(\w+)$/)
  if (m) {
    const hit = distAssets.find(f => f.startsWith(`${m[1]}-`) && f.endsWith(`.${m[2]}`))
    return hit ? `${ORIGIN}/assets/${hit}` : undefined
  }
  return url.startsWith('/') ? `${ORIGIN}${url}` : url
}

const jsonLd = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`

const personRef = { '@id': `${ORIGIN}/#person` }

const personNode = {
  '@type': 'Person',
  '@id': `${ORIGIN}/#person`,
  name: PERSON.name,
  url: `${ORIGIN}/`,
  image: OG_IMAGE,
  email: `mailto:${PERSON.email}`,
  jobTitle: PERSON.jobTitle,
  description: HOME_DESCRIPTION,
  address: { '@type': 'PostalAddress', addressLocality: 'Bordeaux', addressCountry: 'FR' },
  worksFor: { '@type': 'Organization', name: 'Caisse d’Épargne' },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Sup de Vinci' },
    { '@type': 'Organization', name: 'L’Atelier' },
  ],
  hasOccupation: {
    '@type': 'Occupation',
    name: 'Data Scientist / AI Engineer',
    occupationLocation: { '@type': 'City', name: 'Bordeaux' },
    skills: 'Data science, machine learning, ingénierie IA, Harness, Inference Learning, RAG, agents IA, Python, développement full stack',
  },
  knowsAbout: [
    'Data science', 'Machine learning', 'Statistique bayésienne', 'Apprentissage par renforcement',
    'Ingénierie IA', 'Harness', 'Inference Learning', 'Agents IA', 'RAG', 'Python', 'scikit-learn', 'PyMC', 'dbt', 'DuckDB',
    'React', 'Node.js', 'Développement full stack',
  ],
  sameAs: [PERSON.github, PERSON.linkedin],
}

const websiteNode = {
  '@type': 'WebSite',
  '@id': `${ORIGIN}/#website`,
  url: `${ORIGIN}/`,
  name: 'William Peynichou — Portfolio',
  inLanguage: 'fr-FR',
  publisher: personRef,
}

const breadcrumb = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: `${ORIGIN}${item.path}`,
  })),
})

// ---------------------------------------------------------------------------
// Fragments HTML de contenu statique
// ---------------------------------------------------------------------------

const nav = `<nav aria-label="Navigation principale">
<a href="/">Accueil</a> · <a href="/#projets">Projets</a> · <a href="/archives">Archives</a> · <a href="/veille">Veille</a> · <a href="/photography">Photographie</a> · <a href="/contact">Contact</a>
</nav>`

const footer = `<footer>
<p>${esc(PERSON.name)} — ${esc(PERSON.jobTitle)}, ${esc(PERSON.location)}.</p>
<p><a href="mailto:${PERSON.email}">${PERSON.email}</a> · <a href="${PERSON.github}">GitHub</a> · <a href="${PERSON.linkedin}">LinkedIn</a></p>
</footer>`

const projectListItem = (p) =>
  `<li><a href="/project/${p.slug}"><strong>${esc(p.title)}</strong></a> — ${esc(p.type)} (${esc(p.year)}). ${esc(firstSentence(p.description.fr, 220))}</li>`

function homeBody({ featuredProjects, workflows }) {
  return `${nav}
<main>
<header>
<h1>${esc(PERSON.name)} — Data Scientist / AI Engineer (Harness et Inference Learning)</h1>
<p>Data Scientist / AI Engineer (Harness et Inference Learning) à la Caisse d’Épargne et en master Big Data &amp; IA à Sup de Vinci, avec un background de développeur full stack (L’Atelier, Lead Dev sur l’appel à projets MarsAI, remporté). Je conçois des projets de data science, de machine learning et d’ingénierie IA, en particulier appliqués au sport.</p>
</header>
<section id="projets">
<h2>Projets sélectionnés — data science et IA</h2>
<ul>
${featuredProjects.map(projectListItem).join('\n')}
</ul>
</section>
<section>
<h2>Workflows IA</h2>
<ul>
${workflows.map(w => `<li><a href="/workflow/${w.slug}"><strong>${esc(w.title)}</strong></a> — ${esc(w.type)}. ${esc(firstSentence(w.description.fr, 200))}</li>`).join('\n')}
</ul>
</section>
<section id="experience">
<h2>Expériences</h2>
<ul>
<li><strong>Data Scientist</strong> — Caisse d’Épargne</li>
<li><strong>Développeur Full Stack</strong> — L’Atelier (Lead Dev sur l’appel à projets MarsAI, remporté)</li>
</ul>
<h2>Formation</h2>
<ul>
<li><strong>Master Big Data &amp; IA</strong> — Sup de Vinci</li>
</ul>
</section>
<section>
<h2>Plus</h2>
<p><a href="/archives">Archives des projets full stack et front-end</a> · <a href="/veille">Veille et recommandations IA / développement</a> · <a href="/photography">Photographie</a></p>
</section>
</main>
${footer}`
}

function projectBody(p) {
  const links = [
    p.liveLink && `<a href="${esc(p.liveLink)}">Site : ${esc(p.liveLink.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</a>`,
    p.githubLink && `<a href="${esc(p.githubLink)}">Code source sur GitHub</a>`,
    p.downloadLink && `<a href="${esc(p.downloadLink)}">Télécharger${p.version ? ` ${esc(p.version)}` : ''}</a>`,
  ].filter(Boolean)
  return `${nav}
<main>
<article>
<header>
<p><a href="/">Accueil</a> › <a href="/#projets">Projets</a> › ${esc(p.title)}</p>
<h1>${esc(p.title)}</h1>
<p><strong>${esc(p.type)}</strong> · ${esc(p.year)}${p.version ? ` · ${esc(p.version)}` : ''} · par ${esc(PERSON.name)}</p>
</header>
${paragraphs(p.description.fr)}
<h2>Technologies</h2>
<ul>${p.technologies.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
${links.length ? `<h2>Liens</h2>\n<ul>${links.map(l => `<li>${l}</li>`).join('')}</ul>` : ''}
</article>
</main>
${footer}`
}

function workflowBody(w) {
  return `${nav}
<main>
<article>
<header>
<p><a href="/">Accueil</a> › Workflows › ${esc(w.title)}</p>
<h1>${esc(w.title)}</h1>
<p><strong>${esc(w.type)}</strong> · ${esc(w.year)} · par ${esc(PERSON.name)}</p>
</header>
${paragraphs(w.description.fr)}
<h2>Technologies</h2>
<ul>${w.technologies.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
<ul>${[w.liveLink && `<li><a href="${esc(w.liveLink)}">Démo</a></li>`, w.githubUrl && `<li><a href="${esc(w.githubUrl)}">Code source sur GitHub</a></li>`].filter(Boolean).join('')}</ul>
</article>
</main>
${footer}`
}

function archivesBody({ archivedProjects }) {
  return `${nav}
<main>
<h1>Archives — projets full stack et front-end</h1>
<p>Projets de développement web de ${esc(PERSON.name)}, en dehors de son axe actuel : la data science et l’ingénierie IA.</p>
<ul>
${archivedProjects.map(projectListItem).join('\n')}
</ul>
</main>
${footer}`
}

function veilleBody({ veilleCategories }) {
  return `${nav}
<main>
<h1>Veille &amp; recommandations IA et développement</h1>
<p>Les créateurs, comptes, sites et outils que suit ${esc(PERSON.name)} pour rester à jour sur le développement et l’intelligence artificielle, avec un avis en une ligne.</p>
${veilleCategories.map(c => `<section>
<h2>${esc(c.label)}</h2>
<ul>
${c.items.map(i => `<li><a href="${esc(i.url)}">${esc(i.name)}</a> (${esc(i.handle)}) — ${esc(i.note.fr)}</li>`).join('\n')}
</ul>
</section>`).join('\n')}
</main>
${footer}`
}

const simpleBody = (title, text) => `${nav}
<main>
<h1>${esc(title)}</h1>
<p>${esc(text)}</p>
</main>
${footer}`

// ---------------------------------------------------------------------------
// Construction des pages
// ---------------------------------------------------------------------------

function buildRoutes(data) {
  const { projects, featuredProjects, archivedProjects, workflows, veilleCategories } = data
  const routes = []

  routes.push({
    path: '/',
    title: 'William Peynichou — Data Scientist / AI Engineer (Harness et Inference Learning) | Portfolio',
    description: HOME_DESCRIPTION,
    body: homeBody({ featuredProjects, workflows }),
    priority: '1.0',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        personNode,
        websiteNode,
        {
          '@type': 'ProfilePage',
          '@id': `${ORIGIN}/#profile`,
          url: `${ORIGIN}/`,
          name: 'William Peynichou — Portfolio',
          inLanguage: 'fr-FR',
          isPartOf: { '@id': `${ORIGIN}/#website` },
          mainEntity: personRef,
          dateModified: TODAY,
        },
        {
          '@type': 'ItemList',
          name: 'Projets sélectionnés — data science et IA',
          itemListElement: featuredProjects.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `${ORIGIN}/project/${p.slug}`,
            name: p.title,
          })),
        },
      ],
    },
  })

  for (const p of projects) {
    const url = `${ORIGIN}/project/${p.slug}`
    const isFeatured = featuredProjects.includes(p)
    const isApp = Boolean(p.downloadLink)
    routes.push({
      path: `/project/${p.slug}`,
      title: `${p.title} — ${p.type} | William Peynichou`,
      description: firstSentence(p.description.fr),
      image: absolute(p.image),
      type: 'article',
      body: projectBody(p),
      priority: isFeatured ? '0.9' : '0.5',
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': isApp ? 'SoftwareApplication' : 'CreativeWork',
            '@id': `${url}#project`,
            name: p.title,
            headline: `${p.title} — ${p.type}`,
            description: p.description.fr.split('\n')[0],
            url,
            author: personRef,
            creator: personRef,
            inLanguage: 'fr-FR',
            dateCreated: String(p.year).match(/\d{4}/)?.[0],
            keywords: p.technologies.join(', '),
            ...(absolute(p.image) ? { image: absolute(p.image) } : {}),
            ...(isApp
              ? {
                  applicationCategory: 'DeveloperApplication',
                  operatingSystem: 'macOS, Windows, Linux',
                  softwareVersion: p.version,
                  downloadUrl: p.downloadLink,
                  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
                }
              : {}),
            sameAs: [p.liveLink, p.githubLink].filter(Boolean),
          },
          ...(p.githubLink
            ? [{
                '@type': 'SoftwareSourceCode',
                name: p.title,
                codeRepository: p.githubLink,
                author: personRef,
                programmingLanguage: p.technologies.slice(0, 4),
                about: { '@id': `${url}#project` },
              }]
            : []),
          breadcrumb([
            { name: 'Accueil', path: '/' },
            { name: isFeatured ? 'Projets' : 'Archives', path: isFeatured ? '/#projets' : '/archives' },
            { name: p.title, path: `/project/${p.slug}` },
          ]),
          personNode,
        ],
      },
    })
  }

  for (const w of workflows) {
    const url = `${ORIGIN}/workflow/${w.slug}`
    routes.push({
      path: `/workflow/${w.slug}`,
      title: `${w.title} — ${w.type} | William Peynichou`,
      description: firstSentence(w.description.fr),
      type: 'article',
      body: workflowBody(w),
      priority: '0.6',
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'SoftwareSourceCode',
            name: w.title,
            description: w.description.fr,
            url,
            codeRepository: w.githubUrl,
            author: personRef,
            programmingLanguage: w.technologies.slice(0, 4),
            keywords: w.technologies.join(', '),
          },
          breadcrumb([{ name: 'Accueil', path: '/' }, { name: w.title, path: `/workflow/${w.slug}` }]),
          personNode,
        ],
      },
    })
  }

  routes.push({
    path: '/archives',
    title: 'Archives — projets full stack | William Peynichou',
    description: 'Projets full stack et front-end de William Peynichou : TrouveTaBoite, MarsIA, Portfolio.',
    body: archivesBody({ archivedProjects }),
    priority: '0.5',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          name: 'Archives',
          url: `${ORIGIN}/archives`,
          author: personRef,
          hasPart: archivedProjects.map(p => ({ '@type': 'CreativeWork', name: p.title, url: `${ORIGIN}/project/${p.slug}` })),
        },
        breadcrumb([{ name: 'Accueil', path: '/' }, { name: 'Archives', path: '/archives' }]),
        personNode,
      ],
    },
  })

  const veilleCount = veilleCategories.reduce((n, c) => n + c.items.length, 0)
  routes.push({
    path: '/veille',
    title: 'Veille IA & développement : comptes et outils recommandés | William Peynichou',
    description: `${veilleCount} recommandations (YouTube, X, LinkedIn, TikTok, sites) pour suivre l’actualité de l’IA et du développement, sélectionnées par William Peynichou.`,
    body: veilleBody({ veilleCategories }),
    priority: '0.7',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          name: 'Veille & recommandations',
          url: `${ORIGIN}/veille`,
          author: personRef,
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: veilleCount,
            itemListElement: veilleCategories.flatMap(c => c.items).map((item, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: item.name,
              url: item.url,
            })),
          },
        },
        breadcrumb([{ name: 'Accueil', path: '/' }, { name: 'Veille', path: '/veille' }]),
        personNode,
      ],
    },
  })

  routes.push({
    path: '/contact',
    title: 'Contact | William Peynichou',
    description: 'Contacter William Peynichou, Data Scientist / AI Engineer (Harness et Inference Learning) basé à Bordeaux.',
    body: simpleBody('Contact', `Pour un projet, une opportunité en data science ou en IA : ${PERSON.email}.`),
    priority: '0.6',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'ContactPage', name: 'Contact', url: `${ORIGIN}/contact`, mainEntity: personRef },
        breadcrumb([{ name: 'Accueil', path: '/' }, { name: 'Contact', path: '/contact' }]),
        personNode,
      ],
    },
  })

  routes.push({
    path: '/photography',
    title: 'Photographie | William Peynichou',
    description: 'Galerie photo de William Peynichou : architecture, paysages et vie urbaine.',
    body: simpleBody('Photographie', 'Au-delà du code, William Peynichou explore le monde à travers la photographie : architecture, paysages et vie urbaine.'),
    priority: '0.4',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'ImageGallery', name: 'Photographie', url: `${ORIGIN}/photography`, author: personRef },
        breadcrumb([{ name: 'Accueil', path: '/' }, { name: 'Photographie', path: '/photography' }]),
        personNode,
      ],
    },
  })

  return routes
}

// ---------------------------------------------------------------------------
// Rendu HTML
// ---------------------------------------------------------------------------

const HEAD_TAGS = /\s*<(title>[\s\S]*?<\/title|meta\s+(name|property)="(description|robots|author|og:[^"]+|twitter:[^"]+)"[^>]*|link\s+rel="canonical"[^>]*)>/g

// Style minimal du contenu statique, visible uniquement avant le montage de
// React (ou sans JavaScript) : fond noir comme le site, pas de flash blanc.
const STATIC_STYLE = `<style>#root>.seo-static{background:#000;color:#ddd;font:16px/1.6 system-ui,sans-serif;padding:6rem 1.5rem;max-width:56rem;margin:0 auto}#root>.seo-static a{color:#fff}#root>.seo-static h1{font-weight:300;font-size:2.2rem;line-height:1.2}</style>`

function render(template, route) {
  const url = `${ORIGIN}${route.path === '/' ? '/' : route.path}`
  const image = route.image || OG_IMAGE
  const head = [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    `<meta name="author" content="${PERSON.name}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" type="text/plain" title="llms.txt" href="/llms.txt" />`,
    `<meta property="og:type" content="${route.type || 'website'}" />`,
    `<meta property="og:site_name" content="William Peynichou — Portfolio" />`,
    `<meta property="og:locale" content="fr_FR" />`,
    `<meta property="og:locale:alternate" content="en_US" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta property="og:image:alt" content="${esc(route.title)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(route.title)}" />`,
    `<meta name="twitter:description" content="${esc(route.description)}" />`,
    `<meta name="twitter:image" content="${esc(image)}" />`,
    jsonLd(route.schema),
    STATIC_STYLE,
  ].join('\n    ')

  // Idempotent : on retire aussi ce qu'un rendu précédent aurait injecté.
  return template
    .replace(HEAD_TAGS, '')
    .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
    .replace(/\s*<style>#root>\.seo-static[\s\S]*?<\/style>/g, '')
    .replace(/\s*<link rel="alternate" type="text\/plain"[^>]*>/g, '')
    .replace(/(<meta name="viewport"[^>]*>)/, `$1\n    ${head}`)
    .replace(/<div id="root">[\s\S]*?(?=\s*<\/body>)/, `<div id="root"><div class="seo-static">\n${route.body}\n</div></div>`)
}

// /veille -> dist/veille.html ; / -> dist/index.html
// (.htaccess sert le .html correspondant sans redirection vers un slash final)
const outFile = (routePath) =>
  routePath === '/' ? path.join(DIST, 'index.html') : path.join(DIST, `${routePath.slice(1)}.html`)

// ---------------------------------------------------------------------------
// sitemap.xml, robots.txt, llms.txt, llms-full.txt
// ---------------------------------------------------------------------------

function sitemap(routes) {
  const urls = routes.map(r => `  <url>
    <loc>${ORIGIN}${r.path === '/' ? '/' : r.path}</loc>
    <lastmod>${TODAY}</lastmod>
    <priority>${r.priority}</priority>
  </url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}

function llms({ featuredProjects, archivedProjects, workflows }) {
  const line = (p, base = 'project') => `- [${p.title}](${ORIGIN}/${base}/${p.slug}): ${p.type}. ${firstSentence(p.description.fr, 220)}`
  return `# William Peynichou

> ${HOME_DESCRIPTION}

William Peynichou (Bordeaux, France) est Data Scientist / AI Engineer (Harness et Inference Learning), avec un background de développeur full stack.

- Profil : Data Scientist / AI Engineer (Harness et Inference Learning)
- Poste : Data Scientist — Caisse d’Épargne
- Expérience : Développeur Full Stack — L’Atelier (Lead Dev sur l’appel à projets MarsAI, remporté)
- Formation : Master Big Data & IA — Sup de Vinci
- Contact : ${PERSON.email}
- GitHub : ${PERSON.github}
- LinkedIn : ${PERSON.linkedin}

## Projets data science et IA

${featuredProjects.map(p => line(p)).join('\n')}

## Workflows IA

${workflows.map(w => line(w, 'workflow')).join('\n')}

## Pages

- [Veille & recommandations](${ORIGIN}/veille): comptes, chaînes et outils recommandés pour suivre l’IA et le développement.
- [Contact](${ORIGIN}/contact)
- [Description complète pour les LLM](${ORIGIN}/llms-full.txt)

## Optional

${archivedProjects.map(p => line(p)).join('\n')}
`
}

function llmsFull({ projects, workflows, veilleCategories }) {
  const block = (p, base) => `## ${p.title}

- URL : ${ORIGIN}/${base}/${p.slug}
- Type : ${p.type}
- Année : ${p.year}${p.version ? `\n- Version : ${p.version}` : ''}
- Technologies : ${p.technologies.join(', ')}${p.liveLink ? `\n- Site : ${p.liveLink}` : ''}${(p.githubLink || p.githubUrl) ? `\n- Code : ${p.githubLink || p.githubUrl}` : ''}

${p.description.fr}

English: ${p.description.en}
`
  return `# William Peynichou — description complète

> ${HOME_DESCRIPTION}

Data Scientist / AI Engineer (Harness et Inference Learning) à la Caisse d’Épargne, en master Big Data & IA à Sup de Vinci. Ancien développeur full stack à L’Atelier, où il a été Lead Dev sur l’appel à projets MarsAI (remporté). Basé à Bordeaux. Contact : ${PERSON.email} · ${PERSON.github} · ${PERSON.linkedin}

# Projets

${projects.map(p => block(p, 'project')).join('\n')}
# Workflows

${workflows.map(w => block(w, 'workflow')).join('\n')}
# Veille et recommandations

${veilleCategories.map(c => `## ${c.label}\n\n${c.items.map(i => `- ${i.name} (${i.url}) : ${i.note.fr}`).join('\n')}`).join('\n\n')}
`
}

const ROBOTS = `# Moteurs de recherche et robots IA bienvenus : le contenu est public.
User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: MistralAI-User
Allow: /

User-agent: CCBot
Allow: /

Sitemap: ${ORIGIN}/sitemap.xml
`

// ---------------------------------------------------------------------------

distAssets = await fs.readdir(path.join(DIST, 'assets'))
const data = await loadData()
const template = await fs.readFile(path.join(DIST, 'index.html'), 'utf8')
const routes = buildRoutes(data)

for (const route of routes) {
  const file = outFile(route.path)
  await fs.mkdir(path.dirname(file), { recursive: true })
  await fs.writeFile(file, render(template, route))
}

await fs.writeFile(path.join(DIST, 'sitemap.xml'), sitemap(routes))
await fs.writeFile(path.join(DIST, 'robots.txt'), ROBOTS)
await fs.writeFile(path.join(DIST, 'llms.txt'), llms(data))
await fs.writeFile(path.join(DIST, 'llms-full.txt'), llmsFull(data))

console.log(`✓ prerender : ${routes.length} pages, sitemap.xml, robots.txt, llms.txt, llms-full.txt`)
