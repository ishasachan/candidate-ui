import { useRef, useState } from 'react'
import { login } from './api.js'
import Brand from './Brand.jsx'

export default function Login({ onLogin }) {
  const [error, setError] = useState('')
  const form = useRef(null)

  // Matches the login in .env.example
  function fillDemo() {
    form.current.username.value = 'demo'
    form.current.password.value = 'demo'
    setError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(form.current)
    try {
      await login(data.get('username'), data.get('password'))
      onLogin()
    } catch (e) {
      setError(e.status === 401 ? 'Wrong username or password' : e.message)
    }
  }

  return (
    <div className="login">
      <form ref={form} className="card" onSubmit={handleSubmit}>
        <Brand />
        <h1>Log in</h1>
        <label>Username<input name="username" autoComplete="username" required autoFocus /></label>
        <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="primary">Log in</button>
        <button type="button" onClick={fillDemo}>Use demo login</button>
      </form>
    </div>
  )
}
