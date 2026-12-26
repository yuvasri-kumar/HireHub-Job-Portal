import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function ApplyButton({ job }) {
  const { user, hasApplied } = useAuth()

  if (!user) return <Link to="/login" className="btn btn-outline btn-block">Log in to apply</Link>
  if (user.role !== 'seeker') {
    return <button className="btn btn-outline btn-block" disabled>Only job seekers can apply</button>
  }

  if (hasApplied(job.id)) {
    return <button className="btn btn-success btn-block" disabled>Application sent</button>
  }

  return <Link to={`/apply/${job.id}`} className="btn btn-primary btn-block">Apply now</Link>
}
