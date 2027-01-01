import { useState, type ChangeEvent, type FormEvent } from 'react'
import SiteFooter from '../layout/SiteFooter'
import ApplicationsClosedDialog from '../shared/ApplicationsClosedDialog'
import SuccessDialog from '../shared/SuccessDialog'
import './RecruitmentApplication.css'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'https://grand-cyan-goldfinch-34.hostingersite.com/api/v1').replace(/\/$/, '')

type InitialData = {
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  postalCode: string
  role: string
  rightToWork: string
  employer: string
  jobTitle: string
  startDate: string
  endDate: string
  mainDuties: string
  qualifications: string
  awardingBody: string
  trainingCertificates: File[]
  declaration1: boolean
  declaration2: boolean
  declaration3: boolean
  declaration4: boolean
  declaration5: boolean
  agreeAll: boolean
  applicantName: string
  declarationDate: string
}

const initialSteps = ['Your Details', 'Role and right to work', 'Applicant Declaration']

function ApplicationHero() {
  return (
    <section className="application-hero">
      <h1>Become a Staff Member at REF Staffing</h1>
      <p>Start your application process today. Complete our online form, upload your credentials, and take the next step toward flexible, rewarding healthcare placements across the UK.</p>
    </section>
  )
}

function Progress({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div className="application-progress" aria-label={`Step ${current + 1} of ${steps.length}`}>
      <span>Step {current + 1} of {steps.length}</span>
      <div className="application-progress-track" aria-hidden="true">
        <div style={{ width: `${((current + 1) / steps.length) * 100}%` }} />
      </div>
    </div>
  )
}

function FieldError({ children }: { children?: string }) {
  return children ? <span className="field-error" role="alert">{children}</span> : null
}

function FileUpload({
  label,
  files,
  onChange,
  accept,
  hint,
}: {
  label: string
  files: File[]
  onChange: (files: File[]) => void
  accept?: string
  hint?: string
}) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange(Array.from(event.target.files ?? []))
  }

  return (
    <div className="file-upload">
      <label>{label}</label>
      <div className="file-upload-box">
        <input type="file" accept={accept} onChange={handleChange} multiple />
        <span>Choose a file or drag and drop it here</span>
        {hint && <small>{hint}</small>}
      </div>
      {files.map((file) => (
        <div className="selected-file" key={`${file.name}-${file.size}`}>
          <span>{file.name}</span>
          <button type="button" onClick={() => onChange(files.filter((item) => item !== file))}>Remove</button>
        </div>
      ))}
    </div>
  )
}

export function InitialRecruitmentForm() {
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [applicationId, setApplicationId] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [data, setData] = useState<InitialData>({
    firstName: '', lastName: '', email: '', phone: '', dateOfBirth: '', postalCode: '',
    role: '', rightToWork: '', employer: '', jobTitle: '', startDate: '', endDate: '',
    mainDuties: '', qualifications: '', awardingBody: '', trainingCertificates: [],
    declaration1: false, declaration2: false, declaration3: false, declaration4: false,
    declaration5: false, agreeAll: false, applicantName: '', declarationDate: '',
  })

  function setValue<K extends keyof InitialData>(key: K, value: InitialData[K]) {
    setData((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: '' }))
  }

  function validate(form: HTMLFormElement) {
    const next: Record<string, string> = {}
    if (step === 0) {
      if (!data.firstName.trim()) next.firstName = 'Enter your first name.'
      if (!data.lastName.trim()) next.lastName = 'Enter your last name.'
      if (!data.email.trim()) next.email = 'Enter your email address.'
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) next.email = 'Enter a valid email address.'
      if (!data.phone.trim()) next.phone = 'Enter your phone number.'
      if (!data.dateOfBirth) next.dateOfBirth = 'Enter your date of birth.'
      if (!data.postalCode.trim()) next.postalCode = 'Enter your postal code.'
    }
    if (step === 1) {
      if (!data.role) next.role = 'Select a role.'
      if (!data.rightToWork) next.rightToWork = 'Select whether you have right to work in the UK.'
      if (!data.employer.trim()) next.employer = 'Enter your employer.'
      if (!data.jobTitle.trim()) next.jobTitle = 'Enter your job title.'
      if (!data.startDate) next.startDate = 'Enter your start date.'
      if (!data.mainDuties.trim()) next.mainDuties = 'Enter your main duties.'
      if (!data.qualifications.trim()) next.qualifications = 'Enter your qualifications.'
      if (!data.awardingBody.trim()) next.awardingBody = 'Enter the awarding body.'
    }
    if (step === 2) {
      const declarations = ['declaration1', 'declaration2', 'declaration3', 'declaration4', 'declaration5'] as const
      const unchecked = declarations.filter((key) => {
        const checkbox = form.querySelector<HTMLInputElement>(`input[type="checkbox"][name="${key}"]`)
        return !checkbox?.checked
      })
      if (unchecked.length) next.declarations = `Please tick every declaration. Still unchecked: ${unchecked.join(', ')}.`
      const agreeAll = form.querySelector<HTMLInputElement>('input[type="checkbox"][name="agreeAll"]')
      if (!agreeAll?.checked) next.agreeAll = 'Tick the final agreement checkbox.'
      if (!data.applicantName.trim()) next.applicantName = 'Enter your full legal name.'
      if (!data.declarationDate) next.declarationDate = 'Enter the declaration date.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function nextStep(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!validate(event.currentTarget)) return

    if (step !== initialSteps.length - 1) {
      setStep((current) => current + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    setLoading(true)
    setErrors({})
    try {
      const applicationPayload = {
        firstName: data.firstName.trim(),
        lastName: data.lastName.trim(),
        email: data.email.trim(),
        phone: data.phone.trim(),
        dateOfBirth: data.dateOfBirth,
        postalCode: data.postalCode.trim(),
        role: data.role,
        rightToWork: data.rightToWork,
        employer: data.employer.trim(),
        jobTitle: data.jobTitle.trim(),
        startDate: data.startDate,
        endDate: data.endDate,
        mainDuties: data.mainDuties.trim(),
        qualifications: data.qualifications.trim(),
        awardingBody: data.awardingBody.trim(),
        declaration1: event.currentTarget.querySelector<HTMLInputElement>('input[name="declaration1"]')?.checked ?? data.declaration1,
        declaration2: event.currentTarget.querySelector<HTMLInputElement>('input[name="declaration2"]')?.checked ?? data.declaration2,
        declaration3: event.currentTarget.querySelector<HTMLInputElement>('input[name="declaration3"]')?.checked ?? data.declaration3,
        declaration4: event.currentTarget.querySelector<HTMLInputElement>('input[name="declaration4"]')?.checked ?? data.declaration4,
        declaration5: event.currentTarget.querySelector<HTMLInputElement>('input[name="declaration5"]')?.checked ?? data.declaration5,
        agreeAll: event.currentTarget.querySelector<HTMLInputElement>('input[name="agreeAll"]')?.checked ?? data.agreeAll,
        applicantName: data.applicantName.trim(),
        declarationDate: data.declarationDate,
      }
      const formData = new FormData()
      formData.append('application', JSON.stringify(applicationPayload))
      data.trainingCertificates.forEach((file) => formData.append('trainingCertificates', file))

      const response = await fetch(`${API_BASE_URL}/applications/stage1`, {
        method: 'POST',
        body: formData,
      })

      const result = await response.json().catch(() => ({})) as {
        message?: string
        error?: string
        application_id?: number
        details?: Record<string, string[] | undefined>
      }

      if (!response.ok) {
        const detailMessage = result.details
          ? Object.entries(result.details)
              .flatMap(([field, messages]) => (messages ?? []).map((message) => `${field}: ${message}`))
              .join(' | ')
          : ''
        throw new Error(detailMessage
          ? `${result.error || 'Please check your application.'} Details: ${detailMessage}`
          : result.error || 'We could not submit your application. Please try again.')
      }
      if (!result.application_id) {
        throw new Error('The server did not confirm an application number. Please contact REF Staffing before submitting again.')
      }

      setApplicationId(result.application_id)
      setSubmitted(true)
      window.history.pushState({}, '', '/initial-application-confirmation')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (error) {
      setErrors({ server: error instanceof Error ? error.message : 'A network error occurred. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  function previousStep() {
    if (step > 0) setStep((current) => current - 1)
  }

  if (submitted) return <Confirmation applicationId={applicationId} />

  return (
    <div className="recruitment-application">
      <ApplicationsClosedDialog />
      <ApplicationHero />
      <main className="application-main">
        <div className="application-pill">Staff Application</div>
        <form onSubmit={nextStep} noValidate>
          <div className="application-form-heading">
            <h2>Staff Application Form</h2>
            <p>Complete this application to register your interest. It takes about 15 minutes. Right-to-work, DBS and certificate checks happen later, with our team.</p>
          </div>
          {errors.server && <p className="field-error" role="alert">{errors.server}</p>}
          {errors.uploads && <p className="field-error" role="alert">{errors.uploads}</p>}
          <Progress steps={initialSteps} current={step} />
          <h3 className="application-section-title">{initialSteps[step]}</h3>

          {step === 0 && (
            <div className="application-fields">
              <label>First Name<span aria-hidden="true">*</span><input value={data.firstName} onChange={(e) => setValue('firstName', e.target.value)} placeholder="e.g., Jane" /><FieldError>{errors.firstName}</FieldError></label>
              <label>Last Name<span aria-hidden="true">*</span><input value={data.lastName} onChange={(e) => setValue('lastName', e.target.value)} placeholder="e.g., Smith" /><FieldError>{errors.lastName}</FieldError></label>
              <label>Email Address<span aria-hidden="true">*</span><input type="email" value={data.email} onChange={(e) => setValue('email', e.target.value)} placeholder="janedow@.com" /><FieldError>{errors.email}</FieldError></label>
              <label>Phone Number<span aria-hidden="true">*</span><input type="tel" value={data.phone} onChange={(e) => setValue('phone', e.target.value)} placeholder="Mobile or Landline" /><FieldError>{errors.phone}</FieldError></label>
              <label>Date of Birth<span aria-hidden="true">*</span><input type="date" value={data.dateOfBirth} onChange={(e) => setValue('dateOfBirth', e.target.value)} /><FieldError>{errors.dateOfBirth}</FieldError></label>
              <label>Postal Code<span aria-hidden="true">*</span><input value={data.postalCode} onChange={(e) => setValue('postalCode', e.target.value)} /><FieldError>{errors.postalCode}</FieldError></label>
            </div>
          )}

          {step === 1 && (
            <div className="application-fields">
              <p className="application-note">Initial information only. We will verify documents with you later.</p>
              <label>Role you are applying for<span aria-hidden="true">*</span><select value={data.role} onChange={(e) => setValue('role', e.target.value)}><option value="">Select</option><option>Support worker</option><option>Healthcare Assistant (HCA)</option><option>Registered Nurse</option></select><FieldError>{errors.role}</FieldError></label>
              <label>Do you have right to work in the UK<span aria-hidden="true">*</span><select value={data.rightToWork} onChange={(e) => setValue('rightToWork', e.target.value)}><option value="">Select</option><option>Yes</option><option>No</option><option>Not sure</option></select><FieldError>{errors.rightToWork}</FieldError></label>
              <h4>Employment experience</h4>
              <p className="application-note">Start with your most recent job.</p>
              <label>Employer<span aria-hidden="true">*</span><input value={data.employer} onChange={(e) => setValue('employer', e.target.value)} placeholder="e.g., Jane" /><FieldError>{errors.employer}</FieldError></label>
              <label>Job title<span aria-hidden="true">*</span><input value={data.jobTitle} onChange={(e) => setValue('jobTitle', e.target.value)} placeholder="e.g., Director of health services" /><FieldError>{errors.jobTitle}</FieldError></label>
              <label>Start date<span aria-hidden="true">*</span><input type="date" value={data.startDate} onChange={(e) => setValue('startDate', e.target.value)} /><FieldError>{errors.startDate}</FieldError></label>
              <label>End date (leave blank if current)<input type="date" value={data.endDate} onChange={(e) => setValue('endDate', e.target.value)} /></label>
              <label>Main duties<span aria-hidden="true">*</span><textarea value={data.mainDuties} onChange={(e) => setValue('mainDuties', e.target.value)} /><FieldError>{errors.mainDuties}</FieldError></label>
              <h4>Qualifications</h4>
              <p className="application-note">Care or health qualifications you hold.</p>
              <label>Qualifications<span aria-hidden="true">*</span><input value={data.qualifications} onChange={(e) => setValue('qualifications', e.target.value)} /><FieldError>{errors.qualifications}</FieldError></label>
              <label>Awarding body<span aria-hidden="true">*</span><input value={data.awardingBody} onChange={(e) => setValue('awardingBody', e.target.value)} /><FieldError>{errors.awardingBody}</FieldError></label>
              <FileUpload label="Upload training certificates (optional)" hint="PDF, JPG or PNG." accept=".pdf,.jpg,.jpeg,.png" files={data.trainingCertificates} onChange={(files) => setValue('trainingCertificates', files)} />
              <FieldError>{errors.uploads}</FieldError>
            </div>
          )}

          {step === 2 && (
            <div className="declaration-fields">
              {([
                ['declaration1', 'I confirm that the information in this application is true, accurate and complete.'],
                ['declaration2', 'I authorise REF Staffing Ltd to verify relevant information at the appropriate recruitment stage.'],
                ['declaration3', 'I understand that any offer is conditional on satisfactory role-appropriate pre-employment checks.'],
                ['declaration4', 'I understand that this is an application for zero-hours agency work. Assignments and minimum hours are not guaranteed.'],
                ['declaration5', 'I have read the linked REF Staffing Ltd Recruitment Privacy Notice.'],
              ] as const).map(([key, text]) => (
                <label className="checkbox-row" key={key}><input type="checkbox" name={key} checked={data[key]} onChange={(e) => setValue(key, e.target.checked)} /><span>{text}</span></label>
              ))}
              <FieldError>{errors.declarations}</FieldError>
              <label>Applicant Name<span aria-hidden="true">*</span><input value={data.applicantName} onChange={(e) => setValue('applicantName', e.target.value)} placeholder="Full Legal Name" /><FieldError>{errors.applicantName}</FieldError></label>
              <label>Date<span aria-hidden="true">*</span><input type="date" value={data.declarationDate} onChange={(e) => setValue('declarationDate', e.target.value)} /><FieldError>{errors.declarationDate}</FieldError></label>
              <label className="checkbox-row"><input type="checkbox" name="agreeAll" checked={data.agreeAll} onChange={(e) => setValue('agreeAll', e.target.checked)} /><span>I agree to all the declaration above.</span></label>
              <FieldError>{errors.agreeAll}</FieldError>
            </div>
          )}

          <div className="application-navigation">
            <button type="button" className="secondary-button" onClick={previousStep} disabled={step === 0}>Previous</button>
            <button type="submit" className="primary-button" disabled={loading}>{loading ? 'Submitting...' : step === initialSteps.length - 1 ? 'Submit' : 'Continue'}</button>
          </div>
        </form>
      </main>
      <SiteFooter />
    </div>
  )
}

export function Confirmation({ applicationId }: { applicationId?: number | null }) {
  const message = applicationId
    ? `Your initial application has been received. A continuation link will be sent to your email address. Application reference: ${applicationId}`
    : 'Your initial application has been received. A continuation link will be sent to your email address.'

  return (
    <div className="recruitment-application">
      <ApplicationHero />
      <main className="confirmation-main" aria-label="Application confirmation" />
      <SiteFooter />
      <SuccessDialog open title="Initial application received" message={message} />
    </div>
  )
}
