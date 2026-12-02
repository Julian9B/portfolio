import { useEffect, useState } from 'react'
import { projects } from '../data/projects.js'

function readProjectId() {
  const match = window.location.hash.match(/^#project\/([^/]+)$/)
  return match ? match[1] : null
}

export function useProjectRoute() {
  const [projectId, setProjectId] = useState(readProjectId)
  const activeProject = projects.find((project) => project.id === projectId) ?? null

  useEffect(() => {
    function syncProjectFromHash() {
      setProjectId(readProjectId())
    }

    window.addEventListener('hashchange', syncProjectFromHash)
    return () => window.removeEventListener('hashchange', syncProjectFromHash)
  }, [])

  useEffect(() => {
    if (projectId && !activeProject) {
      const invalidHash = `#project/${projectId}`
      if (window.location.hash === invalidHash) {
        window.history.replaceState(
          null,
          '',
          `${window.location.pathname}${window.location.search}`,
        )
      }
      return
    }

    if (activeProject) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }

    if (!window.location.hash) return

    const targetId = window.location.hash.slice(1)
    window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: targetId === 'projects' ? 'instant' : 'smooth',
      })
    })
  }, [activeProject, projectId])

  return activeProject
}
