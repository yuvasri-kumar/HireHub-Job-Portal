import { Link, useParams } from 'react-router-dom'
import { MapPin, Clock, Banknote } from 'lucide-react'
import ApplyButton from '../components/ApplyButton.jsx'
import NotFound from './NotFound.jsx'
import { useApi } from '../utils/api.js'

export default function JobDetails() {
  const { id } = useParams()
  const { data: job, error } = useApi(`/jobs/${id}`)
  if (error === 'Job not found.') return <NotFound />
  if (!job) return <section className="section"><div className="container"><p>{error || 'Loading…'}</p></div></section>

  return (
    <section className="section">
      <div className="container job-detail">
        <Link to="/jobs">Back to all jobs</Link>
        <div className="panel">
          <h1>{job.title}</h1>
          <p>{job.company}</p>
          <ul className="job-meta">
            <li><MapPin size={15} /> {job.location}</li>
            <li><Banknote size={15} /> {job.salary}</li>
            <li><Clock size={15} /> {job.posted}</li>
          </ul>
          <h3>About the role</h3>
          {/* sanitised by the server before it is stored */}
          <div dangerouslySetInnerHTML={{ __html: job.description }} />
          <h3>Skills</h3>
          <div className="tag-row">{job.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
          <ApplyButton job={job} />
        </div>
      </div>
    </section>
  )
}
