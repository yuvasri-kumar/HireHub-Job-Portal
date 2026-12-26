import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Auth from './pages/Auth.jsx'
import Dashboard from './pages/Dashboard.jsx'
import FindJobs from './pages/FindJobs.jsx'
import Companies from './pages/Companies.jsx'
import JobDetails from './pages/JobDetails.jsx'
import ApplicationForm from './pages/ApplicationForm.jsx'
import { useAuth } from './context/AuthContext.jsx'
import NotFound from './pages/NotFound.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

// Sends visitors to login, and logged-in users to the dashboard for their own role
function Protected({ role, children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (user.role !== role) return <Navigate to={`/dashboard/${user.role}`} replace />
  return children
}

export default function App() {
  const { user } = useAuth()
  const { pathname } = useLocation()
  const isAuth = pathname === '/login' || pathname === '/register'

  return (
    <div className="app">
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<FindJobs />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/apply/:id" element={<Protected role="seeker"><ApplicationForm /></Protected>} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/login" element={<Auth key="login" mode="login" />} />
          <Route path="/register" element={<Auth key="register" mode="register" />} />
          <Route path="/dashboard" element={<Navigate to={user ? `/dashboard/${user.role}` : '/login'} replace />} />
          <Route path="/dashboard/employer" element={<Protected role="employer"><Dashboard role="employer" /></Protected>} />
          <Route path="/dashboard/seeker" element={<Protected role="seeker"><Dashboard role="seeker" /></Protected>} />
          <Route path="/dashboard/admin" element={<Protected role="admin"><AdminDashboard /></Protected>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isAuth && <Footer />}
    </div>
  )
}
