import { Link } from 'react-router-dom'

export default function Logo({ light = false }) {
  return (
    <Link to="/" className={`logo ${light ? 'logo-light' : ''}`} aria-label="HireHub home">
      <span className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 64 64" width="20" height="20">
          <path d="M20 16v32M44 16v32M20 32h24" stroke="#fff" strokeWidth="8" strokeLinecap="round" fill="none" />
        </svg>
      </span>
      <span className="logo-text">Hire<span>Hub</span></span>
    </Link>
  )
}
