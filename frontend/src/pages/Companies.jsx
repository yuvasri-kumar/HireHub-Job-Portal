import CompanyCard from '../components/CompanyCard.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { companies } from '../data/jobs.js'

export default function Companies() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeader title="Companies" subtitle="Teams that are hiring right now." />
        <div className="company-grid">
          {companies.map((c) => <CompanyCard key={c.name} company={c} />)}
        </div>
      </div>
    </section>
  )
}
