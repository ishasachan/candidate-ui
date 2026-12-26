import { useEffect, useState } from 'react'
import { deleteCandidate, searchCandidates } from './api.js'
import CandidateDetails from './CandidateDetails.jsx'
import CandidateForm from './CandidateForm.jsx'
import CandidateList from './CandidateList.jsx'
import ConfirmDelete from './ConfirmDelete.jsx'
import Filters from './Filters.jsx'
import Icon from './Icon.jsx'
import Sidebar from './Sidebar.jsx'

const NO_FILTERS = { q: '', status: '', skill: '', location: '', minExperience: '', maxExperience: '' }

/** Holds all the page's state. The components it renders only display it and report clicks. */
export default function CandidatesPage({ onLogout }) {
  const [filters, setFilters] = useState(NO_FILTERS)
  const [page, setPage] = useState(0)
  const [sort, setSort] = useState('createdAt,desc')
  const [refresh, setRefresh] = useState(0) // increase to reload after a change

  const [results, setResults] = useState(null)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState(null) // null = closed, {} = new, candidate = edit
  const [viewing, setViewing] = useState(null) // the candidate in the details panel
  const [deleting, setDeleting] = useState(null) // the candidate waiting for confirmation

  function showError(e) {
    if (e.status === 401) onLogout()
    else setError(e.message)
  }

  useEffect(() => {
    let outdated = false // a slow old response must not replace a newer one
    const timer = setTimeout(async () => { // wait for a pause in typing
      try {
        const data = await searchCandidates(filters, page, sort)
        if (outdated) return
        setError('')
        setResults(data)
        // Deleting the last row of the last page leaves it empty, so step back.
        if (page > 0 && page >= data.page.totalPages) setPage(Math.max(0, data.page.totalPages - 1))
      } catch (e) {
        if (!outdated) showError(e)
      }
    }, 250)
    return () => {
      outdated = true
      clearTimeout(timer)
    }
  }, [filters, page, sort, refresh])

  function changeFilter(name, value) {
    setFilters({ ...filters, [name]: value })
    setPage(0)
  }

  function clearFilters() {
    setFilters(NO_FILTERS)
    setPage(0)
  }

  function changeSort(newSort) {
    setSort(newSort)
    setPage(0)
  }

  async function handleDelete() {
    setDeleting(null)
    try {
      await deleteCandidate(deleting.id)
      setRefresh(refresh + 1)
    } catch (e) {
      showError(e)
    }
  }

  const actions = { onEdit: setEditing, onView: setViewing, onDelete: setDeleting }

  // Reload even on cancel: after an edit conflict, the table must pick up the newer version.
  function closeForm() {
    setEditing(null)
    setRefresh(refresh + 1)
  }

  return (
    <div className="shell">
      <Sidebar onLogout={onLogout} />

      <main>
        <div className="heading">
          <h1>Candidates</h1>
          {results && (
            <small>({results.page.totalElements.toLocaleString()} {results.page.totalElements === 1 ? 'candidate' : 'candidates'} applied)</small>
          )}
          <button className="primary" onClick={() => setEditing({})}><Icon name="plus" /> Add candidate</button>
        </div>
        {error && <p className="error card" role="alert">{error}</p>}

        <section className="card">
          <Filters
            filters={filters}
            onChange={changeFilter}
            onClear={clearFilters}
          />
          {results && (
            <CandidateList
              results={results}
              sort={sort}
              onSort={changeSort}
              onPage={setPage}
              actions={actions}
            />
          )}
        </section>
      </main>

      {editing && (
        <CandidateForm
          candidate={editing}
          onClose={closeForm}
          onSessionExpired={onLogout}
        />
      )}
      {viewing && <CandidateDetails candidate={viewing} onClose={() => setViewing(null)} />}
      {deleting && (
        <ConfirmDelete candidate={deleting} onConfirm={handleDelete} onClose={() => setDeleting(null)} />
      )}
    </div>
  )
}
