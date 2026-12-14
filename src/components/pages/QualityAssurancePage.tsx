import SiteFooter from '../layout/SiteFooter'
import './QualityAssurancePage.css'

const qualityControls = [
  {
    title: 'Pre-Assignment Compliance Clearance',
    description:
      'Verifying complete vetting, identity, and DBS clearance before worker deployment.',
  },
  {
    title: 'Ongoing Expiry and Renewal Monitoring',
    description:
      'Relevant document expiry dates, training renewals and follow-up requirements are recorded and monitored.',
  },
  {
    title: 'Worker Profile and Assignment Suitability',
    description:
      'Worker experience, relevant competencies and role requirements are considered when matching individuals to assignments.',
  },
  {
    title: 'Client and Worker Feedback',
    description:
      'Feedback from clients and temporary workers helps identify operational improvements and any emerging concerns.',
  },
  {
    title: 'Incident, Complaint and Concern Review',
    description:
      'Reported incidents, complaints and operational concerns are recorded, assessed and escalated appropriately.',
  },
  {
    title: 'Corrective Action and Follow-Up',
    description:
      'Relevant improvements, training actions and procedural changes are identified and monitored.',
  },
  {
    title: 'Internal Compliance and Process Reviews',
    description:
      'Compliance files and recruitment procedures are reviewed to identify omissions, risks and opportunities for improvement.',
  },
  {
    title: 'Management Review and Continuous Improvement',
    description:
      'Operational performance and relevant quality indicators are reviewed to support ongoing improvement.',
  },
]

function QualityAssurancePage() {
  return (
    <div className="quality-assurance-page">
      <main>
        <section className="quality-assurance-hero" aria-labelledby="quality-assurance-heading">
          <div className="quality-assurance-hero-content">
            <h1 id="quality-assurance-heading">Quality Assurance</h1>
            <p>
              Documented recruitment checks, compliance monitoring, client feedback and continuous
              improvement are central to our approach to temporary staffing.
            </p>
            <div className="quality-assurance-hero-actions">
              <a
                className="quality-assurance-join-button"
                href="mailto:info@refstaffingltd.co.uk?subject=Join%20the%20team"
              >
                Join The Team
              </a>
              <a className="quality-assurance-request-link" href="/request-staff">
                Request Staff
                <img src="/assets/arrow-up-right.svg" alt="" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section
          className="quality-assurance-controls"
          id="quality-controls"
          aria-labelledby="quality-controls-heading"
        >
          <div className="quality-assurance-pill">Quality &amp; Compliance</div>
          <div className="quality-assurance-intro">
            <h2 id="quality-controls-heading">
              Consistent Standards and Continuous Improvement
            </h2>
            <p>
              REF Staffing Ltd is establishing procedures intended to support worker suitability,
              reliable staffing arrangements and appropriate oversight of its recruitment
              operations.
            </p>
          </div>
          <div className="quality-assurance-grid">
            {qualityControls.map((control) => (
              <article className="quality-assurance-card" key={control.title}>
                <h3>{control.title}</h3>
                <p>{control.description}</p>
                <div className="quality-assurance-card-caption">
                  <img src="/assets/line.svg" alt="" aria-hidden="true" />
                  <span>Quality Controls</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="quality-assurance-insurance"
          id="insurance-information"
          aria-labelledby="insurance-information-heading"
        >
          <h2 id="insurance-information-heading">Insurance Information</h2>
          <p>
            REF Staffing Ltd is currently arranging specialist recruitment-agency insurance
            appropriate to its intended activities. No worker placements will commence until
            suitable cover is active. Evidence of applicable insurance will be available to
            clients on request once cover is in place.
          </p>
          <a className="quality-assurance-contact-button" href="/contact-us">
            Contact Us
            <img src="/assets/recruitment/arrow-narrow-right.svg" alt="" aria-hidden="true" />
          </a>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

export default QualityAssurancePage
