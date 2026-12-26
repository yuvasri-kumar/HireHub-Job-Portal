import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Briefcase, FileText, PlusCircle, CheckCircle2, Search, ClipboardList,
  X, Send,
} from 'lucide-react'
import StatCard from '../components/StatCard.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { categories } from '../data/jobs.js'
import { useAuth } from '../context/AuthContext.jsx'
import { api, useApi } from '../utils/api.js'
import RichTextEditor from '../components/RichTextEditor.jsx'

const emptyJob = { title: '', company: '', location: '', type: 'Full-time', salary: '', category: 'Engineering', tags: '', description: '' }

function EmployerView() {
  const jobs = useApi('/employer/jobs')
  const [filter, setFilter] = useState('')
  const applications = useApi(`/applications${filter && `?status=${filter}`}`)
  const [form, setForm] = useState(null)
  const [toast, setToast] = useState('')
  const [error, setError] = useState('')
  const list = jobs.data || []

  const field = (name) => ({ id: `job-${name}`, className: 'plain-input', value: form[name], onChange: (e) => setForm((f) => ({ ...f, [name]: e.target.value })) })

  // Runs a request, then refreshes both tables
  const run = async (request, message) => {
    setError('')
    try {
      await request()
      setToast(message)
      setTimeout(() => setToast(''), 3000)
      jobs.reload()
      applications.reload()
      return true
    } catch (e) {
      setError(e.message)
      return false
    }
  }

  const submit = async (e) => {
    e.preventDefault()
    const body = { ...form, tags: form.tags.split(',') }
    const saved = await run(
      () => api(form.id ? `/jobs/${form.id}` : '/jobs', { method: form.id ? 'PUT' : 'POST', body }),
      form.id ? 'Job updated.' : 'Job posted successfully.',
    )
    if (saved) setForm(null)
  }

  const remove = (job) => window.confirm(`Delete "${job.title}" and its applications?`)
    && run(() => api(`/jobs/${job.id}`, { method: 'DELETE' }), 'Job deleted.')

  const download = async (a) => {
    try {
      const url = URL.createObjectURL(await api(`/applications/${a.id}/resume`, { blob: true }))
      Object.assign(document.createElement('a'), { href: url, download: a.resumeName }).click()
      URL.revokeObjectURL(url)
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <>
      <div className="stat-grid">
        <StatCard icon={Briefcase} label="Jobs Posted" value={list.length} hint="Your listings" />
        <StatCard icon={FileText} label="Applications" value={list.reduce((sum, j) => sum + j.applicants, 0)} hint="Across all jobs" tone="blue" />
        <button className="stat-card stat-action" onClick={() => setForm(form ? null : emptyJob)} aria-expanded={!!form}>
          <span className="stat-icon tone-green">{form ? <X size={22} /> : <PlusCircle size={22} />}</span>
          <div>
            <p className="stat-label">Quick action</p>
            <p className="stat-value small">{form ? 'Close form' : 'Post a Job'}</p>
          </div>
        </button>
      </div>

      {toast && <div className="toast" role="status"><CheckCircle2 size={18} /> {toast}</div>}
      {(error || jobs.error || applications.error) && <p className="error" role="alert">{error || jobs.error || applications.error}</p>}

      {form && (
        <form key={form.id || 'new'} className="panel post-form" onSubmit={submit}>
          <h3>{form.id ? 'Edit job' : 'Post a new job'}</h3>
          <div className="form-grid">
            {[['title', 'Job title', true], ['company', 'Company', true], ['location', 'Location', true], ['salary', 'Salary range'], ['tags', 'Skills (comma separated)']].map(([name, label, required]) => (
              <div className="field" key={name}><label htmlFor={`job-${name}`}>{label}</label><input {...field(name)} required={required} /></div>
            ))}
            <div className="field"><label htmlFor="job-type">Job type</label>
              <select {...field('type')}><option>Full-time</option><option>Part-time</option><option>Contract</option><option>Remote</option></select></div>
            <div className="field"><label htmlFor="job-category">Category</label>
              <select {...field('category')}>{categories.map((c) => <option key={c.name}>{c.name}</option>)}</select></div>
          </div>
          <RichTextEditor initialValue={form.description} onChange={(description) => setForm((f) => ({ ...f, description }))} />
          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={() => setForm(null)}>Cancel</button>
            <button type="submit" className="btn btn-primary"><Send size={16} /> {form.id ? 'Save changes' : 'Publish job'}</button>
          </div>
        </form>
      )}

      <div className="two-col">
        <section className="panel">
          <h3>Your job posts</h3>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Role</th><th>Location</th><th>Applicants</th><th>Actions</th></tr></thead>
              <tbody>
                {list.map((j) => (
                  <tr key={j.id}>
                    <td><strong>{j.title}</strong><small>Posted {j.posted}</small></td>
                    <td>{j.location}</td>
                    <td>{j.applicants}</td>
                    <td><div className="tag-row">
                      <button className="tag" onClick={() => setForm({ ...j, tags: j.tags.join(', ') })}>Edit</button>
                      <button className="tag" onClick={() => remove(j)}>Delete</button>
                    </div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="panel">
          <h3>Applications</h3>
          <select className="plain-input" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by status">
            <option value="">All statuses</option><option>Pending</option><option>Shortlisted</option><option>Rejected</option>
          </select>
          {applications.data?.length === 0 && <p>No applications to show.</p>}
          <ul className="list">
            {(applications.data || []).map((a) => (
              <li key={a.id}>
                <span className="avatar">{(a.fullName || a.name).charAt(0)}</span>
                <div><strong>{a.fullName || a.name}</strong><small>{a.title} · {a.email}</small><small>DOB: {a.dateOfBirth || '—'} · Phone: {a.phone || '—'}</small><small>Address: {a.address || '—'}</small>
                  <div className="tag-row">
                    <button className="tag" onClick={() => download(a)}>Resume</button>
                    <select className="tag" value={a.status} aria-label={`Status for ${a.fullName || a.name}`}
                      onChange={(e) => run(() => api(`/applications/${a.id}`, { method: 'PATCH', body: { status: e.target.value } }), 'Status updated.')}>
                      <option>Pending</option><option>Shortlisted</option><option>Rejected</option>
                    </select>
                  </div>
                </div>
                <StatusBadge status={a.status} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}

function SeekerView() {
  const { applications } = useAuth()
  const seekerApplications = applications.map((a) => ({
    ...a, posted: new Date(a.applied.replace(' ', 'T') + 'Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
  }))
  const shortlisted = seekerApplications.filter((a) => a.status === 'Shortlisted')
  return (
    <>
      <div className="stat-grid">
        <StatCard icon={ClipboardList} label="Applied Jobs" value={seekerApplications.length} hint="Your applications" />
        <StatCard icon={CheckCircle2} label="Shortlisted Jobs" value={shortlisted.length} hint="Interviews pending" tone="green" />
        <Link to="/jobs" className="stat-card stat-action">
          <span className="stat-icon tone-blue"><Search size={22} /></span>
          <div>
            <p className="stat-label">Quick action</p>
            <p className="stat-value small">Browse Jobs</p>
          </div>
        </Link>
      </div>
      <div className="two-col">
        <section className="panel">
          <h3>Applied jobs</h3>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Role</th><th>Company</th><th>Applied</th><th>Status</th></tr></thead>
              <tbody>
                {seekerApplications.map((a) => (
                  <tr key={a.id}>
                    <td><strong>{a.title}</strong></td>
                    <td>{a.company}</td>
                    <td>{a.posted}</td>
                    <td><StatusBadge status={a.status} /></td>
                  </tr>
                ))}
                {seekerApplications.length === 0 && <tr><td colSpan="4" className="table-empty">No applications yet. <Link to="/jobs">Browse jobs</Link></td></tr>}
              </tbody>
            </table>
          </div>
        </section>
        <section className="panel">
          <h3>Shortlisted</h3>
          {shortlisted.length === 0 && <p>Nothing shortlisted yet.</p>}
          <ul className="list">
            {shortlisted.map((a) => (
              <li key={a.id}>
                <span className="avatar">{a.company.charAt(0)}</span>
                <div><strong>{a.title}</strong><small>{a.company}</small></div>
                <StatusBadge status={a.status} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}

export default function Dashboard({ role }) {
  const { user } = useAuth()
  return (
    <section className="dashboard">
      <div className="dash-banner">
        <div className="container">
          <h1>{role === 'employer' ? 'Employer dashboard' : 'Job seeker dashboard'}</h1>
          <p>Welcome, {user.name}.</p>
        </div>
      </div>
      <div className="container dash-body">
        {role === 'employer' ? <EmployerView /> : <SeekerView />}
      </div>
    </section>
  )
}
