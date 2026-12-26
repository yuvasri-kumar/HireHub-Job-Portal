import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Building2, Users, Briefcase, ShieldCheck, Quote } from 'lucide-react'
import SearchBar from '../components/SearchBar.jsx'
import JobCard from '../components/JobCard.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import CategoryIcon from '../components/CategoryIcon.jsx'
import { categories, testimonials } from '../data/jobs.js'

import { useApi } from '../utils/api.js'

export default function Home() {
  const navigate = useNavigate()
  const { data: jobs } = useApi('/jobs')
  const findJobs = (params) => navigate(`/jobs?${new URLSearchParams(params)}`)
  const handleSearch = ({ title, location }) => findJobs({ q: title, loc: location })

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <span className="hero-pill"><ShieldCheck size={15} /> 12,000+ verified openings this week</span>
          <h1>Find Your Dream Job Today</h1>
          <p>Search roles from fast-growing startups and established teams. Apply in minutes and track every application in one place.</p>
          <SearchBar onSearch={handleSearch} />
          <div className="hero-popular">
            <span>Popular:</span>
            {['React', 'Designer', 'Data', 'Remote'].map((k) => (
              <button key={k} onClick={() => handleSearch({ title: k, location: '' })}>{k}</button>
            ))}
          </div>
        </div>
        <div className="container hero-stats">
          <div><Briefcase size={20} /><strong>12,400</strong><span>Live jobs</span></div>
          <div><Building2 size={20} /><strong>3,200</strong><span>Companies</span></div>
          <div><Users size={20} /><strong>850K</strong><span>Job seekers</span></div>
        </div>
      </section>

      <section className="section" id="categories">
        <div className="container">
          <SectionHeader title="Browse by category" subtitle="Pick a field to see matching roles." />
          <div className="category-grid">
            {categories.map((c) => (
              <button
                key={c.name}
                className="category-card"
                onClick={() => findJobs({ category: c.name })}
              >
                <span className="category-icon"><CategoryIcon name={c.icon} /></span>
                <strong>{c.name}</strong>
                <span>{c.count.toLocaleString()} open roles</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeader title="Featured jobs" subtitle="A few of the latest roles."
            action={<Link to="/jobs" className="btn btn-outline">See all jobs</Link>} />
          <div className="job-grid">
            {jobs?.items?.slice(0, 3).map((job) => <JobCard key={job.id} job={job} />)}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container testimonial-grid">
          {testimonials.map((t) => (
            <figure key={t.name} className="testimonial">
              <Quote size={26} />
              <blockquote>{t.text}</blockquote>
              <figcaption><strong>{t.name}</strong><span>{t.role}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container cta-band">
          <div>
            <h2>Hiring? Reach thousands of qualified candidates.</h2>
            <p>Post your first job in under five minutes and start reviewing applicants today.</p>
          </div>
          <Link to="/register" className="btn btn-light btn-lg">Start hiring <ArrowRight size={18} /></Link>
        </div>
      </section>
    </>
  )
}
