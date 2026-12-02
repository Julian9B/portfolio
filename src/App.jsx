import ContactFooter from './components/ContactFooter.jsx'
import HomePage from './components/HomePage.jsx'
import ProjectDetails from './components/ProjectDetails.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import { useProjectRoute } from './hooks/useProjectRoute.js'

function App() {
  const activeProject = useProjectRoute()

  return (
    <div className="page-shell">
      <SiteHeader activeProject={activeProject} />
      <main>
        {activeProject ? (
          <ProjectDetails key={activeProject.id} project={activeProject} />
        ) : (
          <HomePage />
        )}
      </main>
      <ContactFooter activeProject={activeProject} />
    </div>
  )
}

export default App
