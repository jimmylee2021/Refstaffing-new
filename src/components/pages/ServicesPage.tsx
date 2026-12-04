import './ServicesPage.css'
import SiteFooter from '../layout/SiteFooter'
import ServicesHero from '../sections/services/ServicesHero'
import StaffingTypesSection from '../sections/services/StaffingTypesSection'
import RequestStaffSection from '../sections/services/RequestStaffSection'
import ServiceCommitmentsSection from '../sections/services/ServiceCommitmentsSection'
import ServicesCallout from '../sections/services/ServicesCallout'

function ServicesPage() {
  return (
    <>
      <main className="services-page">
        <ServicesHero />
        <StaffingTypesSection />
        <RequestStaffSection />
        <ServiceCommitmentsSection />
        <ServicesCallout />
      </main>
      <SiteFooter />
    </>
  )
}

export default ServicesPage
