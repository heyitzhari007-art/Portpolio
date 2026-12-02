
import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import SwarmCursor from './components/SwarmCursor'
import AppRoutes from './components/AppRoutes'

function App() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    const navigation = performance.getEntriesByType('navigation')[0]

    if (navigation?.type === 'reload' && pathname !== '/') {
      navigate('/', { replace: true })
    }
  }, [])

  useEffect(() => {
    const sectionIds = {
      '/': 'home',
      '/about': 'about',
      '/skills': 'skills',
      '/projects': 'projects',
      '/contact': 'contact',
    }

    const section = document.getElementById(sectionIds[pathname])

    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }, [pathname])

  return (
    <SwarmCursor
      count={800}
      size={2.6}
      spread={90}
      swirl={0.6}
      clickEffect="burst"
      style={{ height: 'auto', minHeight: '100vh', overflow: 'visible' }}
    >
      <Navbar navigate={navigate} />

      <AppRoutes />
    </SwarmCursor>
  )
}

export default App
