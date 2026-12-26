import { Actions, Avatar, shortDate, Skills, StatusBadge, years } from './CandidateParts.jsx'
import Icon from './Icon.jsx'

/** One page of candidates. `actions` holds onEdit, onDelete and onView. */
export default function CandidateList({ results, sort, onSort, onPage, actions }) {
  const { content, page } = results

  if (content.length === 0) return <p className="empty">No candidates found</p>

  return (
    <>
      <Table candidates={content} sort={sort} onSort={onSort} actions={actions} />
      {page.totalPages > 1 && (
        <nav className="pager" aria-label="Pages">
          <span>Page {page.number + 1} of {page.totalPages}</span>
          <button disabled={page.number === 0} onClick={() => onPage(page.number - 1)}>Previous</button>
          <button disabled={page.number + 1 >= page.totalPages} onClick={() => onPage(page.number + 1)}>Next</button>
        </nav>
      )}
    </>
  )
}

function Person({ candidate }) {
  return (
    <div className="person">
      <Avatar name={candidate.fullName} />
      <div><strong>{candidate.fullName}</strong><small>{candidate.location}</small></div>
    </div>
  )
}

function Table({ candidates, sort, onSort, actions }) {
  const [sortField, sortDirection] = sort.split(',')

  function sortableHeader(field, text) {
    const active = field === sortField
    const next = active && sortDirection === 'asc' ? 'desc' : 'asc'
    return (
      <th aria-sort={active ? (sortDirection === 'asc' ? 'ascending' : 'descending') : 'none'}>
        <button className="sort" onClick={() => onSort(`${field},${next}`)}>{text} <Icon name="sort" /></button>
      </th>
    )
  }

  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            {sortableHeader('fullName', 'Candidates')}
            {sortableHeader('status', 'Status')}
            {sortableHeader('createdAt', 'Applied On')}
            {sortableHeader('yearsOfExperience', 'Experience')}
            <th>Skills</th>
            <th className="col-actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {candidates.map((c) => (
            <tr key={c.id}>
              <td><Person candidate={c} /></td>
              <td><StatusBadge status={c.status} /></td>
              <td>{shortDate(c.createdAt)}</td>
              <td>{years(c.yearsOfExperience)}</td>
              <td><Skills skills={c.skills} /></td>
              <td className="col-actions"><Actions candidate={c} {...actions} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
