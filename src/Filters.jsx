import { useState } from 'react'
import Icon from './Icon.jsx'
import { label, STATUSES } from './statuses.js'

/** The bar above the table: candidate search, and a panel of filters. */
export default function Filters({ filters, onChange, onClear }) {
  const [open, setOpen] = useState(false)

  const field = (name) => ({
    value: filters[name],
    onChange: (event) => onChange(name, event.target.value),
  })

  return (
    <>
      <div className="toolbar">
        <label className="search">
          <Icon name="search" />
          <input type="search" aria-label="Search candidates by name, email or title" placeholder="Search candidates..." maxLength="100" {...field('q')} />
        </label>
        <button className="filter-button" aria-expanded={open} onClick={() => setOpen(!open)}><Icon name="filter" /> Filters</button>
      </div>
      {open && (
        <div className="filter-panel">
          <label>Status
            <select {...field('status')}>
              <option value="">All</option>
              {STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}
            </select>
          </label>
          <label>Skills<input placeholder="java, sql" {...field('skill')} /></label>
          <label>Location<input maxLength="100" {...field('location')} /></label>
          <label>Min years<input type="number" min="0" {...field('minExperience')} /></label>
          <label>Max years<input type="number" min="0" {...field('maxExperience')} /></label>
          <button onClick={onClear}>Clear all</button>
        </div>
      )}
    </>
  )
}
