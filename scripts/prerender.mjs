// Pré-rendu, exécuté après les deux builds de Vite (navigateur puis serveur).
//
// Chaque route devient un fichier HTML complet : la vraie page, rendue par
// React, avec ses propres balises (title, description, canonical, Open Graph,
// JSON-LD). Le visiteur lit la page avant l'arrivée du JavaScript, et les
// moteurs et robots IA voient le même contenu que lui.
//
// Il génère aussi sitemap.xml, llms.txt et llms-full.txt depuis les mêmes
// données que le site, pour qu'ils ne se désynchronisent jamais.

import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import * as site from '../dist-ssr/entry-server.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'dist')
const ORIGIN = 'https://williampeynichou.fr'
const OG_IMAGE = `${ORIGIN}/og-image.jpg`
const TODAY = new Date().toISOString().slice(0, 10)

const { profile } = site
const fr = profile.fr
const [job, , previousJob] = fr.experiences
const HOME_TITLE = `${profile.name} | ${fr.title} | Portfolio`

// ---------------------------------------------------------------------------
// Utilitaires
// ---------------------------------------------------------------------------

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const firstSentence = (text = '', max = 158) => {
  const first = text.split('\n')[0].trim()
  if (first.length <= max) return first
  const cut = first.slice(0, max)
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`
}

// Les photos de stock (URL complètes) ne servent pas d'image de partage.
const absolute = (url) => (url?.startsWith('/') ? `${ORIGIN}${url}` : undefined)

const jsonLd = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`

const SKILLS = site.skillGroups.flatMap(group => group.skills.map(skill => skill.name.fr ?? skill.name))

const personRef = { '@id': `${ORIGIN}/#person` }

const personNode = {
  '@type': 'Person',
  '@id': `${ORIGIN}/#person`,
  name: profile.name,
  url: `${ORIGIN}/`,
  image: OG_IMAGE,
  email: `mailto:${profile.email}`,
  jobTitle: fr.title,
  description: fr.metaDescription,
  address: { '@type': 'PostalAddress', addressLocality: 'Bordeaux', addressCountry: 'FR' },
  worksFor: { '@type': 'Organization', name: 'Caisse d’Épargne Aquitaine Poitou-Charentes' },
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Sup de Vinci' },
  alumniOf: [
    { '@type': 'EducationalOrganization', name: 'La Plateforme' },
    { '@type': 'EducationalOrganization', name: 'ISCOD' },
    { '@type': 'CollegeOrUniversity', name: 'Université de Bordeaux' },
  ],
  hasOccupation: {
    '@type': 'Occupation',
    name: 'Ingénieur IA',
    occupationLocation: { '@type': 'City', name: 'Bordeaux' },
    skills: SKILLS.join(', '),
  },
  knowsAbout: SKILLS,
  knowsLanguage: ['fr', 'en'],
  sameAs: [profile.github, profile.linkedin],
}

const websiteNode = {
  '@type': 'WebSite',
  '@id': `${ORIGIN}/#website`,
  url: `${ORIGIN}/`,
  name: 'Portfolio de William Peynichou',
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
// Construction des pages
// ---------------------------------------------------------------------------

function buildRoutes({ projects, featuredProjects, archivedProjects, workflows, veilleCategories, vision }) {
  const routes = []

  routes.push({
    path: '/',
    title: HOME_TITLE,
    description: fr.metaDescription,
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
          name: 'Portfolio de William Peynichou',
          inLanguage: 'fr-FR',
          isPartOf: { '@id': `${ORIGIN}/#website` },
          mainEntity: personRef,
          dateModified: TODAY,
        },
        {
          '@type': 'ItemList',
          name: 'Projets sélectionnés',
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

  routes.push({
    path: '/vision',
    title: 'Ma vision de l’ingénierie | William Peynichou',
    description: `${vision.fr.title}. Être un bon ingénieur demande d’être plus proche de l’humain que de la machine.`,
    image: `${ORIGIN}/og-vision.jpg`,
    type: 'article',
    priority: '0.9',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          '@id': `${ORIGIN}/vision#article`,
          headline: vision.fr.title,
          url: `${ORIGIN}/vision`,
          mainEntityOfPage: `${ORIGIN}/vision`,
          image: `${ORIGIN}/og-vision.jpg`,
          author: personRef,
          publisher: personRef,
          inLanguage: 'fr-FR',
        },
        breadcrumb([{ name: 'Accueil', path: '/' }, { name: 'Vision', path: '/vision' }]),
        personNode,
      ],
    },
  })

  for (const p of projects) {
    const url = `${ORIGIN}/project/${p.slug}`
    const isFeatured = featuredProjects.includes(p)
    const isApp = Boolean(p.downloadLink)
    routes.push({
      path: `/project/${p.slug}`,
      title: `${p.title} | ${p.type.fr} | William Peynichou`,
      description: firstSentence(p.description.fr),
      image: absolute(p.image),
      type: 'article',
      priority: isFeatured ? '0.9' : '0.5',
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': isApp ? 'SoftwareApplication' : 'CreativeWork',
            '@id': `${url}#project`,
            name: p.title,
            headline: `${p.title} | ${p.type.fr}`,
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
      title: `${w.title} | ${w.type.fr} | William Peynichou`,
      description: firstSentence(w.description.fr),
      type: 'article',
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
    title: 'Archives, projets full stack | William Peynichou',
    description: 'Projets full stack et front-end de William Peynichou : TrouveTaBoite, MarsIA, Portfolio.',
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
    description: 'Contacter William Peynichou, Ingénieur IA et Data Scientist basé à Bordeaux.',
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

  routes.push({
    path: '/404',
    title: 'Page introuvable | William Peynichou',
    description: 'Cette page n’existe pas.',
    noindex: true,
    schema: { '@context': 'https://schema.org', '@graph': [websiteNode] },
  })

  return routes
}

// ---------------------------------------------------------------------------
// Rendu HTML
// ---------------------------------------------------------------------------

const HEAD_TAGS = /\s*<(title>[\s\S]*?<\/title|meta\s+(name|property)="(description|robots|author|og:[^"]+|twitter:[^"]+)"[^>]*|link\s+rel="canonical"[^>]*)>/g

async function render(template, route) {
  const url = `${ORIGIN}${route.path === '/' ? '/' : route.path}`
  const image = route.image || OG_IMAGE
  const html = await site.render(route.path)
  const head = [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    `<meta name="author" content="${profile.name}" />`,
    `<meta name="robots" content="${route.noindex ? 'noindex' : 'index, follow, max-image-preview:large, max-snippet:-1'}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" type="text/plain" title="llms.txt" href="/llms.txt" />`,
    `<meta property="og:type" content="${route.type || 'website'}" />`,
    `<meta property="og:site_name" content="Portfolio de William Peynichou" />`,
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
  ].join('\n    ')

  return template
    .replace(HEAD_TAGS, '')
    .replace(/(<meta name="viewport"[^>]*>)/, (viewport) => `${viewport}\n    ${head}`)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)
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

function llms({ featuredProjects, archivedProjects, workflows, vision }) {
  const line = (p, base = 'project') => `- [${p.title}](${ORIGIN}/${base}/${p.slug}): ${p.type.fr}. ${firstSentence(p.description.fr, 220)}`
  return `# William Peynichou

> ${fr.metaDescription}

${fr.summary.join('\n\n')}

- Profil : ${fr.title}
- Poste : ${job.role}, ${job.place} (${job.period})
- Expérience : ${previousJob.role}, ${previousJob.place} (${previousJob.period})
${fr.education.map(item => `- Formation : ${item.title}, ${item.place} (${item.period})`).join('\n')}
- Langues : ${fr.languages}
- CV : ${ORIGIN}${profile.cv.fr} (français), ${ORIGIN}${profile.cv.en} (anglais)
- Contact : ${profile.email}
- GitHub : ${profile.github}
- LinkedIn : ${profile.linkedin}

## Projets sélectionnés

${featuredProjects.map(p => line(p)).join('\n')}

## Workflows IA

${workflows.map(w => line(w, 'workflow')).join('\n')}

## Pages

- [Ma vision de l’ingénierie](${ORIGIN}/vision): ${vision.fr.title}.
- [Veille & recommandations](${ORIGIN}/veille): comptes, chaînes et outils recommandés pour suivre l’IA et le développement.
- [Contact](${ORIGIN}/contact)
- [Description complète pour les LLM](${ORIGIN}/llms-full.txt)

## Optional

${archivedProjects.map(p => line(p)).join('\n')}
`
}

function llmsFull({ projects, workflows, veilleCategories, vision, visionText }) {
  const block = (p, base) => `## ${p.title}

- URL : ${ORIGIN}/${base}/${p.slug}
- Type : ${p.type.fr}
- Année : ${p.year}
- Technologies : ${p.technologies.join(', ')}${p.liveLink ? `\n- Site : ${p.liveLink}` : ''}${(p.githubLink || p.githubUrl) ? `\n- Code : ${p.githubLink || p.githubUrl}` : ''}

${p.description.fr}

English: ${p.description.en}
`
  return `# William Peynichou, description complète

> ${fr.metaDescription}

${fr.summary.join('\n\n')}

Contact : ${profile.email} · ${profile.github} · ${profile.linkedin}

# Parcours

${fr.experiences.map(item => `## ${item.role}\n\n${item.place}, ${item.period}\n\n${item.points.map(point => `- ${point}`).join('\n')}`).join('\n\n')}

# Vision

${visionText(vision.fr)}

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

const template = await fs.readFile(path.join(DIST, 'index.html'), 'utf8')
const routes = buildRoutes(site)

for (const route of routes) {
  const file = outFile(route.path)
  await fs.mkdir(path.dirname(file), { recursive: true })
  await fs.writeFile(file, await render(template, route))
}

await fs.writeFile(path.join(DIST, 'sitemap.xml'), sitemap(routes.filter(route => !route.noindex)))
await fs.writeFile(path.join(DIST, 'robots.txt'), ROBOTS)
await fs.writeFile(path.join(DIST, 'llms.txt'), llms(site))
await fs.writeFile(path.join(DIST, 'llms-full.txt'), llmsFull(site))

console.log(`✓ prerender : ${routes.length} pages, sitemap.xml, robots.txt, llms.txt, llms-full.txt`)
