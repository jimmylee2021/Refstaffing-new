import SiteFooter from '../layout/SiteFooter'
import './SafeguardingCompliancePage.css'

const safeguardingStandards = [
  {
    title: 'Safer Recruitment & Pre-Employment Vetting',
    description:
      'Relevant checks and suitability assessments are carried out before workers are considered for deployment.',
  },
  {
    title: 'Safeguarding Adults Training Monitoring',
    description:
      'We assess relevant safeguarding training evidence and identify outstanding requirements.',
  },
  {
    title: 'Professional Conduct & Boundaries',
    description:
      'Workers are expected to maintain appropriate professional boundaries, dignity, confidentiality and standards of conduct.',
  },
  {
    title: 'Prompt Escalation and Reporting',
    description:
      'Safeguarding concerns must be reported promptly through the appropriate client, REF and statutory reporting arrangements.',
  },
  {
    title: 'Client Procedures and Investigation Cooperation',
    description:
      'REF cooperates with relevant client safeguarding procedures, lawful enquiries and investigations while maintaining its own responsibilities.',
  },
  {
    title: 'Assignment Restrictions and Protective Action',
    description:
      'Assignments may be restricted, suspended or ended where appropriate to protect individuals and manage safeguarding concerns.',
  },
  {
    title: 'Appropriate Authority Referrals',
    description:
      'REF will make or support referrals to relevant authorities where legally required or otherwise appropriate.',
  },
]

function SafeguardingCompliancePage() {
  return (
    <div className="safeguarding-page">
      <main>
        <section className="safeguarding-hero" aria-labelledby="safeguarding-heading">
          <div className="safeguarding-hero-content">
            <h1 id="safeguarding-heading">Safeguarding Compliance</h1>
            <p>
              Safeguarding responsibilities are incorporated into safer recruitment, worker
              conduct, assignment suitability and the reporting of concerns.
            </p>
            <div className="safeguarding-hero-actions">
              <a
                className="safeguarding-join-button"
                href="mailto:info@refstaffingltd.co.uk?subject=Join%20the%20team"
              >
                Join The Team
              </a>
              <a className="safeguarding-request-link" href="/request-staff">
                Request Staff
                <img src="/assets/arrow-up-right.svg" alt="" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="safeguarding-standards" aria-labelledby="standards-heading">
          <div className="safeguarding-pill">Safeguarding Standards</div>
          <div className="safeguarding-intro">
            <h2 id="standards-heading">
              Safeguarding Across Recruitment and Assignments
            </h2>
            <p>
              REF Staffing Ltd&apos;s safeguarding approach is designed to support appropriate
              prevention, recognition, reporting and escalation of concerns involving adults who
              may be at risk.
            </p>
          </div>
          <div className="safeguarding-grid">
            {safeguardingStandards.map((standard) => (
              <article className="safeguarding-card" key={standard.title}>
                <h3>{standard.title}</h3>
                <p>{standard.description}</p>
                <div className="safeguarding-card-caption">
                  <img src="/assets/line.svg" alt="" aria-hidden="true" />
                  <span>Our Safeguarding Approach</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

export default SafeguardingCompliancePage
