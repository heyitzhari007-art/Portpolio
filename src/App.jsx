
import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import AppRoutes from './components/AppRoutes'

const sectionIds = {
  '/': 'home',
  '/about': 'about',
  '/skills': 'skills',
  '/projects': 'projects',
  '/contact': 'contact',
}

function App() {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const initialLoadWasReload = useRef(
    performance.getEntriesByType('navigation')[0]?.type === 'reload'
  )

  useEffect(() => {
    if (initialLoadWasReload.current && pathname !== '/') {
      initialLoadWasReload.current = false
      navigate('/', { replace: true })
      return
    }

    initialLoadWasReload.current = false

    const section = document.getElementById(sectionIds[pathname] ?? 'home')

    section?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [pathname, navigate])

  return <AppRoutes />
}

export default App
