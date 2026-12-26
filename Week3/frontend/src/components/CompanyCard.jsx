import { Link } from 'react-router-dom'

export default function CompanyCard({ company: c }) {
  return (
    <Link to={`/jobs?company=${encodeURIComponent(c.name)}`} className="company-card">
      <div className="company-logo lg" style={{ background: c.color }} aria-hidden="true">{c.name.charAt(0)}</div>
      <div>
        <h3>{c.name}</h3>
        <p>{c.industry}</p>
      </div>
      <span className="tag tag-purple">View jobs</span>
    </Link>
  )
}
