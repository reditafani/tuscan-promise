import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { routes } from './data/site'
import HomePage from './pages/HomePage'

// Home ships in the first bundle; inner pages load on demand.
const ServicesPage = lazy(() => import('./pages/ServicesPage'))
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const InquirePage = lazy(() => import('./pages/InquirePage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path={routes.home} element={<HomePage />} />
        <Route path={routes.services} element={<ServicesPage />} />
        <Route path={routes.portfolio} element={<PortfolioPage />} />
        <Route path={routes.about} element={<AboutPage />} />
        <Route path={routes.inquire} element={<InquirePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
