import SiteFooter from '../layout/SiteFooter'
import './RightToWorkPage.css'

const verificationControls = [
  {
    title: 'Use the Appropriate Checking Method',
    description:
      'We determine whether to use the relevant Home Office online checking service, an approved document-based check or another legally permitted verification method.',
  },
  {
    title: 'Confirm Identity and Work Permission',
    description:
      "We verify the person's identity and assess whether their permission allows the proposed employment.",
  },
  {
    title: 'Retain Secure Checking Records',
    description:
      'We securely retain the required evidence of checks in accordance with applicable legal and data-protection requirements.',
  },
  {
    title: 'Record Work Restrictions',
    description:
      'Where applicable, we identify relevant conditions, expiry dates and restrictions affecting the work a person may lawfully undertake.',
  },
  {
    title: 'Schedule Follow-Up Checks',
    description:
      'For time-limited permission, we arrange repeat verification where required under the applicable rules.',
  },
  {
    title: 'Prevent Unauthorised Deployment',
    description:
      'Workers must not be authorised for employment or assignments where the required right-to-work verification has not been satisfactorily completed.',
  },
]

function RightToWorkPage() {
  return (
    <div className="right-to-work-page">
      <main>
        <section className="right-to-work-hero">
          <div className="right-to-work-hero-content">
            <h1>Right to Work Verification</h1>
            <p>
              Verifying legal permission to work in the United Kingdom through appropriate Home
              Office checking procedures.
            </p>
            <div className="right-to-work-hero-actions">
              <a
                className="right-to-work-join-button"
                href="mailto:info@refstaffingltd.co.uk?subject=Join%20the%20team"
              >
                Join The Team
              </a>
              <a className="right-to-work-request-link" href="/request-staff">
                Request Staff
                <img src="/assets/arrow-up-right.svg" alt="" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="right-to-work-controls" aria-labelledby="right-to-work-controls-heading">
          <div className="right-to-work-pill">Right to Work Checks</div>
          <div className="right-to-work-intro">
            <h2 id="right-to-work-controls-heading">
              Pre-Engagement Right to Work Verification
            </h2>
            <p>
              REF Staffing Ltd verifies each prospective worker&apos;s right to undertake the
              relevant work using the prescribed checking method before employment begins. Any
              applicable conditions or restrictions are considered when assessing assignment
              suitability.
            </p>
          </div>
          <div className="right-to-work-control-grid">
            {verificationControls.map((control) => (
              <article className="right-to-work-control-card" key={control.title}>
                <h3>{control.title}</h3>
                <p>{control.description}</p>
                <div className="right-to-work-control-caption">Our Verification Controls</div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

export default RightToWorkPage
