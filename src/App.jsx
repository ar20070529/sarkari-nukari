import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout/Layout'
import HomePage from './pages/HomePage'
import RegisterPage from './pages/RegisterPage'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import DailyNotificationsPage from './pages/DailyNotificationsPage'
import JobDetailsPage from './pages/JobDetailsPage'
import EligibilityFilterPage from './pages/EligibilityFilterPage'
import ExamPreparationPage from './pages/ExamPreparationPage'
import ExamCalendarPage from './pages/ExamCalendarPage'
import AdmitCardsPage from './pages/AdmitCardsPage'
import ResultsPage from './pages/ResultsPage'
import SavedJobsPage from './pages/SavedJobsPage'
import ProfilePage from './pages/ProfilePage'
import LogoutPage from './pages/LogoutPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />

            {/* Dashboard routes */}
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/dashboard/notifications" element={<DailyNotificationsPage />} />
            <Route path="/dashboard/job/:id" element={<JobDetailsPage />} />
            <Route path="/dashboard/eligibility" element={<EligibilityFilterPage />} />
            <Route path="/dashboard/preparation" element={<ExamPreparationPage />} />
            <Route path="/dashboard/calendar" element={<ExamCalendarPage />} />
            <Route path="/dashboard/results" element={<ResultsPage />} />
            <Route path="/dashboard/admit-cards" element={<AdmitCardsPage />} />
            <Route path="/dashboard/saved" element={<SavedJobsPage />} />
            <Route path="/dashboard/profile" element={<ProfilePage />} />
            <Route path="/dashboard/logout" element={<LogoutPage />} />

            {/* Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  )
}

export default App
