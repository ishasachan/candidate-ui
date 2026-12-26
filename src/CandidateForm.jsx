import { useEffect, useRef, useState } from 'react'
import { saveCandidate } from './api.js'
import Icon from './Icon.jsx'
import { label, STATUSES } from './statuses.js'

/** Adds a candidate, or edits one if it has an ID. The backend does the validation; this shows its messages. */
export default function CandidateForm({ candidate, onClose, onSessionExpired }) {
  const dialog = useRef(null)
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    dialog.current.showModal()
    dialog.current.querySelector('[name=fullName]').focus() // otherwise the close button gets the focus
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    const form = Object.fromEntries(new FormData(event.target))
    setSaving(true)
    try {
      await saveCandidate({
        ...form,
        id: candidate.id,
        version: candidate.version, // lets the backend detect that someone else changed it
        phone: form.phone || null,
        yearsOfExperience: form.yearsOfExperience === '' ? null : Number(form.yearsOfExperience),
        skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
      })
      onClose()
    } catch (e) {
      if (e.status === 401) onSessionExpired()
      setError(e)
      setSaving(false)
    }
  }

  function field(name, text, inputProps) {
    // Errors on a list item arrive as "skills[]"
    const message = error?.fields[name] ?? error?.fields[name + '[]']
    return (
      <label>{text}
        <input name={name} defaultValue={candidate[name] ?? ''} aria-invalid={!!message} {...inputProps} />
        {message && <span className="error">{message}</span>}
      </label>
    )
  }

  return (
    <dialog ref={dialog} className="modal" onClose={onClose} aria-labelledby="form-title">
      <form onSubmit={handleSubmit}>
        <div className="dialog-title">
          <h2 id="form-title">{candidate.id ? 'Edit candidate' : 'Add candidate'}</h2>
          <button type="button" className="icon-button" aria-label="Close" onClick={onClose}><Icon name="close" /></button>
        </div>
        {error && <p className="error" role="alert">{error.message}</p>}
        <div className="form-grid">
          {field('fullName', 'Full name', { required: true })}
          {field('email', 'Email', { required: true, type: 'email' })}
          {field('phone', 'Phone')}
          {field('location', 'Location')}
          {field('currentTitle', 'Current title')}
          {field('yearsOfExperience', 'Years of experience', { required: true, type: 'number', min: 0, max: 70 })}
          {field('skills', 'Skills, separated by commas', { defaultValue: candidate.skills?.join(', ') })}
          <label>Status
            <select name="status" defaultValue={candidate.status ?? 'NEW'}>
              {STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}
            </select>
          </label>
        </div>
        <div className="form-actions">
          <button type="button" onClick={onClose}>Cancel</button>
          <button className="primary" disabled={saving}>{saving ? 'Saving…' : 'Save candidate'}</button>
        </div>
      </form>
    </dialog>
  )
}
