import { useEffect, useRef } from 'react'
import './SuccessDialog.css'

type SuccessDialogProps = {
  open: boolean
  title: string
  message: string
  onClose?: () => void
}

function SuccessDialog({ open, title, message, onClose }: SuccessDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      className="success-dialog"
      ref={dialogRef}
      aria-labelledby="success-dialog-title"
      aria-describedby="success-dialog-message"
      onClose={onClose}
    >
      <div className="success-dialog-content">
        <div className="success-dialog-icon" aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="22" />
            <path d="m14 24 7 7 14-15" />
          </svg>
        </div>
        <h2 id="success-dialog-title">{title}</h2>
        <p id="success-dialog-message">{message}</p>
        <button className="success-dialog-button" type="button" onClick={() => dialogRef.current?.close()}>
          Close
        </button>
      </div>
    </dialog>
  )
}

export default SuccessDialog
