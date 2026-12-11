import SiteFooter from '../layout/SiteFooter'
import './EtipsTrainingPage.css'

const etipsRequirements = [
  {
    title: 'Identified Risk Environments',
    description:
      'ETIPS or equivalent relevant training may be required where the assignment involves particular behavioural or safety risks.',
  },
  {
    title: 'Client and Service Requirements',
    description:
      'We consider relevant client policies, risk assessments and support arrangements when determining assignment requirements.',
  },
  {
    title: 'Ongoing Competency Requirements',
    description:
      'Refresher training or practical competency assessment may be needed where the role or applicable standards require it.',
  },
  {
    title: 'Assignment Prerequisites',
    description:
      'Workers will not be allocated to assignments requiring ETIPS competence unless the relevant training and competency requirements have been appropriately verified.',
  },
]

function EtipsTrainingPage() {
  return (
    <div className="etips-page">
      <main>
        <section className="etips-hero">
          <div className="etips-hero-content">
            <h1>Essential Training in Prevention and Safety (ETIPS)</h1>
            <p>
              ETIPS is considered where a particular role or assignment requires relevant
              prevention, safety or behaviour-support competencies.
            </p>
            <div className="etips-hero-actions">
              <a
                className="etips-join-button"
                href="mailto:info@refstaffingltd.co.uk?subject=Join%20the%20team"
              >
                Join The Team
              </a>
              <a className="etips-request-link" href="/request-staff">
                Request Staff
                <img src="/assets/arrow-up-right.svg" alt="" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="etips-requirements" aria-labelledby="etips-requirements-heading">
          <div className="etips-section-pill">Role-Specific Safety Training</div>
          <div className="etips-intro">
            <h2 id="etips-requirements-heading">When ETIPS May Be Required</h2>
            <p>
              ETIPS requirements depend on the risks, duties and competency expectations identified
              for the assignment and the client service.
            </p>
          </div>
          <div className="etips-grid">
            {etipsRequirements.map((requirement) => (
              <article className="etips-card" key={requirement.title}>
                <h3>{requirement.title}</h3>
                <p>{requirement.description}</p>
                <div className="etips-card-caption">ETIPS Training</div>
              </article>
            ))}
          </div>
        </section>

        <section className="etips-evidence" aria-labelledby="etips-evidence-heading">
          <h2 id="etips-evidence-heading">Evidence and Monitoring</h2>
          <p>
            REF Staffing Ltd&apos;s planned compliance procedures include reviewing relevant
            training evidence, monitoring renewal requirements and recording assignment-specific
            suitability decisions.
          </p>
          <a
            className="etips-evidence-button"
            href="mailto:info@refstaffingltd.co.uk?subject=Join%20the%20team"
          >
            Join The Team
            <img src="/assets/recruitment/arrow-narrow-right.svg" alt="" aria-hidden="true" />
          </a>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

export default EtipsTrainingPage
