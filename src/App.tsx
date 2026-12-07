import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import ProjectCard from './components/ProjectCard'
import type { ProjectData } from './types'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import AboutMe from './components/AboutMe'
import PhotosPage from './pages/PhotosPage'
import ScrollToTop from './components/ScrollToTop'
import JumpshotPage from './pages/JumpshotPage'
import VSPage from './pages/VSPage'
import ContactPage from './pages/ContactPage'

export default function App() {
  const [projects, setProjects] = useState<ProjectData[] | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch('/data/projects.json')
      .then(res => {
        if (!res.ok) throw new Error('Failed to load')
        return res.json()
      })
      .then((data: { projects: ProjectData[] }) => setProjects(data.projects))
      .catch(() => setError(true))
  }, [])


  return (
    <> 
      <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <Sidebar />
              <main>
                <AboutMe/>
                {error ? (
                  <p>Error: could not load projects.</p>
                ) : projects ? (
                  <section className="projects">
                    <h2>Projects</h2>
                    <h3>Click cards for more information</h3>
                    <div className="project-container">
                      {projects?.map(project => (
                        <ProjectCard key={project.id} {...project} />
                      ))}
                    </div>
                  </section>
                  ) : (
                  <p>Loading…</p>
                )}
              </main>
            </>}
        />
        <Route
          path="/jumpshot"
          element={
            <>
              <Header />
              <Sidebar />
              <main>
                <JumpshotPage />
              </main>
            </>}
        />
        <Route
          path="/vintage-story-mod"
          element={
            <>
              <Header />
              <Sidebar />
              <main>
                <VSPage />
              </main>
            </>}
        />
        <Route
          path="/photography-portfolio"
          element={
            <>
              <Header />
              <Sidebar />
              <main>
                <PhotosPage />
              </main>
            </>}
        />
        <Route
          path="/contact"
          element={
            <>
              <Header />
              <Sidebar />
              <main>
                <ContactPage />
              </main>
            </>}
        />
        {/* <Route path="/:itemName" element={<ItemsPage inventory={inventory} />} /> */}
      </Routes>

      <footer className="footer">
        <small>&copy; John Ficek</small>
      </footer>
    </>
  )
}

