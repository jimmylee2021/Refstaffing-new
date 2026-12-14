import { useEffect } from 'react'
import './App.css'
import AboutUsPage from './components/pages/AboutUsPage'
import ServicesPage from './components/pages/ServicesPage'
import ContactUsPage from './components/pages/ContactUsPage'
import RequestStaffPage from './components/pages/RequestStaffPage'
import RecruitmentAndVettingPage from './components/pages/RecruitmentAndVettingPage'
import DbsCheckedStaffPage from './components/pages/DbsCheckedStaffPage'
import RightToWorkPage from './components/pages/RightToWorkPage'
import MandatoryTrainingPage from './components/pages/MandatoryTrainingPage'
import EtipsTrainingPage from './components/pages/EtipsTrainingPage'
import SafeguardingCompliancePage from './components/pages/SafeguardingCompliancePage'
import QualityAssurancePage from './components/pages/QualityAssurancePage'
import NotFoundPage from './components/pages/NotFoundPage'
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
  const isRecruitmentAndVettingPage = pathname === '/recruitment-and-vetting'
  const isDbsCheckedStaffPage = pathname === '/dbs-checked-staff'
  const isRightToWorkPage = pathname === '/right-to-work'
  const isMandatoryTrainingPage = pathname === '/mandatory-training'
  const isEtipsTrainingPage = pathname === '/etips-training'
  const isSafeguardingCompliancePage = pathname === '/safeguarding-compliance'
  const isQualityAssurancePage = pathname === '/quality-assurance'
  const isHomePage = pathname === ''
  const isNotFoundPage = !isHomePage
    && !isAboutPage
    && !isServicesPage
    && !isContactPage
    && !isRequestStaffPage
    && !isRecruitmentAndVettingPage
    && !isDbsCheckedStaffPage
    && !isRightToWorkPage
    && !isMandatoryTrainingPage
    && !isEtipsTrainingPage
    && !isSafeguardingCompliancePage
    && !isQualityAssurancePage

  useEffect(() => {
    document.title = isAboutPage
      ? 'About Us | REF Staffing Ltd'
      : isServicesPage
        ? 'Our Services | REF Staffing Ltd'
        : isContactPage
          ? 'Contact Us | REF Staffing Ltd'
          : isRequestStaffPage
            ? 'Request Staff | REF Staffing Ltd'
            : isRecruitmentAndVettingPage
              ? 'Recruitment and Vetting | REF Staffing Ltd'
              : isDbsCheckedStaffPage
                ? 'DBS Checked Staff | REF Staffing Ltd'
                : isRightToWorkPage
                  ? 'Right to Work Verification | REF Staffing Ltd'
                  : isMandatoryTrainingPage
                    ? 'Mandatory Training | REF Staffing Ltd'
                    : isEtipsTrainingPage
                      ? 'Essential Training in Prevention and Safety (ETIPS) | REF Staffing Ltd'
                      : isSafeguardingCompliancePage
                        ? 'Safeguarding Compliance | REF Staffing Ltd'
                        : isQualityAssurancePage
                          ? 'Quality Assurance | REF Staffing Ltd'
                          : isNotFoundPage
                            ? 'Page not found | REF Staffing Ltd'
                            : 'REF Staffing Ltd | Healthcare & Social Care Staffing'
  }, [
    isAboutPage,
    isServicesPage,
    isContactPage,
    isRequestStaffPage,
    isRecruitmentAndVettingPage,
    isDbsCheckedStaffPage,
    isRightToWorkPage,
    isMandatoryTrainingPage,
    isEtipsTrainingPage,
    isSafeguardingCompliancePage,
    isQualityAssurancePage,
    isNotFoundPage,
  ])

  return (
    <div className="site-shell">
      <SiteHeader
        activePage={
          isNotFoundPage
            ? 'none'
            : isAboutPage
            ? 'about'
            : isServicesPage
              ? 'services'
              : isContactPage
                ? 'contact'
                : isRequestStaffPage
                  ? 'request-staff'
                  : isDbsCheckedStaffPage
                    ? 'dbs'
                    : isRightToWorkPage
                      ? 'right-to-work'
                      : isMandatoryTrainingPage
                        ? 'mandatory-training'
                        : isEtipsTrainingPage
                          ? 'etips'
                          : isSafeguardingCompliancePage
                            ? 'safeguarding'
                            : isQualityAssurancePage
                              ? 'quality-assurance'
                              : isRecruitmentAndVettingPage
                                ? 'recruitment'
                                : 'home'
        }
      />
      {isNotFoundPage ? (
        <NotFoundPage />
      ) : isAboutPage ? (
        <AboutUsPage />
      ) : isDbsCheckedStaffPage ? (
        <DbsCheckedStaffPage />
      ) : isRightToWorkPage ? (
        <RightToWorkPage />
      ) : isMandatoryTrainingPage ? (
        <MandatoryTrainingPage />
      ) : isEtipsTrainingPage ? (
        <EtipsTrainingPage />
      ) : isSafeguardingCompliancePage ? (
        <SafeguardingCompliancePage />
      ) : isQualityAssurancePage ? (
        <QualityAssurancePage />
      ) : isRecruitmentAndVettingPage ? (
        <RecruitmentAndVettingPage />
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
