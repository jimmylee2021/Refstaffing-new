import './RecruitmentAndVettingPage.css'
import SiteFooter from '../layout/SiteFooter'

const clearanceChecks = [
  {
    title: 'Identity Verification',
    description:
      "We verify applicants' identities using appropriate identification documents and approved checking procedures.",
  },
  {
    title: 'Right to Work Verification',
    description:
      'We carry out right-to-work checks using the applicable Home Office procedures before workers commence employment.',
  },
  {
    title: 'DBS Checks Where Eligible',
    description:
      'We assess eligibility for the appropriate Disclosure and Barring Service checks according to the duties and requirements of each role.',
  },
  {
    title: 'Employment History Review',
    description:
      'We review relevant employment history and seek explanations for gaps or discrepancies that may affect suitability.',
  },
  {
    title: 'Employment Reference Verification',
    description:
      'We request and assess appropriate employment references as part of our safer recruitment procedures.',
  },
  {
    title: 'Qualifications and Professional Registration',
    description:
      'Where applicable, we verify qualifications, professional registrations and other role-specific credentials.',
  },
  {
    title: 'Health and Fitness Assessment',
    description:
      'We consider relevant fitness-for-work requirements and reasonable adjustments through appropriate, confidential procedures.',
  },
  {
    title: 'Mandatory and Role-Specific Training',
    description:
      'We review relevant training evidence and identify additional learning or competency requirements before deployment.',
  },
  {
    title: 'Final Compliance Clearance',
    description:
      'Workers are considered for deployment only after the required checks and assignment-specific suitability requirements have been reviewed and appropriately authorised.',
  },
]

const recruitmentSteps = [
  {
    title: 'Application and Initial Screening',
    description:
      'Applicants submit their initial information. REF reviews the application and, where appropriate, arranges shortlisting and interviews.',
  },
  {
    title: 'Conditional Onboarding',
    description:
      'Provisionally selected applicants receive instructions for submitting required onboarding information through an appropriate secure process. Outstanding checks are coordinated and tracked.',
  },
  {
    title:
      'Internal REF Process, Verification and Final Clearance (not an application stage)',
    description:
      "Required evidence is assessed, outstanding matters are resolved and an authorized REF representative records the worker's suitability for eligible assignments.",
  },
]

function RecruitmentAndVettingPage() {
  return (
    <div className="recruitment-page">
      <main>
        <section className="recruitment-hero">
          <div className="recruitment-hero-content">
            <h1>Recruitment &amp; Vetting</h1>
            <p>
              Our recruitment and vetting approach is designed to support safe, suitable and reliable
              temporary staffing for adult social care providers
            </p>
            <div className="recruitment-hero-actions">
              <a
                className="recruitment-join-button"
                href="mailto:info@refstaffingltd.co.uk?subject=Join%20the%20team"
              >
                Join The Team
              </a>
              <a className="recruitment-request-link" href="/request-staff">
                Request Staff
                <img src="/assets/arrow-up-right.svg" alt="" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="recruitment-clearance" aria-labelledby="clearance-heading">
          <div className="recruitment-pill">Rigorous Pre-Employment Clearance</div>
          <div className="recruitment-clearance-intro">
            <h2 id="clearance-heading">Rigorous Pre-Employment Clearance</h2>
            <p>
              Applicants progress through a structured recruitment and pre-employment checking
              process. Required checks are determined by the role, applicable legislation and the
              requirements of the prospective assignment.
            </p>
          </div>
          <div className="clearance-grid">
            {clearanceChecks.map((check) => (
              <article className="clearance-card" key={check.title}>
                <h3>{check.title}</h3>
                <p>{check.description}</p>
              </article>
            ))}
          </div>
          <div className="recruitment-pill recruitment-stages-pill">Recruitment stages</div>
        </section>

        <section className="recruitment-journey" aria-labelledby="journey-heading">
          <img
            className="recruitment-journey-image"
            src="/assets/recruitment/recruitment-journey.png"
            alt="A healthcare worker speaking with a patient"
          />
          <div className="recruitment-journey-content">
            <h2 id="journey-heading">Recruitment Journey Steps</h2>
            <p className="recruitment-journey-intro">
              Our three-stage process takes applicants from initial application through compliance
              checks and final clearance.
            </p>
            <a
              className="recruitment-journey-button"
              href="mailto:info@refstaffingltd.co.uk?subject=Join%20the%20team"
            >
              Join The Team
              <img src="/assets/recruitment/arrow-narrow-right.svg" alt="" aria-hidden="true" />
            </a>
            <div className="recruitment-step-grid">
              {recruitmentSteps.map((step, index) => (
                <article
                  className={`recruitment-step${index === 0 ? ' recruitment-step-current' : ''}`}
                  key={step.title}
                >
                  <div className="recruitment-step-number">
                    <img
                      src={`/assets/recruitment/${index === 0 ? 'stage-one' : 'stage-two'}.svg`}
                      alt=""
                      aria-hidden="true"
                    />
                    <span>{index + 1}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
            <p className="recruitment-disclaimer">
              Submitting an application or completing onboarding does not guarantee employment,
              assignment offers or final deployment clearance.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

export default RecruitmentAndVettingPage
