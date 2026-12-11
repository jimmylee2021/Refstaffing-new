import SiteFooter from '../layout/SiteFooter'
import './DbsCheckedStaffPage.css'

const dbsControls = [
  {
    title: 'Confirm Role Eligibility',
    description:
      'We determine whether the proposed duties are eligible for a DBS check and identify the appropriate level, including barred-list information where legally permitted.',
  },
  {
    title: 'Verify Applicant Identity',
    description:
      'We complete the required identity verification steps as part of the DBS application process.',
  },
  {
    title: 'Review Certificate Information',
    description:
      'Appropriately authorised personnel review relevant disclosure information in accordance with applicable law and safer recruitment procedures.',
  },
  {
    title: 'Assess Information Fairly',
    description:
      'We assess relevant information individually, proportionately and fairly, taking account of the role and applicable legal requirements.',
  },
  {
    title: 'Record Clearance Decisions',
    description:
      'Suitability decisions are recorded securely, with appropriate restrictions on access to sensitive information.',
  },
  {
    title: 'Monitor Update Service Status',
    description:
      'Where applicable and with the necessary consent, we use the DBS Update Service in accordance with its eligibility and checking requirements.',
  },
]

function DbsCheckedStaffPage() {
  return (
    <div className="dbs-checked-page">
      <main>
        <section className="dbs-hero">
          <div className="dbs-hero-content">
            <h1>DBS Checks &amp; Safer Recruitment</h1>
            <p>
              Appropriate criminal record screening, suitability assessments and safer recruitment
              procedures help protect the people supported by our client organisations.
            </p>
            <div className="dbs-hero-actions">
              <a
                className="dbs-join-button"
                href="mailto:info@refstaffingltd.co.uk?subject=Join%20the%20team"
              >
                Join The Team
              </a>
              <a className="dbs-request-link" href="/request-staff">
                Request Staff
                <img src="/assets/arrow-up-right.svg" alt="" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="dbs-controls" aria-labelledby="dbs-controls-heading">
          <div className="dbs-pill">DBS &amp; Safer Recruitment</div>
          <div className="dbs-intro">
            <h2 id="dbs-controls-heading">
              Criminal Record Screening &amp; Safer Recruitment
            </h2>
            <p>
              Where a role is legally eligible for a criminal record check, REF Staffing Ltd
              arranges and reviews the appropriate level of Disclosure and Barring Service
              screening as part of its recruitment procedures.
            </p>
          </div>
          <div className="dbs-control-grid">
            {dbsControls.map((control) => (
              <article className="dbs-control-card" key={control.title}>
                <h3>{control.title}</h3>
                <p>{control.description}</p>
                <div className="dbs-control-caption">Our DBS Controls</div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

export default DbsCheckedStaffPage
