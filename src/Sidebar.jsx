import { currentUser } from './api.js'
import Brand from './Brand.jsx'
import { Avatar } from './CandidateParts.jsx'
import Icon from './Icon.jsx'

export default function Sidebar({ onLogout }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-top"><Brand /></div>

      <nav aria-label="Main menu">
        <p className="nav-heading">MAIN MENU</p>
        <a className="nav-item" href="/" aria-current="page"><Icon name="person" /><span>Candidates</span></a>
      </nav>

      <div className="profile">
        <Avatar name={currentUser() ?? 'User'} />
        <div><strong>{currentUser()}</strong><small>Signed in</small></div>
        <button className="icon-button" title="Log out" aria-label="Log out" onClick={onLogout}><Icon name="logout" /></button>
      </div>
    </aside>
  )
}
