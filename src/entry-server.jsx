import { StrictMode } from 'react'
import { prerenderToNodeStream } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import App from './App'

// Rend une route en HTML complet, pages chargées à la demande comprises.
export async function render(path) {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
    { progressiveChunkSize: Number.MAX_SAFE_INTEGER },
  )
  let html = ''
  for await (const chunk of prelude) html += chunk
  return html
}

export { projects, featuredProjects, archivedProjects } from './data/projects'
export { workflows } from './data/workflows'
export { veilleCategories } from './data/veille'
export { vision, visionText } from './data/vision'
export { profile, skillGroups } from './data/profile'
