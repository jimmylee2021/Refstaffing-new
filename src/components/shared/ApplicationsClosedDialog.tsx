import { useEffect, useRef } from 'react'
import './ApplicationsClosedDialog.css'

function ApplicationsClosedDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      className="applications-closed-dialog"
      ref={dialogRef}
      aria-labelledby="applications-closed-title"
      onCancel={(event) => event.preventDefault()}
    >
      <div className="applications-closed-content">
        <span className="application-pill">Staff Application</span>
        <h2 id="applications-closed-title">Applications are not open yet</h2>
        <p>Thank you for your interest in joining REF Staffing. Applications are currently closed.</p>
        <a className="primary-button" href="/recruitment-and-vetting">Return to recruitment</a>
      </div>
    </dialog>
  )
}

export default ApplicationsClosedDialog
