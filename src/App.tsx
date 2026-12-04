import { useEffect } from 'react'
import './App.css'
import AboutUsPage from './components/pages/AboutUsPage'
import ServicesPage from './components/pages/ServicesPage'
import ContactUsPage from './components/pages/ContactUsPage'
import RequestStaffPage from './components/pages/RequestStaffPage'
import SiteFooter from './components/layout/SiteFooter'
import SiteHeader from './components/layout/SiteHeader'
import BenefitsSection from './components/sections/BenefitsSection'
import HeroSection from './components/sections/HeroSection'
import ServicesSection from './components/sections/ServicesSection'

function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '')
  const isAboutPage = pathname === '/about-us'
  const isServicesPage = pathname === '/services'
  const isContactPage = pathname === '/contact-us'
  const isRequestStaffPage = pathname === '/request-staff'

  useEffect(() => {
    document.title = isAboutPage
      ? 'About Us | REF Staffing Ltd'
      : isServicesPage
        ? 'Our Services | REF Staffing Ltd'
        : isContactPage
          ? 'Contact Us | REF Staffing Ltd'
          : isRequestStaffPage
            ? 'Request Staff | REF Staffing Ltd'
            : 'REF Staffing Ltd | Healthcare & Social Care Staffing'
  }, [isAboutPage, isServicesPage, isContactPage, isRequestStaffPage])

  return (
    <div className="site-shell">
      <SiteHeader
        activePage={isAboutPage ? 'about' : isServicesPage ? 'services' : isContactPage ? 'contact' : isRequestStaffPage ? 'request-staff' : 'home'}
      />
      {isAboutPage ? (
        <AboutUsPage />
      ) : isServicesPage ? (
        <ServicesPage />
      ) : isContactPage ? (
        <ContactUsPage />
      ) : isRequestStaffPage ? (
        <RequestStaffPage />
      ) : (
        <>
          <main>
            <HeroSection />
            <BenefitsSection />
            <ServicesSection />
          </main>
          <SiteFooter />
        </>
      )}
    </div>
  )
}

export default App
