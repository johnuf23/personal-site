import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import ProjectCard from './components/ProjectCard'
import type { ProjectData } from './types'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
/* import ItemsPage from './pages/ItemsPage'*/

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
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <Sidebar />
              <main>
                {error ? (
                  <p>Error: could not load projects.</p>
                ) : projects ? (
                  <div className="project-container">
                  {projects?.map(project => (
                    <ProjectCard key={project.id} {...project} />
                  ))}
                </div>
                ) : (
                  <p>Loading…</p>
                )}
              </main>
            </>
          }
        />
        {/* <Route path="/:itemName" element={<ItemsPage inventory={inventory} />} /> */}
      </Routes>

      <footer className="footer">
        <small>&copy; John Ficek</small>
      </footer>
    </>
  )
}

