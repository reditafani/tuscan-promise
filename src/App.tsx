import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { routes } from './data/site'
import AboutPage from './pages/AboutPage'
import HomePage from './pages/HomePage'
import InquirePage from './pages/InquirePage'
import NotFoundPage from './pages/NotFoundPage'
import PortfolioPage from './pages/PortfolioPage'
import ServicesPage from './pages/ServicesPage'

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
