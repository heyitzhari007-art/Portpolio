import { Route, Routes } from 'react-router-dom'
import PageSections from './PageSections'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<PageSections />} />
      <Route path="/about" element={<PageSections />} />
      <Route path="/skills" element={<PageSections />} />
      <Route path="/projects" element={<PageSections />} />
      <Route path="/contact" element={<PageSections />} />
      <Route path="*" element={<PageSections />} />
    </Routes>
  )
}

export default AppRoutes
