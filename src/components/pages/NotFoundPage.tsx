import SiteFooter from '../layout/SiteFooter'
import './NotFoundPage.css'

function NotFoundPage() {
  return (
    <div className="not-found-page">
      <main>
        <section className="not-found-hero" aria-labelledby="not-found-heading">
          <span className="not-found-background" aria-hidden="true">404</span>
          <div className="not-found-content">
            <h1 id="not-found-heading">Page not found</h1>
            <p>
              REF Staffing Ltd supplies carefully selected, compliance-checked agency workers to
              healthcare and social care organisations in Leicester and surrounding areas.
            </p>
            <a className="not-found-home-button" href="/#home">
              Go to Home
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

export default NotFoundPage
