import { staffingTypes } from '../../../data/servicesPageContent'

function StaffingTypesSection() {
  return (
    <section className="staffing-types-section" id="staffing-types">
      <span className="section-label">Our services</span>
      <h2>
        Flexible <span>Healthcare</span> &amp; Social Care Coverage
      </h2>
      <p className="staffing-types-intro">
        We provide flexible agency staffing for residential, supported living,
        dementia and community-based care services.
      </p>

      <div className="staffing-type-grid">
        {staffingTypes.map((staffingType) => (
          <article className="staffing-type-card" id={staffingType.id} key={staffingType.id}>
            <h3>{staffingType.title}</h3>
            <p>{staffingType.description}</p>
            <div className="staffing-type-caption">
              <img src="/assets/services/services-card-divider.svg" alt="" aria-hidden="true" />
              <span>Experienced Team</span>
            </div>
          </article>
        ))}
      </div>

      <p className="staffing-availability-note">
        The workers available for any assignment will depend on the client’s
        requirements, worker suitability, compliance clearance, availability and
        the agreed Terms of Business.
      </p>
    </section>
  )
}

export default StaffingTypesSection
