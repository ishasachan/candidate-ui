import { useState } from 'react'
import { isLoggedIn, logout } from './api.js'
import CandidatesPage from './CandidatesPage.jsx'
import Login from './Login.jsx'

export default function App() {
  const [loggedIn, setLoggedIn] = useState(isLoggedIn())

  function handleLogout() {
    logout()
    setLoggedIn(false)
  }

  return loggedIn
    ? <CandidatesPage onLogout={handleLogout} />
    : <Login onLogin={() => setLoggedIn(true)} />
}
