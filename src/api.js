// Every call to the backend goes through request().

const BASE = '/api/v1/candidates'

// sessionStorage survives a page reload and is cleared when the tab closes.
const STORAGE_KEY = 'auth'

export const isLoggedIn = () => sessionStorage.getItem(STORAGE_KEY) !== null
export const currentUser = () => sessionStorage.getItem('username')
export const logout = () => sessionStorage.clear()

export async function login(username, password) {
  const bytes = new TextEncoder().encode(`${username}:${password}`)
  sessionStorage.setItem(STORAGE_KEY, 'Basic ' + btoa(String.fromCharCode(...bytes)))
  sessionStorage.setItem('username', username)
  await request('?size=1') // throws, and clears the stored login, if the password is wrong
}

async function request(path = '', method = 'GET', body) {
  const headers = { Authorization: sessionStorage.getItem(STORAGE_KEY) ?? '' }
  if (body) headers['Content-Type'] = 'application/json'

  const response = await fetch(BASE + path, {
    method,
    headers,
    body: body && JSON.stringify(body),
    credentials: 'omit', // stops the browser showing its own login popup on a 401
  })
  if (response.ok) return response.status === 204 ? null : response.json()

  if (response.status === 401) logout()
  const problem = await response.json().catch(() => ({}))
  const error = new Error(problem.detail ?? `Request failed (${response.status})`)
  error.status = response.status
  error.fields = problem.errors ?? {} // validation messages, by field name
  throw error
}

export function searchCandidates(filters, page, sort) {
  const params = new URLSearchParams({ page, sort, size: 10 })
  for (const [name, value] of Object.entries(filters)) {
    if (value !== '') params.set(name, value)
  }
  return request('?' + params)
}

export const saveCandidate = (candidate) =>
  candidate.id
    ? request('/' + candidate.id, 'PUT', candidate)
    : request('', 'POST', candidate)

export const deleteCandidate = (id) => request('/' + id, 'DELETE')
