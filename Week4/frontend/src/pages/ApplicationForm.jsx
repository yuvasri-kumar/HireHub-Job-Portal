import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, FileText, UploadCloud, CheckCircle2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import { api, useApi } from '../utils/api.js'

export default function ApplicationForm() {
  const { id } = useParams()
  const { user, hasApplied, refreshApplications } = useAuth()
  const { data: job, error: jobError } = useApi(`/jobs/${id}`)
  const [form, setForm] = useState({ fullName: user?.name || '', dateOfBirth: '', phone: '', address: '' })
  const [resume, setResume] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }))

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (!resume) return setError('Please attach your resume before submitting.')
    if (!['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(resume.type)
      && !/\.(pdf|doc|docx)$/i.test(resume.name)) return setError('Resume must be a PDF, DOC or DOCX file.')
    if (resume.size > 5 * 1024 * 1024) return setError('Resume must be 5 MB or smaller.')

    const body = new FormData()
    body.append('fullName', form.fullName.trim())
    body.append('dateOfBirth', form.dateOfBirth)
    body.append('phone', form.phone.trim())
    body.append('address', form.address.trim())
    body.append('resume', resume)
    setBusy(true)
    try {
      await api(`/jobs/${id}/applications`, { method: 'POST', body })
      await refreshApplications()
      setSubmitted(true)
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }

  if (jobError === 'Job not found.') return <section className="section"><div className="container"><h2>Job not found</h2><Link to="/jobs">Browse jobs</Link></div></section>
  if (!job) return <section className="section"><div className="container"><p>{jobError || 'Loading application…'}</p></div></section>
  if (hasApplied(job.id) && !submitted) return <section className="section"><div className="container"><div className="application-card"><h1>Already applied</h1><p>You have already submitted an application for this role.</p><Link className="btn btn-primary" to="/dashboard/seeker">View my applications</Link></div></div></section>

  return (
    <section className="section application-section">
      <div className="container application-container">
        <Link to={`/jobs/${job.id}`} className="application-back"><ArrowLeft size={16} /> Back to job details</Link>
        <div className="application-heading">
          <span className="application-eyebrow">JOB APPLICATION</span>
          <h1>{submitted ? 'Application submitted' : 'Apply for this position'}</h1>
          <p>{submitted ? 'Your application has been saved successfully.' : 'Complete your details and attach your resume to apply.'}</p>
        </div>

        {submitted ? (
          <div className="application-card application-success">
            <CheckCircle2 size={48} />
            <h2>You're all set!</h2>
            <p>Your application for <strong>{job.title}</strong> at <strong>{job.company}</strong> has been submitted.</p>
            <div className="application-success-actions">
              <Link className="btn btn-primary" to="/dashboard/seeker">View my applications</Link>
              <Link className="btn btn-outline" to="/jobs">Browse more jobs</Link>
            </div>
          </div>
        ) : (
          <form className="application-card" onSubmit={submit}>
            <div className="application-job-summary">
              <div className="company-logo" style={{ background: job.color }}>{job.company.charAt(0)}</div>
              <div><h2>{job.title}</h2><p>{job.company} · {job.location}</p></div>
            </div>
            <div className="application-divider" />
            <div className="application-form-title"><span>01</span><div><h2>Personal information</h2><p>Enter your contact details accurately.</p></div></div>
            <div className="application-fields">
              <div className="field"><label htmlFor="fullName">Full name *</label><input className="plain-input" id="fullName" name="fullName" value={form.fullName} onChange={update} minLength="2" maxLength="100" required /></div>
              <div className="field"><label htmlFor="email">Email address</label><input className="plain-input" id="email" value={user?.email || ''} readOnly /></div>
              <div className="field"><label htmlFor="dateOfBirth">Date of birth *</label><input className="plain-input" id="dateOfBirth" name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={update} max={new Date().toISOString().slice(0, 10)} required /></div>
              <div className="field"><label htmlFor="phone">Phone number *</label><input className="plain-input" id="phone" name="phone" type="tel" value={form.phone} onChange={update} pattern="[0-9+() .-]{7,20}" placeholder="Enter your phone number" required /></div>
              <div className="field application-address"><label htmlFor="address">Full address *</label><textarea className="plain-input" id="address" name="address" rows="3" value={form.address} onChange={update} maxLength="500" placeholder="House / street, city, state, postal code" required /></div>
            </div>
            <div className="application-divider" />
            <div className="application-form-title"><span>02</span><div><h2>Resume</h2><p>Upload your latest resume (PDF, DOC or DOCX, up to 5 MB).</p></div></div>
            <label className="resume-upload" htmlFor="resumeFile">
              <UploadCloud size={28} />
              <strong>{resume ? resume.name : 'Choose your resume'}</strong>
              <span>{resume ? `${(resume.size / 1024 / 1024).toFixed(2)} MB · Click to change` : 'Click to browse files from your device'}</span>
              <input id="resumeFile" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={(e) => setResume(e.target.files?.[0] || null)} hidden />
            </label>
            {error && <p className="application-error" role="alert">{error}</p>}
            <div className="application-submit-row">
              <p><FileText size={15} /> Your details are shared with the employer for this application.</p>
              <button className="btn btn-primary btn-lg" type="submit" disabled={busy}>{busy ? 'Submitting…' : 'Submit application'}</button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
