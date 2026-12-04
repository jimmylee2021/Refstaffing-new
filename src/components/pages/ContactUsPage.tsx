import { useState, type FormEvent } from 'react'
import './ContactUsPage.css'
import SiteFooter from '../layout/SiteFooter'

const faqs = [
  {
    question: 'What types of staff does REF Staffing Ltd provide?',
    answer:
      'We may provide healthcare assistants, care assistants and support workers to residential care, supported living, dementia and community-based care settings, subject to suitability, compliance and availability.',
  },
  {
    question: 'How can I request staff for my organisation?',
    answer:
      'Complete our Request Staff form with your staffing requirements. Our team will review your request and contact you regarding availability and the next steps.',
  },
  {
    question: 'What checks do workers complete before becoming eligible for assignments?',
    answer:
      'Depending on the role, workers may undergo identity, Right to Work, DBS, reference, employment-history, qualification and training checks.',
  },
  {
    question: 'Do I upload my documents when I first apply?',
    answer:
      'No. Sensitive documents should not be uploaded through the initial application. Provisionally selected applicants receive secure instructions for document submission.',
  },
]

function ContactUsPage() {
  const [openFaq, setOpenFaq] = useState(0)

  function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const firstName = String(form.get('firstName') || '')
    const lastName = String(form.get('lastName') || '')
    const emailOrPhone = String(form.get('emailOrPhone') || '')
    const message = String(form.get('message') || '')
    const subject = encodeURIComponent(`Website enquiry from ${firstName} ${lastName}`)
    const body = encodeURIComponent(`Name: ${firstName} ${lastName}\nEmail/phone: ${emailOrPhone}\n\n${message}`)
    window.location.href = `mailto:info@refstaffingltd.co.uk?subject=${subject}&body=${body}`
  }

  return (
    <>
      <main className="contact-page">
        <section className="contact-hero" id="home">
          <div className="contact-hero-content">
            <h1>Contact Us</h1>
            <p>We are here to provide solutions according to your needs</p>
            <div className="contact-hero-links">
              <span>Healthcare</span>
              <a href="/services">
                <img src="/assets/arrow-right.svg" alt="" aria-hidden="true" />
                Our services
              </a>
            </div>
          </div>
        </section>

        <span className="contact-page-label">Contact</span>

        <section className="contact-content" aria-label="Contact REF Staffing">
          <div className="contact-details">
            <h2>Get in Touch</h2>
            <p className="contact-intro">Let&apos;s work together to support care and enrich lives.</p>

            <div className="contact-detail-list">
              <a href="tel:+441165043161" className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M7.2 3.5 10 8l-2 2c1.2 2.4 3.1 4.3 5.5 5.5l2-2 4.5 2.8-.8 4.1c-.2.9-1 1.5-1.9 1.5C9.7 21.9 2.1 14.3 2.1 6.7c0-.9.6-1.7 1.5-1.9l3.6-1.3Z" /></svg>
                </span>
                <span><strong>Phone Number</strong><small>(+44) 116 504 3161</small></span>
              </a>
              <a href="https://wa.me/447494128302" className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M20 11.7A8.1 8.1 0 0 1 8 17.9l-4 1.3 1.3-3.9A8.1 8.1 0 1 1 20 11.7Zm-8.1-5.5a5.5 5.5 0 0 0-4.7 8.4l.3.5-.7 2.1 2.2-.7.5.3a5.5 5.5 0 0 0 2.4.6 5.5 5.5 0 0 0 0-11Zm3.2 7.9c-.2-.1-1-.5-1.2-.6-.2-.1-.3-.1-.5.1l-.5.6c-.2.2-.3.2-.6.1-.3-.1-1.1-.4-2-1.3-.7-.6-1.2-1.4-1.3-1.7-.1-.3 0-.4.1-.6l.4-.5c.1-.1.1-.3.2-.5.1-.2 0-.3 0-.5l-.5-1.2c-.1-.3-.3-.3-.5-.3h-.4c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.1s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9.6.3 1.1.4 1.5.5.6.2 1.2.2 1.7.1.5-.1 1-.4 1.1-.8.1-.4.1-.7.1-.8-.1-.1-.2-.2-.4-.3Z" /></svg>
                </span>
                <span><strong>WhatsApp Number</strong><small>+44 7494 128302</small></span>
              </a>
              <a href="mailto:info@refstaffingltd.co.uk" className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M3 5h18v14H3V5Zm2 2v.5l7 5 7-5V7H5Zm14 9V9.7l-6.5 4.6a1 1 0 0 1-1 0L5 9.7V16h14Z" /></svg>
                </span>
                <span><strong>E-mail Address</strong><small>info@refstaffingltd.co.uk</small></span>
              </a>
              <div className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M12 21s7-7.1 7-12A7 7 0 1 0 5 9c0 4.9 7 12 7 12Zm0-9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5Z" /></svg>
                </span>
                <span><strong>Address</strong><small>Leicester, United Kingdom</small></span>
              </div>
            </div>
          </div>

          <div className="contact-form-wrap">
            <h2>Send Message</h2>
            <p>Please fill out the form below with your details and your message to get in touch with us.</p>
            <form className="contact-form" onSubmit={submitMessage}>
              <div className="contact-form-row">
                <label>First Name<input name="firstName" placeholder="Jane" required /></label>
                <label>Last Name<input name="lastName" placeholder="Doe" required /></label>
              </div>
              <label>Email or phone number<input name="emailOrPhone" placeholder="janedoe@gmail.com / 41223748" required /></label>
              <label>Message<textarea name="message" placeholder="Write message here" required /></label>
              <button className="button button-navy" type="submit">Send</button>
            </form>
          </div>
        </section>

        <section className="faq-section">
          <div className="faq-heading">
            <h2>Frequently Asked Questions</h2>
            <p>Clear answers to common questions about our platform, services and application</p>
          </div>
          <div className="faq-tabs" aria-label="FAQ categories">
            <button type="button">General</button>
            <button type="button" className="active">Platform</button>
            <button type="button">Services</button>
            <button type="button">Applications</button>
          </div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <article className={`faq-item${openFaq === index ? ' open' : ''}`} key={faq.question}>
                <button
                  type="button"
                  aria-expanded={openFaq === index}
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                >
                  <span className="faq-question">{faq.question}</span>
                  <svg className="faq-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                </button>
                {openFaq === index && <p>{faq.answer}</p>}
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}

export default ContactUsPage
