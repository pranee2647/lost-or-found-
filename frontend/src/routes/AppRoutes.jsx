import { Route, Routes } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout'
import ChatPage from '../pages/ChatPage'
import DashboardPage from '../pages/DashboardPage'
import HomePage from '../pages/HomePage'
import MatchesPage from '../pages/MatchesPage'
import NotFoundPage from '../pages/NotFoundPage'
import ReportFoundPage from '../pages/ReportFoundPage'
import ReportLostPage from '../pages/ReportLostPage'

/**
 * Centralized application route map wrapped in the shared AppLayout shell.
 */
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/report-lost" element={<ReportLostPage />} />
        <Route path="/report-found" element={<ReportFoundPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/matches" element={<MatchesPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

