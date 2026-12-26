import { useEffect, useRef } from 'react'

export default function ConfirmDelete({ candidate, onConfirm, onClose }) {
  const dialog = useRef(null)
  useEffect(() => dialog.current.showModal(), [])

  return (
    <dialog ref={dialog} className="confirm" onClose={onClose} aria-labelledby="confirm-title">
      <h2 id="confirm-title">Delete {candidate.fullName}?</h2>
      <p className="muted">This permanently removes the candidate and can't be undone.</p>
      <div className="form-actions">
        <button autoFocus onClick={onClose}>Cancel</button>
        <button className="primary danger" onClick={onConfirm}>Delete candidate</button>
      </div>
    </dialog>
  )
}
