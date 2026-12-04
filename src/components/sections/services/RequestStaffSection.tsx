import { useState } from 'react'
import {
  requestSteps,
  type RequestStepTab,
} from '../../../data/servicesPageContent'

function RequestStaffSection() {
  const [activeSteps, setActiveSteps] = useState<RequestStepTab>('3-4')

  return (
    <section className="request-staff-section" id="request-staff">
      <div className="request-staff-heading">
        <h2>How to Request Staff</h2>
        <p>
          Submit your staffing requirements and let our team help you find
          suitable, compliance-checked agency workers.
        </p>
      </div>

      <div className="request-steps-tabs" role="tablist" aria-label="Staff request steps">
        <button
          id="request-steps-tab-1-2"
          type="button"
          role="tab"
          aria-selected={activeSteps === '1-2'}
          aria-controls="request-steps-panel"
          onClick={() => setActiveSteps('1-2')}
        >
          Step 1&amp;2
        </button>
        <button
          id="request-steps-tab-3-4"
          type="button"
          role="tab"
          aria-selected={activeSteps === '3-4'}
          aria-controls="request-steps-panel"
          onClick={() => setActiveSteps('3-4')}
        >
          Step 3&amp;4
        </button>
      </div>

      <div
        className="request-steps-grid"
        id="request-steps-panel"
        role="tabpanel"
        aria-labelledby={`request-steps-tab-${activeSteps}`}
      >
        {requestSteps[activeSteps].map((step) => (
          <article className="request-step-card" key={step.heading}>
            <div>
              <h3>{step.heading}</h3>
              <p>{step.description}</p>
            </div>
            <a
              className="button button-navy"
              href="/request-staff"
            >
              Request Staff
            </a>
          </article>
        ))}
      </div>

      <div className="services-why-label">Why Us?</div>
    </section>
  )
}

export default RequestStaffSection
