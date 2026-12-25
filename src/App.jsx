import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './component/home'
import { LanguageProvider } from './context/LanguageContext'
import PageMetadata from './component/PageMetadata'
import ScrollManager from './component/ScrollManager'

// Lazy load toutes les pages secondaires (pas la homepage)
const Contact = lazy(() => import('./component/pages/Contact'))
const Photography = lazy(() => import('./component/pages/Photography'))
const Archives = lazy(() => import('./component/pages/Archives'))
const Veille = lazy(() => import('./component/pages/Veille'))
const Vision = lazy(() => import('./component/pages/Vision'))
const TrouveTaBoite = lazy(() => import('./component/pages/TrouveTaBoite'))
const ProjetAtIfit = lazy(() => import('./component/pages/ProjetAt-Ifit'))
const Commis = lazy(() => import('./component/pages/Commis'))
const Fiscalia = lazy(() => import('./component/pages/Fiscalia'))
const ClaakeCode = lazy(() => import('./component/pages/ClaakeCode'))
const RoadNetwork = lazy(() => import('./component/pages/RoadNetwork'))
const RugbyInjuryPredict = lazy(() => import('./component/pages/RugbyInjuryPredict'))
const PortfolioProject = lazy(() => import('./component/pages/PortfolioProject'))
const MarsIA = lazy(() => import('./component/pages/MarsIA'))
const AiCodePipeline = lazy(() => import('./component/pages/AiCodePipeline'))
const CommisAIWorkflow = lazy(() => import('./component/pages/CommisAIWorkflow'))
const BotVeillePyWorkflow = lazy(() => import('./component/pages/BotVeillePyWorkflow'))
const NotFound = lazy(() => import('./component/pages/NotFound'))

function PageLoader() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
    </div>
  )
}

function App() {
  return (
    <LanguageProvider>
      <PageMetadata />
      <Suspense fallback={<PageLoader />}>
        <ScrollManager />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/photography" element={<Photography />} />
          <Route path="/archives" element={<Archives />} />
          <Route path="/veille" element={<Veille />} />
          <Route path="/vision" element={<Vision />} />
          <Route path="/project/claake-code" element={<ClaakeCode />} />
          <Route path="/project/road-network" element={<RoadNetwork />} />
          <Route path="/project/rugby-injury-predict" element={<RugbyInjuryPredict />} />
          <Route path="/project/trouvetaboite" element={<TrouveTaBoite />} />
          <Route path="/project/at-ifit" element={<ProjetAtIfit />} />
          <Route path="/project/commis" element={<Commis />} />
          <Route path="/project/fiscalia" element={<Fiscalia />} />
          <Route path="/project/portfolio" element={<PortfolioProject />} />
          <Route path="/project/mars-ia" element={<MarsIA />} />
          <Route path="/workflow/ai-code-pipeline" element={<AiCodePipeline />} />
          <Route path="/workflow/commis-ai" element={<CommisAIWorkflow />} />
          <Route path="/workflow/bot-veille-py" element={<BotVeillePyWorkflow />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </LanguageProvider>
  )
}

export default App
