import SiteFooter from '../layout/SiteFooter'
import './MandatoryTrainingPage.css'

const trainingModules = [
  {
    title: 'Care Certificate',
    description:
      'Awareness of applicable Care Certificate standards and evidence of relevant care knowledge and competence.',
  },
  {
    title: 'Safeguarding Adults',
    description: 'Recognising, responding to and reporting safeguarding concerns.',
  },
  {
    title: 'Basic Life Support',
    description:
      'Relevant emergency response and basic life support knowledge, with practical competence where required.',
  },
  {
    title: 'Moving and Handling',
    description:
      'Safe moving and handling principles, including task-specific practical competence where required.',
  },
  {
    title: 'Infection Prevention and Control',
    description: 'Appropriate hygiene, infection prevention and control procedures.',
  },
  {
    title: 'Medication Awareness',
    description:
      "Understanding safe medication practices, reporting responsibilities and the limits of the worker's authorised competence.",
  },
  {
    title: 'Nutrition and Hydration',
    description:
      'Supporting individuals with nutrition, hydration and relevant care-plan requirements.',
  },
  {
    title: 'Fire Safety',
    description: 'Fire prevention, emergency procedures and relevant workplace responsibilities.',
  },
  {
    title: 'Health and Safety',
    description: 'Recognising workplace hazards and following appropriate safety procedures.',
  },
  {
    title: 'Food Hygiene',
    description: 'Appropriate food handling, hygiene and contamination-prevention practices.',
  },
  {
    title: 'Mental Capacity Act and DoLS',
    description:
      'Relevant knowledge of mental capacity, consent, safeguards and applicable legal responsibilities.',
  },
  {
    title: 'Dementia Awareness',
    description:
      'Understanding person-centred approaches to supporting individuals living with dementia.',
  },
  {
    title: 'Equality, Diversity and Inclusion',
    description:
      'Promoting dignity, equality, respectful communication and non-discriminatory practice.',
  },
  {
    title: 'GDPR and Confidentiality',
    description:
      'Protecting personal information, maintaining confidentiality and following relevant data-protection procedures.',
  },
  {
    title: 'Other Role-Specific Training',
    description:
      "Additional training and competency requirements identified through the client's service needs and the relevant assignment.",
  },
]

function MandatoryTrainingPage() {
  return (
    <div className="mandatory-training-page">
      <main>
        <section className="mandatory-training-hero">
          <div className="mandatory-training-hero-content">
            <h1>Core and Role-Specific Training</h1>
            <p>
              Training requirements are assessed according to each worker&apos;s role, existing
              competence, the needs of the client service and the duties of the assignment.
            </p>
            <div className="mandatory-training-hero-actions">
              <a
                className="mandatory-training-join-button"
                href="mailto:info@refstaffingltd.co.uk?subject=Join%20the%20team"
              >
                Join The Team
              </a>
              <a className="mandatory-training-request-link" href="/request-staff">
                Request Staff
                <img src="/assets/arrow-up-right.svg" alt="" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="mandatory-training-modules" aria-labelledby="training-modules-heading">
          <div className="mandatory-training-pill">Training &amp; Competency</div>
          <div className="mandatory-training-intro">
            <h2 id="training-modules-heading">Staff Competency &amp; Care Standards</h2>
            <p>
              REF Staffing Ltd reviews relevant training evidence and identifies any additional
              requirements necessary for safe and suitable temporary assignments.
            </p>
          </div>
          <div className="mandatory-training-grid">
            {trainingModules.map((module) => (
              <article className="mandatory-training-card" key={module.title}>
                <h3>{module.title}</h3>
                <p>{module.description}</p>
                <div className="mandatory-training-card-caption">Core Training Modules</div>
              </article>
            ))}
          </div>
        </section>

        <section className="training-monitoring" aria-labelledby="training-monitoring-heading">
          <h2 id="training-monitoring-heading">Training Monitoring</h2>
          <p>
            Our intended compliance process includes reviewing relevant training evidence,
            tracking expiry and renewal requirements, and identifying outstanding competencies
            before workers are considered for deployment.
          </p>
          <a
            className="training-monitoring-button"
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

export default MandatoryTrainingPage
