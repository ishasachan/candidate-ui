import { useEffect, useRef } from 'react'
import { shortDate, StatusBadge } from './CandidateParts.jsx'
import Icon from './Icon.jsx'

/** Read-only panel with everything known about one candidate. */
export default function CandidateDetails({ candidate: c, onClose }) {
  const dialog = useRef(null)
  useEffect(() => dialog.current.showModal(), [])

  const row = (name, value) => <div><dt>{name}</dt><dd>{value || '–'}</dd></div>

  return (
    <dialog ref={dialog} className="drawer" onClose={onClose} aria-labelledby="details-title">
      <div className="dialog-title">
        <h2 id="details-title">{c.fullName}</h2>
        <button className="icon-button" aria-label="Close" onClick={onClose}><Icon name="close" /></button>
      </div>
      <dl>
        {row('Status', <StatusBadge status={c.status} />)}
        {row('Email', c.email)}
        {row('Phone', c.phone)}
        {row('Location', c.location)}
        {row('Current title', c.currentTitle)}
        {row('Years of experience', String(c.yearsOfExperience))}
        {row('Skills', c.skills.join(', '))}
        {row('Applied on', shortDate(c.createdAt))}
      </dl>
    </dialog>
  )
}
