import { serviceCommitments } from '../../../data/servicesPageContent'

function ServiceCommitmentsSection() {
  return (
    <section className="service-commitments-section" aria-label="Why choose us">
      {serviceCommitments.map((commitment) => (
        <article className="service-commitment-card" key={commitment.title}>
          <h2>{commitment.title}</h2>
          <p>{commitment.description}</p>
        </article>
      ))}
    </section>
  )
}

export default ServiceCommitmentsSection
