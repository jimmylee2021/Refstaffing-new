import { useState, type FormEvent, type ReactNode } from 'react'
import './RequestStaffPage.css'
import SiteFooter from '../layout/SiteFooter'
import ApplicationsClosedDialog from '../shared/ApplicationsClosedDialog'
import SuccessDialog from '../shared/SuccessDialog'


type RequestFormValues = {
  organisationName: string
  organisationType: string
  contactPerson: string
  jobTitle: string
  businessEmail: string
  telephone: string
  serviceAddress: string
  preferredContactMethod: string
  positionRequired: string
  numberOfWorkers: string
  serviceType: string
  shiftDate: string
  startTime: string
  endTime: string
  shiftType: string
  assignmentLocation: string
  frequency: string
  duties: string
  urgency: string
  authorised: boolean
  accurate: boolean
  privacyAcknowledged: boolean
}

const initialValues: RequestFormValues = {
  organisationName: '',
  organisationType: '',
  contactPerson: '',
  jobTitle: '',
  businessEmail: '',
  telephone: '',
  serviceAddress: '',
  preferredContactMethod: '',
  positionRequired: '',
  numberOfWorkers: '',
  serviceType: '',
  shiftDate: '',
  startTime: '',
  endTime: '',
  shiftType: '',
  assignmentLocation: '',
  frequency: '',
  duties: '',
  urgency: '',
  authorised: false,
  accurate: false,
  privacyAcknowledged: false,
}

const steps = [
  'Organisation and Contact Details',
  'Staffing Requirements',
  'Additional Information and Submission',
]

type RequestFieldProps = {
  id: string
  label: string
  required?: boolean
  children: ReactNode
}

function RequestField({ id, label, required = false, children }: RequestFieldProps) {
  return (
    <label className="request-form-field" htmlFor={id}>
      <span className="request-form-label">
        {label}
        {required && <span className="request-required" aria-hidden="true"> *</span>}
      </span>
      {children}
    </label>
  )
}

function RequestStaffPage() {
  const [step, setStep] = useState(0)
  const [values, setValues] = useState<RequestFormValues>(initialValues)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')
  const [submitError, setSubmitError] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  function updateValue<Key extends keyof RequestFormValues>(
    key: Key,
    value: RequestFormValues[Key],
  ) {
    setValues((currentValues) => ({ ...currentValues, [key]: value }))
  }

  
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (isSubmitting) return

    if (step < steps.length - 1) {
      setStep((currentStep) => currentStep + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    setIsSubmitting(true)
    setSubmitMessage('')
    setSubmitError(false)

    try {
      const apiBaseUrl = import.meta.env.VITE_API_BASE_URL

      if (!apiBaseUrl) {
        throw new Error('The form is not configured correctly. Please contact REF Staffing.')
      }

      const response = await fetch(`${apiBaseUrl}/staff-requests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      })

      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
          result.error || result.message || 'Unable to submit your request. Please try again.'
        )
      }

      setSuccessMessage(
        `Your request has been submitted successfully. Reference: ${result.request_id ?? 'Received'}`
      )
      setSubmitMessage('')
      setSubmitError(false)
    } catch (error) {
      console.error('Staff request submission failed:', error)

      setSubmitMessage(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      )
      setSubmitError(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  function goToStep(nextStep: number) {
    setStep(nextStep)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <ApplicationsClosedDialog />
      <main className="request-staff-page">
        <section className="request-form-hero">
          <div className="request-form-hero-content">
            <h1>Request Healthcare Staff</h1>
            <p>
              Need healthcare assistants or support workers? Complete the form below, and our team
              will review your requirements and contact you regarding suitable, compliance-checked
              workers, subject to availability and confirmation.
            </p>
          </div>
        </section>

        <section className="request-form-section">
          <span className="request-form-pill">Request staff</span>
          <div className="request-form-heading">
            <h2>Client Staffing Request Form</h2>
            <p>
              {step === 2
                ? 'Include relevant service details, duties, required competencies, access or parking instructions. Do not include service-user names, medical records or unnecessary personal information.'
                : 'Complete the form below to tell us about your staffing requirements. Our team will contact you to confirm availability, rates and booking arrangements. Submitting this form does not create a confirmed booking.'}
            </p>
          </div>

          <ol className="request-form-steps" aria-label="Request form progress">
            {steps.map((stepName, index) => {
              const isComplete = index < step
              const isCurrent = index === step

              return (
                <li className={`request-form-step${isCurrent ? ' current' : ''}${isComplete ? ' complete' : ''}`} key={stepName}>
                  <button
                    type="button"
                    aria-current={isCurrent ? 'step' : undefined}
                    disabled={index > step}
                    onClick={() => goToStep(index)}
                  >
                    <span className="request-form-step-number" aria-hidden="true">
                      {isComplete ? '✓' : index + 1}
                    </span>
                    <span>{stepName}</span>
                  </button>
                </li>
              )
            })}
          </ol>

          <form className="request-form" onSubmit={handleSubmit}>
            {step === 0 && (
              <div className="request-form-fields">
                <RequestField id="organisation-name" label="Organisation Name" required>
                  <input id="organisation-name" name="organisationName" autoComplete="organization" required value={values.organisationName} onChange={(event) => updateValue('organisationName', event.target.value)} />
                </RequestField>
                <RequestField id="organisation-type" label="Organisation Type" required>
                  <select id="organisation-type" name="organisationType" required value={values.organisationType} onChange={(event) => updateValue('organisationType', event.target.value)}>
                    <option value="">Select organisation type</option>
                    <option>Residential care</option>
                    <option>Supported living</option>
                    <option>Dementia care</option>
                    <option>Community care</option>
                    <option>Other</option>
                  </select>
                </RequestField>
                <RequestField id="contact-person" label="Contact Person" required>
                  <input id="contact-person" name="contactPerson" autoComplete="name" required value={values.contactPerson} onChange={(event) => updateValue('contactPerson', event.target.value)} />
                </RequestField>
                <RequestField id="job-title" label="Job Title" required>
                  <input id="job-title" name="jobTitle" autoComplete="organization-title" required value={values.jobTitle} onChange={(event) => updateValue('jobTitle', event.target.value)} />
                </RequestField>
                <RequestField id="business-email" label="Business Email" required>
                  <input id="business-email" name="businessEmail" type="email" autoComplete="email" required value={values.businessEmail} onChange={(event) => updateValue('businessEmail', event.target.value)} />
                </RequestField>
                <RequestField id="telephone-number" label="Telephone Number" required>
                  <input id="telephone-number" name="telephone" type="tel" autoComplete="tel" required value={values.telephone} onChange={(event) => updateValue('telephone', event.target.value)} />
                </RequestField>
                <RequestField id="service-address" label="Service Address and Postcode" required>
                  <input id="service-address" name="serviceAddress" autoComplete="street-address" required value={values.serviceAddress} onChange={(event) => updateValue('serviceAddress', event.target.value)} />
                </RequestField>
                <RequestField id="preferred-contact-method" label="Preferred Contact Method" required>
                  <select id="preferred-contact-method" name="preferredContactMethod" required value={values.preferredContactMethod} onChange={(event) => updateValue('preferredContactMethod', event.target.value)}>
                    <option value="">Select a contact method</option>
                    <option>Email</option>
                    <option>Telephone</option>
                    <option>WhatsApp</option>
                  </select>
                </RequestField>
              </div>
            )}

            {step === 1 && (
              <div className="request-form-fields">
                <RequestField id="position-required" label="Position Required" required>
                  <input id="position-required" name="positionRequired" required value={values.positionRequired} onChange={(event) => updateValue('positionRequired', event.target.value)} />
                </RequestField>
                <RequestField id="number-of-workers" label="Number of Workers" required>
                  <input id="number-of-workers" name="numberOfWorkers" type="number" min="1" step="1" required value={values.numberOfWorkers} onChange={(event) => updateValue('numberOfWorkers', event.target.value)} />
                </RequestField>
                <RequestField id="service-type" label="Service Type" required>
                  <select id="service-type" name="serviceType" required value={values.serviceType} onChange={(event) => updateValue('serviceType', event.target.value)}>
                    <option value="">Select service type</option>
                    <option>Residential care</option>
                    <option>Supported living</option>
                    <option>Dementia care</option>
                    <option>Community care</option>
                    <option>Other</option>
                  </select>
                </RequestField>
                <div className="request-form-field-row">
                  <RequestField id="shift-date" label="Shift Date" required>
                    <input id="shift-date" name="shiftDate" type="date" required value={values.shiftDate} onChange={(event) => updateValue('shiftDate', event.target.value)} />
                  </RequestField>
                  <RequestField id="shift-type" label="Shift Type" required>
                    <select id="shift-type" name="shiftType" required value={values.shiftType} onChange={(event) => updateValue('shiftType', event.target.value)}>
                      <option value="">Select shift type</option>
                      <option>Day</option>
                      <option>Night</option>
                      <option>Weekend</option>
                      <option>Other</option>
                    </select>
                  </RequestField>
                </div>
                <div className="request-form-field-row">
                  <RequestField id="start-time" label="Start Time" required>
                    <input id="start-time" name="startTime" type="time" required value={values.startTime} onChange={(event) => updateValue('startTime', event.target.value)} />
                  </RequestField>
                  <RequestField id="end-time" label="End Time" required>
                    <input id="end-time" name="endTime" type="time" required value={values.endTime} onChange={(event) => updateValue('endTime', event.target.value)} />
                  </RequestField>
                </div>
                <RequestField id="assignment-location" label="Assignment Location/Postcode" required>
                  <input id="assignment-location" name="assignmentLocation" required value={values.assignmentLocation} onChange={(event) => updateValue('assignmentLocation', event.target.value)} />
                </RequestField>
                <RequestField id="request-frequency" label="One-off or Recurring" required>
                  <select id="request-frequency" name="frequency" required value={values.frequency} onChange={(event) => updateValue('frequency', event.target.value)}>
                    <option value="">Select request frequency</option>
                    <option>One-off</option>
                    <option>Recurring</option>
                  </select>
                </RequestField>
                <RequestField id="required-duties" label="Required Duties, Training or Competencies">
                  <textarea id="required-duties" name="duties" rows={4} value={values.duties} onChange={(event) => updateValue('duties', event.target.value)} />
                </RequestField>
                <RequestField id="request-urgency" label="Urgency">
                  <select id="request-urgency" name="urgency" value={values.urgency} onChange={(event) => updateValue('urgency', event.target.value)}>
                    <option value="">Select urgency (optional)</option>
                    <option>Standard</option>
                    <option>Urgent</option>
                    <option>Immediate</option>
                  </select>
                </RequestField>
              </div>
            )}

            {step === 2 && (
              <fieldset className="request-form-consents">
                <legend className="visually-hidden">Request declarations</legend>
                <label className="request-consent">
                  <input type="checkbox" required checked={values.authorised} onChange={(event) => updateValue('authorised', event.target.checked)} />
                  <span>I am authorised to submit this request on behalf of the organisation.</span>
                </label>
                <label className="request-consent">
                  <input type="checkbox" required checked={values.accurate} onChange={(event) => updateValue('accurate', event.target.checked)} />
                  <span>The information provided is accurate and does not contain unnecessary sensitive information.</span>
                </label>
                <label className="request-consent">
                  <input type="checkbox" required checked={values.privacyAcknowledged} onChange={(event) => updateValue('privacyAcknowledged', event.target.checked)} />
                  <span>
                    I have read the <a href="/privacy-policy">Privacy Policy</a> and understand that this request does not guarantee worker availability or create a confirmed booking.
                  </span>
                </label>
                <p className="request-form-disclaimer">
                  All requests are subject to worker availability, compliance checks, agreed charge rates and REF Staffing Ltd&apos;s Terms of Business. Submission does not confirm a booking.
                </p>
              </fieldset>
            )}

            <div className={`request-form-actions${step === 0 ? ' first-step' : ''}`}>
              {step > 0 && (
                <button className="request-form-button secondary" type="button" onClick={() => goToStep(step - 1)}>
                  Previous
                </button>
              )}
              <button
  className="request-form-button primary"
  type="submit"
  disabled={isSubmitting}
>
  {isSubmitting
    ? 'Submitting...'
    : step === steps.length - 1
      ? 'Submit Request'
      : 'Next'}
</button>
            </div>
            {step === steps.length - 1 && (
  <>
    <p className="request-form-submit-note">
      Your request will be submitted securely to REF Staffing Ltd.
    </p>

    {submitMessage && submitError && (
      <p
        role="alert"
        style={{
          color: submitError ? '#dc2626' : '#15803d',
          marginTop: '12px',
        }}
      >
        {submitMessage}
      </p>
    )}
  </>
)}
          </form>
        </section>
      </main>
      <SiteFooter />
      <SuccessDialog open={Boolean(successMessage)} title="Request submitted successfully" message={successMessage} onClose={() => setSuccessMessage('')} />
    </>
  )
}

export default RequestStaffPage
