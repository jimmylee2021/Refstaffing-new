import { useEffect, useState, type FormEvent } from 'react'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'https://grand-cyan-goldfinch-34.hostingersite.com/api/v1').replace(/\/$/, '')
import SiteFooter from '../layout/SiteFooter'
import './RecruitmentApplication.css'

type FullData = {
  dbsUpdate: string
  workforce: string
  conditionalCautions: string
  convictions: string
  dbsCertificate: File[]
  entitledToWork: string
  workRestrictions: string
  restrictionDetails: string
  experience: string
  motivation: string
  personCentredSupport: string
  adjustment: string
  adjustmentDetails: string
  referenceName: string
  organisation: string
  referenceJobTitle: string
  relationship: string
  telephone: string
  workEmail: string
  datesKnown: string
  mayContact: string
  course1: string
  awarded1: string
  course2: string
  awarded2: string
  course3: string
  awarded3: string
  course4: string
  awarded4: string
  furtherEducation: string
  regulatoryBody: string
  registrationType: string
  registrationNumber: string
  renewalDate: string
  registrationConditions: string
  trainingCompleted: Record<string, boolean>
  trainingCompletionDates: Record<string, string>
  trainingExpiryDates: Record<string, string>
  trainingCertificates: File[]
  days: string[]
  shifts: string[]
  minimumNotice: string
  maximumWeeklyHours: string
  drivingLicence: string
  vehicleAccess: string
  travelLimitations: string
  privacyConsent: boolean
  informationConfirmed: boolean
}

const steps = [
  'DBS and Criminal Record Information',
  'Right to work and Role Requirement',
  'References',
  'Education, Qualifications & Registration',
  'Training Record',
  'Availability and Travel',
  'Privacy and submit',
]

const trainingCourses = [
  'Care Certificate / mapped standards',
  'ETIPS',
  'Nutrition & Hydration',
  'Dementia Awareness',
  'Diabetes Awareness',
  'End of Life Care',
  'Autism Awareness',
  'MCA & DoLS',
  'Learning Disability Awareness',
  'Dysphagia Awareness',
  'Epilepsy Awareness',
  'Oral Health',
  'Positive Behaviour Support (PBS)',
  'Falls Prevention',
  'Infection Prevention & Control',
  'Pressure Area Care',
  'Medication Awareness',
  'Catheter Care Awareness',
  'Moving & Handling',
  'Basic Life Support',
  'Safeguarding Adults',
  'Fire Safety',
  'Health & Safety',
  'Food Hygiene',
  'Equality, Diversity & Inclusion',
  'GDPR & Confidentiality',
]

function Hero() {
  return (
    <section className="application-hero">
      <h1>Become a Staff Member at REF Staffing</h1>
      <p>Start your application process today. Complete our online form, upload your credentials, and take the next step toward flexible, rewarding healthcare placements across the UK.</p>
    </section>
  )
}

function Progress({ current }: { current: number }) {
  return (
    <div className="application-progress" aria-label={`Step ${current + 1} of ${steps.length}`}>
      <span>Step {current + 1} of {steps.length}</span>
      <div className="application-progress-track"><div style={{ width: `${((current + 1) / steps.length) * 100}%` }} /></div>
    </div>
  )
}

function ErrorText({ text }: { text?: string }) {
  return text ? <span className="field-error" role="alert">{text}</span> : null
}

function FileUpload({ label, hint, files, onChange, accept }: {
  label: string
  hint: string
  files: File[]
  onChange: (files: File[]) => void
  accept: string
}) {
  return (
    <div className="file-upload">
      <label>{label}</label>
      <div className="file-upload-box">
        <input type="file" multiple accept={accept} onChange={(event) => onChange(Array.from(event.target.files ?? []))} />
        <span>Choose a file or drag and drop it here</span>
        <small>{hint}</small>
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

export default function FullRecruitmentApplication({ token }: { token: string }) {
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [tokenStatus, setTokenStatus] = useState<'checking' | 'valid' | 'invalid'>('checking')
  const [submitError, setSubmitError] = useState('')
  const [certificatesUploaded, setCertificatesUploaded] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [data, setData] = useState<FullData>({
    dbsUpdate: '', workforce: '', conditionalCautions: '', convictions: '', dbsCertificate: [],
    entitledToWork: '', workRestrictions: '', restrictionDetails: '', experience: '', motivation: '',
    personCentredSupport: '', adjustment: '', adjustmentDetails: '', referenceName: '',
    organisation: '', referenceJobTitle: '', relationship: '', telephone: '', workEmail: '',
    datesKnown: '', mayContact: '', course1: '', awarded1: '', course2: '', awarded2: '',
    course3: '', awarded3: '', course4: '', awarded4: '', furtherEducation: '',
    regulatoryBody: '', registrationType: '', registrationNumber: '', renewalDate: '',
    registrationConditions: '', trainingCompleted: {}, trainingCompletionDates: {},
    trainingExpiryDates: {}, trainingCertificates: [], days: [], shifts: [], minimumNotice: '',
    maximumWeeklyHours: '', drivingLicence: '', vehicleAccess: '', travelLimitations: '',
    privacyConsent: false, informationConfirmed: false,
  })

  useEffect(() => {
    let active = true
    if (!token || tokenStatus === 'invalid') { setTokenStatus('invalid'); return }
    fetch(API_BASE_URL + '/applications/stage2/invitations/' + encodeURIComponent(token))
      .then(async (response) => {
        const result = await response.json().catch(() => ({})) as { error?: string; valid?: boolean }
        if (!response.ok || !result.valid) throw new Error(result.error || 'This invitation is invalid or expired.')
        if (active) setTokenStatus('valid')
      })
      .catch(() => { if (active) setTokenStatus('invalid') })
    return () => { active = false }
  }, [token])
  function setValue<K extends keyof FullData>(key: K, value: FullData[K]) {
    setData((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: '' }))
  }

  function toggleArray(key: 'days' | 'shifts', value: string) {
    setData((current) => {
      const values = current[key]
      return { ...current, [key]: values.includes(value) ? values.filter((item) => item !== value) : [...values, value] }
    })
  }

  function validate() {
    const next: Record<string, string> = {}
    if (step === 0) {
      if (!data.dbsUpdate) next.dbsUpdate = 'Select an option.'
      if (!data.conditionalCautions) next.conditionalCautions = 'Select an option.'
      if (!data.convictions) next.convictions = 'Select an option.'
    }
    if (step === 1) {
      if (!data.entitledToWork) next.entitledToWork = 'Select an option.'
      if (!data.workRestrictions) next.workRestrictions = 'Select an option.'
      if (!data.experience.trim()) next.experience = 'Summarise your experience.'
      if (!data.motivation.trim()) next.motivation = 'Explain why you want to work for REF Staffing Ltd.'
      if (!data.personCentredSupport.trim()) next.personCentredSupport = 'Describe your person-centred support approach.'
      if (!data.adjustment) next.adjustment = 'Select an option.'
    }
    if (step === 2) {
      if (!data.referenceName.trim()) next.referenceName = 'Enter the reference name.'
      if (!data.organisation.trim()) next.organisation = 'Enter the organisation.'
      if (!data.referenceJobTitle.trim()) next.referenceJobTitle = 'Enter the job title.'
      if (!data.relationship.trim()) next.relationship = 'Enter the relationship.'
      if (!data.workEmail.trim()) next.workEmail = 'Enter the work email.'
      if (!data.datesKnown.trim()) next.datesKnown = 'Enter the dates known or employed.'
      if (!data.mayContact) next.mayContact = 'Select whether we may contact this reference.'
    }
    if (step === 3) {
      if (!data.course1.trim()) next.course1 = 'Enter qualification / course 1.'
      if (!data.awarded1.trim()) next.awarded1 = 'Enter the awarding body and date awarded.'
      if (!data.furtherEducation.trim()) next.furtherEducation = 'Complete this field.'
      if (!data.regulatoryBody.trim()) next.regulatoryBody = 'Enter the regulatory body.'
      if (!data.registrationType.trim()) next.registrationType = 'Enter the registration type / profession.'
      if (!data.registrationNumber.trim()) next.registrationNumber = 'Enter the registration number.'
      if (!data.renewalDate) next.renewalDate = 'Enter the renewal / expiry date.'
      if (!data.registrationConditions.trim()) next.registrationConditions = 'Complete this field.'
    }
    if (step === 6) {
      if (!data.privacyConsent) next.privacyConsent = 'Read and consent to the Privacy Notice.'
      if (!data.informationConfirmed) next.informationConfirmed = 'Confirm that the information is true and complete.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function nextStep(event: FormEvent) {
    event.preventDefault()
    if (!validate()) return
    if (step === steps.length - 1) {
      setLoading(true)
      setSubmitError('')
      try {
        let didUploadCertificates = certificatesUploaded
        if (!didUploadCertificates && (data.dbsCertificate.length || data.trainingCertificates.length)) {
          const uploadBody = new FormData()
          data.dbsCertificate.forEach((file) => uploadBody.append('dbsCertificate', file))
          data.trainingCertificates.forEach((file) => uploadBody.append('trainingCertificates', file))
          const uploadResponse = await fetch(API_BASE_URL + '/applications/stage2/invitations/' + encodeURIComponent(token) + '/documents', { method: 'POST', body: uploadBody })
          const uploadResult = await uploadResponse.json().catch(() => ({})) as { error?: string }
          if (!uploadResponse.ok) throw new Error(uploadResult.error || 'Certificate upload failed. Please try again.')
          didUploadCertificates = true
          setCertificatesUploaded(true)
        }
        const responseData = { ...data, dbsCertificate: undefined, trainingCertificates: undefined, certificatesUploaded: didUploadCertificates }
        const response = await fetch(API_BASE_URL + '/applications/stage2/invitations/' + encodeURIComponent(token), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ payload: responseData }),
        })
        const result = await response.json().catch(() => ({})) as { message?: string; error?: string }
        if (!response.ok) throw new Error(result.error || 'We could not submit your application. Please try again.')
        setSuccess(true)
      } catch (error) {
        setSubmitError(error instanceof Error ? error.message : 'We could not submit your application. Please try again.')
      } finally { setLoading(false) }
    } else {
      setStep((current) => current + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  if (!token || tokenStatus === 'invalid') {
    return (
      <div className="recruitment-application">
        <Hero />
        <main className="confirmation-main">
          <div className="confirmation-card">
            <h2>Continuation link unavailable</h2>
            <p>This Stage 2 invitation is missing, invalid, expired, or has already been used. Please contact the recruitment team for a new link.</p>
            <a className="primary-button" href="/recruitment-and-vetting">Return to recruitment</a>
          </div>
        </main>
        <SiteFooter />
      </div>
    )
  }

  if (tokenStatus === 'checking') { return <div className="recruitment-application"><Hero /><main className="confirmation-main"><div className="confirmation-card"><h2>Validating your invitation</h2><p>Please wait while we securely check your continuation link.</p></div></main><SiteFooter /></div> }

  if (success) {
    return (
      <div className="recruitment-application">
        <Hero />
        <main className="confirmation-main">
          <div className="confirmation-card">
            <h2>Application submitted successfully</h2>
            <p>Your completed application has been received.</p>
            <a className="primary-button" href="/recruitment-and-vetting">Return to recruitment</a>
          </div>
        </main>
        <SiteFooter />
      </div>
    )
  }

  return (
    <div className="recruitment-application">
      <Hero />
      <main className="application-main">
        <div className="application-pill">Staff Application</div>
        <form onSubmit={nextStep} noValidate>
          <div className="application-form-heading">
            <h2>Staff Application Form</h2>
            {step === 0 ? (
              <p>The role may be subject to an appropriate DBS check where legally eligible. The required level and any barred-list check will be determined from the duties. A separate, role-appropriate disclosure process may be used later. Protected cautions and convictions filtered under current rules must not be disclosed.</p>
            ) : (
              <p>Complete the details below to submit your requirements. Our recruitment coordinators will confirm your request promptly.</p>
            )}
          </div>
          <Progress current={step} />
          <h3 className="application-section-title">{steps[step]}</h3>

          {step === 0 && (
            <div className="application-fields">
              <label>Subscribed to the DBS Update Service? Yes / No<span aria-hidden="true">*</span><select value={data.dbsUpdate} onChange={(e) => setValue('dbsUpdate', e.target.value)}><option value="">Select</option><option>Yes</option><option>No</option></select><ErrorText text={errors.dbsUpdate} /></label>
              <label>Workforce shown on current certificate (if known)<select value={data.workforce} onChange={(e) => setValue('workforce', e.target.value)}><option value="">Select</option></select></label>
              <label>Any unspent conditional cautions? Yes / No<span aria-hidden="true">*</span><select value={data.conditionalCautions} onChange={(e) => setValue('conditionalCautions', e.target.value)}><option value="">Select</option><option>Yes</option><option>No</option></select><ErrorText text={errors.conditionalCautions} /></label>
              <label>Any unspent convictions? Yes / No<span aria-hidden="true">*</span><select value={data.convictions} onChange={(e) => setValue('convictions', e.target.value)}><option value="">Select</option><option>Yes</option><option>No</option></select><ErrorText text={errors.convictions} /></label>
              <FileUpload label="Upload DBS certificate" hint="Maximum 500mb File size" accept=".pdf,.jpg,.jpeg,.png" files={data.dbsCertificate} onChange={(files) => setValue('dbsCertificate', files)} />
            </div>
          )}

          {step === 1 && (
            <div className="application-fields">
              <p className="application-note">REF Staffing Ltd will verify the successful applicant’s Right to Work before employment begins. Evidence may be provided through any legally acceptable method. Do not enter a share code or upload identity documents on this form.</p>
              <label>Currently entitled to work in the UK? Yes / No<span aria-hidden="true">*</span><select value={data.entitledToWork} onChange={(e) => setValue('entitledToWork', e.target.value)}><option value="">Select</option><option>Yes</option><option>No</option></select><ErrorText text={errors.entitledToWork} /></label>
              <label>Any work restrictions? Yes / No<span aria-hidden="true">*</span><select value={data.workRestrictions} onChange={(e) => setValue('workRestrictions', e.target.value)}><option value="">Select</option><option>Yes</option><option>No</option></select><ErrorText text={errors.workRestrictions} /></label>
              <label>If restrictions apply, briefly describe limits on hours or type of work<textarea value={data.restrictionDetails} onChange={(e) => setValue('restrictionDetails', e.target.value)} /></label>
              <label>Summarise your relevant healthcare, social care, support or transferable experience<span aria-hidden="true">*</span><textarea value={data.experience} onChange={(e) => setValue('experience', e.target.value)} /><ErrorText text={errors.experience} /></label>
              <label>Why would you like to work for REF Staffing Ltd?<span aria-hidden="true">*</span><textarea value={data.motivation} onChange={(e) => setValue('motivation', e.target.value)} /><ErrorText text={errors.motivation} /></label>
              <label>Describe how you promote dignity, choice, safeguarding and person-centred support<span aria-hidden="true">*</span><textarea value={data.personCentredSupport} onChange={(e) => setValue('personCentredSupport', e.target.value)} /><ErrorText text={errors.personCentredSupport} /></label>
              <label>Yes / No. If yes, please describe the adjustment requested or write “contact me confidentially”<select value={data.adjustment} onChange={(e) => setValue('adjustment', e.target.value)}><option value="">Select</option><option>Yes</option><option>No</option></select><ErrorText text={errors.adjustment} /></label>
              {data.adjustment === 'Yes' && <label>Adjustment requested<textarea value={data.adjustmentDetails} onChange={(e) => setValue('adjustmentDetails', e.target.value)} /></label>}
            </div>
          )}

          {step === 2 && (
            <div className="application-fields">
              <h4>Reference</h4>
              <label>Name / Training<span aria-hidden="true">*</span><input value={data.referenceName} onChange={(e) => setValue('referenceName', e.target.value)} placeholder="e.g., Jane Smith" /><ErrorText text={errors.referenceName} /></label>
              <label>Organisation<span aria-hidden="true">*</span><input value={data.organisation} onChange={(e) => setValue('organisation', e.target.value)} placeholder="e.g., St. Jude Care Home" /><ErrorText text={errors.organisation} /></label>
              <label>Job Title<span aria-hidden="true">*</span><input value={data.referenceJobTitle} onChange={(e) => setValue('referenceJobTitle', e.target.value)} placeholder="e.g., Senior Supervisor" /><ErrorText text={errors.referenceJobTitle} /></label>
              <label>Relationship<span aria-hidden="true">*</span><input value={data.relationship} onChange={(e) => setValue('relationship', e.target.value)} placeholder="e.g., Supervisor" /><ErrorText text={errors.relationship} /></label>
              <label>Telephone<input type="tel" value={data.telephone} onChange={(e) => setValue('telephone', e.target.value)} placeholder="Direct Contact Number" /></label>
              <label>Work Email<span aria-hidden="true">*</span><input type="email" value={data.workEmail} onChange={(e) => setValue('workEmail', e.target.value)} placeholder="supervisor@organisation.co.uk" /><ErrorText text={errors.workEmail} /></label>
              <label>Dates known / employed<span aria-hidden="true">*</span><input value={data.datesKnown} onChange={(e) => setValue('datesKnown', e.target.value)} /><ErrorText text={errors.datesKnown} /></label>
              <label>May Contact Before Interview?<span aria-hidden="true">*</span><select value={data.mayContact} onChange={(e) => setValue('mayContact', e.target.value)}><option value="">Select</option><option>Yes</option><option>No</option></select><ErrorText text={errors.mayContact} /></label>
              <button type="button" className="add-button">+ Add Another Reference</button>
            </div>
          )}

          {step === 3 && (
            <div className="application-fields">
              <h4>Qualification / course 1</h4>
              <label>Qualification / course 1<span aria-hidden="true">*</span><input value={data.course1} onChange={(e) => setValue('course1', e.target.value)} placeholder="e.g., Jane Smith" /><ErrorText text={errors.course1} /></label>
              <label>Awarding body and date awarded<span aria-hidden="true">*</span><input value={data.awarded1} onChange={(e) => setValue('awarded1', e.target.value)} placeholder="e.g., St. Jude Care Home" /><ErrorText text={errors.awarded1} /></label>
              {[2, 3, 4].map((number) => {
                const courseKey = `course${number}` as 'course2' | 'course3' | 'course4'
                const awardedKey = `awarded${number}` as 'awarded2' | 'awarded3' | 'awarded4'
                return (
                  <div className="qualification-group" key={number}>
                    <h4>Qualification / course {number}</h4>
                    <label>Qualification / course {number}<input value={data[courseKey]} onChange={(e) => setValue(courseKey, e.target.value)} placeholder="e.g., Jane Smith" /></label>
                    <label>Awarding body and date awarded<input value={data[awardedKey]} onChange={(e) => setValue(awardedKey, e.target.value)} placeholder="e.g., St. Jude Care Home" /></label>
                  </div>
                )
              })}
              <label>Other relevant education, apprenticeships or continuing professional development<span aria-hidden="true">*</span><textarea value={data.furtherEducation} onChange={(e) => setValue('furtherEducation', e.target.value)} /><ErrorText text={errors.furtherEducation} /></label>
              <h4>Professional Registration (If Applicable)</h4>
              <label>Regulatory body (for example NMC / HCPC)<span aria-hidden="true">*</span><input value={data.regulatoryBody} onChange={(e) => setValue('regulatoryBody', e.target.value)} /><ErrorText text={errors.regulatoryBody} /></label>
              <label>Registration type / profession<span aria-hidden="true">*</span><input value={data.registrationType} onChange={(e) => setValue('registrationType', e.target.value)} /><ErrorText text={errors.registrationType} /></label>
              <label>Registration number<span aria-hidden="true">*</span><input value={data.registrationNumber} onChange={(e) => setValue('registrationNumber', e.target.value)} /><ErrorText text={errors.registrationNumber} /></label>
              <label>Renewal / expiry date<span aria-hidden="true">*</span><input type="date" value={data.renewalDate} onChange={(e) => setValue('renewalDate', e.target.value)} /><ErrorText text={errors.renewalDate} /></label>
              <label>Conditions of practice, restrictions or other relevant registration information<span aria-hidden="true">*</span><textarea value={data.registrationConditions} onChange={(e) => setValue('registrationConditions', e.target.value)} /><ErrorText text={errors.registrationConditions} /></label>
            </div>
          )}

          {step === 4 && (
            <div className="training-table">
              {trainingCourses.map((course) => (
                <div className="training-row" key={course}>
                  <label className="training-course"><input type="checkbox" checked={!!data.trainingCompleted[course]} onChange={(event) => setData((current) => ({ ...current, trainingCompleted: { ...current.trainingCompleted, [course]: event.target.checked } }))} /><span>{course}</span></label>
                  <label>Completion Date<input type="date" value={data.trainingCompletionDates[course] ?? ''} onChange={(event) => setData((current) => ({ ...current, trainingCompletionDates: { ...current.trainingCompletionDates, [course]: event.target.value } }))} /></label>
                  <label>Expiry Date<input type="date" value={data.trainingExpiryDates[course] ?? ''} onChange={(event) => setData((current) => ({ ...current, trainingExpiryDates: { ...current.trainingExpiryDates, [course]: event.target.value } }))} /></label>
                </div>
              ))}
              <FileUpload label="Upload Certificates Obtained" hint="Maximum 500mb File size" accept=".pdf,.jpg,.jpeg,.png" files={data.trainingCertificates} onChange={(files) => setValue('trainingCertificates', files)} />
            </div>
          )}

          {step === 5 && (
            <div className="application-fields">
              <p className="application-note">When you can work.</p>
              <fieldset>
                <legend>Days</legend>
                <div className="option-grid">
                  {['Mon', 'Tue', 'Wed', 'Thurs', 'Fri', 'Sat', 'Sun'].map((day) => (
                    <label className="checkbox-option" key={day}><input type="checkbox" checked={data.days.includes(day)} onChange={() => toggleArray('days', day)} /><span>{day}</span></label>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>Shifts</legend>
                <div className="option-grid">
                  {['Days', 'Evenings', 'Nights', 'Sleep-ins'].map((shift) => (
                    <label className="checkbox-option" key={shift}><input type="checkbox" checked={data.shifts.includes(shift)} onChange={() => toggleArray('shifts', shift)} /><span>{shift}</span></label>
                  ))}
                </div>
              </fieldset>
              <label>Maximum preferred weekly hours<input type="number" min="1" value={data.maximumWeeklyHours} onChange={(event) => setValue('maximumWeeklyHours', event.target.value)} /></label>
              <label>Preferred minimum notice for shifts<input value={data.minimumNotice} onChange={(event) => setValue('minimumNotice', event.target.value)} /></label>
              <label>Full UK driving licence? Yes / No<select value={data.drivingLicence} onChange={(event) => setValue('drivingLicence', event.target.value)}><option value="">Select</option><option>Yes</option><option>No</option></select></label>
              <label>Access to a vehicle for work? Yes / No<select value={data.vehicleAccess} onChange={(event) => setValue('vehicleAccess', event.target.value)}><option value="">Select</option><option>Yes</option><option>No</option></select></label>
              <label>Any travel limitations relevant to the role?<textarea value={data.travelLimitations} onChange={(event) => setValue('travelLimitations', event.target.value)} /></label>
              <FileUpload label="Upload Certificates Obtained" hint="Maximum 500mb File size" accept=".pdf,.jpg,.jpeg,.png" files={data.trainingCertificates} onChange={(files) => setValue('trainingCertificates', files)} />
            </div>
          )}

          {step === 6 && (
            <div className="application-fields privacy-step">
              <fieldset>
                <legend>Availability</legend>
                <p className="application-note">When you can work.</p>
                <div className="option-grid">
                  {['Mon', 'Tue', 'Wed', 'Thurs', 'Fri', 'Sat', 'Sun'].map((day) => (
                    <label className="checkbox-option" key={day}><input type="checkbox" checked={data.days.includes(day)} onChange={() => toggleArray('days', day)} /><span>{day}</span></label>
                  ))}
                </div>
                <div className="option-grid">
                  {['Days', 'Evenings', 'Nights', 'Sleep-ins'].map((shift) => (
                    <label className="checkbox-option" key={shift}><input type="checkbox" checked={data.shifts.includes(shift)} onChange={() => toggleArray('shifts', shift)} /><span>{shift}</span></label>
                  ))}
                </div>
                <label>Minimum shift notice<select value={data.minimumNotice} onChange={(event) => setValue('minimumNotice', event.target.value)}><option value="">Select</option></select></label>
              </fieldset>
              <h3 className="application-section-title">Privacy and submit</h3>
              <p>We use your details only for recruitment and compliance. Read our <a href="/privacy-policy">Privacy Notice</a>.</p>
              <label className="checkbox-row"><input type="checkbox" checked={data.privacyConsent} onChange={(event) => setValue('privacyConsent', event.target.checked)} /><span>I have read the Privacy Notice and consent to REF Staffing processing my application date</span></label>
              <ErrorText text={errors.privacyConsent} />
              <label className="checkbox-row"><input type="checkbox" checked={data.informationConfirmed} onChange={(event) => setValue('informationConfirmed', event.target.checked)} /><span>I confirm the information I have given is true and complete</span></label>
              <ErrorText text={errors.informationConfirmed} />
              <p className="application-note">After you submit, you will see a confirmation and receive an acknowledgement email. Our team will contact you about right-to-work, DBS and certificate checks.</p>
            </div>
          )}

          {submitError && <p className="field-error" role="alert">{submitError}</p>}
          <div className="application-navigation">
            <button type="button" className="secondary-button" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0}>Previous</button>
            <button type="submit" className="primary-button" disabled={loading}>{loading ? 'Submitting...' : step === steps.length - 1 ? 'Submit' : 'Next'}</button>
          </div>
        </form>
      </main>
      <SiteFooter />
    </div>
  )
}
