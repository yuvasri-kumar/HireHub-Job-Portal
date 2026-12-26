import { useState } from 'react'
import { Link } from 'react-router-dom'
import ApplyButton from './ApplyButton.jsx'
import { MapPin, Clock, Bookmark, Banknote } from 'lucide-react'

export default function JobCard({ job }) {
  const [saved, setSaved] = useState(false)

  return (
    <article className="job-card">
      <div className="job-card-top">
        <div className="company-logo" style={{ background: job.color }} aria-hidden="true">
          {job.company.charAt(0)}
        </div>
        <div className="job-card-heading">
          <h3><Link to={`/jobs/${job.id}`}>{job.title}</Link></h3>
          <p>{job.company}</p>
        </div>
        <button
          className={`icon-btn ${saved ? 'saved' : ''}`}
          onClick={() => setSaved((s) => !s)}
          aria-pressed={saved}
          aria-label={saved ? 'Remove from saved jobs' : 'Save job'}
        >
          <Bookmark size={18} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <ul className="job-meta">
        <li><MapPin size={15} /> {job.location}</li>
        <li><Banknote size={15} /> {job.salary}</li>
        <li><Clock size={15} /> {job.posted}</li>
      </ul>
      <div className="tag-row">
        <span className="tag tag-purple">{job.type}</span>
        {job.tags.map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>
      <Link to={`/jobs/${job.id}`}>View details</Link>
      <ApplyButton job={job} />
    </article>
  )
}
