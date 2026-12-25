import Header from './layout/header'
import Footer from './layout/footer'
import Opener from './opener/opener'
import ProjectsPresentation from './ProjectsPresentation'
import WorkflowSection from './WorkflowSection'
import Stacks from './Stacks'
import ProfileSection from './ProfileSection'
import VisionSection from './VisionSection'
import ExperienceSection from './ExperienceSection'
import VeilleSection from './VeilleSection'
import { PhotographySection, ArchivesSection } from './ExtraSections'

const Home = () => (
  <div className="relative font-sans">
    <Header />
    <main>
      <Opener />
      {/* Le contenu passe par-dessus l'accueil, qui reste fixe derrière. */}
      <div className="relative z-10 mt-[100vh] rounded-t-[3rem] bg-black">
        <ProjectsPresentation />
        <VisionSection />
        <ExperienceSection />
        <Stacks />
        <ProfileSection />
        <WorkflowSection />
        <VeilleSection />
        <PhotographySection />
        <ArchivesSection />
      </div>
    </main>
    <div className="relative z-10 bg-black">
      <Footer />
    </div>
  </div>
)

export default Home
