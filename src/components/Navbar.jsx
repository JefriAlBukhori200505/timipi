import { Link, useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'
import './css/Navbar.css'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  return (
    <header className="topbar">
      <nav>
        <Link className="logo" to="/"><i>T</i>Timipi <span className="tag">USU Hub</span></Link>
        <div className="navlinks">
          {user && <Link className="lnk" to="/kelola">Tim saya</Link>}
          {user?.role === 'admin' && <Link className="lnk" to="/admin/tim">Moderasi</Link>}
          {user ? (
            <button className="lnk" onClick={() => { logout(); navigate('/') }}>Keluar ({user.name.split(' ')[0]})</button>
          ) : (
            <Link className="lnk" to="/login">Masuk</Link>
          )}
          <Link className="btn btn-mint" to="/buat">+ Buat tim</Link>
        </div>
      </nav>
    </header>
  )
}
