import { Link } from 'react-router-dom'
import { Mail, Globe, Send, MapPin } from 'lucide-react'
import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo light />
          <p>Connecting ambitious people with teams that value them. Find your next role or hire your next great teammate.</p>
          <div className="footer-social">
            <a href="mailto:hello@hirehub.example" aria-label="Email"><Mail size={18} /></a>
            <Link to="/" aria-label="Website"><Globe size={18} /></Link>
            <Link to="/register" aria-label="Newsletter"><Send size={18} /></Link>
          </div>
        </div>
        <div>
          <h4>Job Seekers</h4>
          <Link to="/jobs">Browse jobs</Link>
          <Link to="/register">Create account</Link>
          <Link to="/dashboard/seeker">My applications</Link>
        </div>
        <div>
          <h4>Employers</h4>
          <Link to="/dashboard/employer">Post a job</Link>
          <Link to="/dashboard/employer">Review applicants</Link>
          <Link to="/register">Employer sign up</Link>
        </div>
        <div>
          <h4>Company</h4>
          <Link to="/companies">Companies</Link>
          <Link to="/login">Log in</Link>
          <span className="footer-addr"><MapPin size={15} /> Coimbatore, Tamil Nadu</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} HireHub. All rights reserved.</span>
        <span>Privacy · Terms · Cookies</span>
      </div>
    </footer>
  )
}
