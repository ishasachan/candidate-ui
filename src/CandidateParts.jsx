// Small pieces shared by the table, the details panel and the sidebar.
import Icon from './Icon.jsx'
import { label } from './statuses.js'

const SKILLS_SHOWN = 3

export const years = (n) => `${n} ${n === 1 ? 'year' : 'years'}`
export const shortDate = (value) => new Date(value).toLocaleDateString('en-US', { dateStyle: 'medium' })

/** Initials on one of four tints. The tint comes from the name, so a person always looks the same. */
export function Avatar({ name }) {
  const words = name.split(' ')
  const initials = words[0][0] + (words.length > 1 ? words.at(-1)[0] : '')
  const tint = [...name].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % 4
  return <span className={`avatar tint-${tint}`} aria-hidden="true">{initials.toUpperCase()}</span>
}

export function StatusBadge({ status }) {
  return <span className={`badge ${status}`}>{label(status)}</span>
}

export function Skills({ skills }) {
  return (
    <div className="chips" title={skills.join(', ')}>
      {skills.slice(0, SKILLS_SHOWN).map((skill) => <span key={skill} className="chip">{skill}</span>)}
      {skills.length > SKILLS_SHOWN && <span>+{skills.length - SKILLS_SHOWN}</span>}
    </div>
  )
}

export function Actions({ candidate, onEdit, onDelete, onView }) {
  const button = (icon, text, onClick) => (
    <button className="icon-button" title={text} aria-label={`${text}: ${candidate.fullName}`} onClick={() => onClick(candidate)}>
      <Icon name={icon} />
    </button>
  )
  return (
    <div className="actions">
      {button('edit', 'Edit', onEdit)}
      {button('trash', 'Delete', onDelete)}
      {button('document', 'View details', onView)}
    </div>
  )
}
