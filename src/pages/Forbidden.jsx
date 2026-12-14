import { Link } from 'react-router'
import './css/Auth.css'

export default function Forbidden() {
  return (
    <div className="authcard">
      <h2>403 · Akses ditolak</h2>
      <p>Halaman ini hanya untuk admin.</p>
      <Link className="btn btn-ink" to="/">Kembali ke beranda</Link>
    </div>
  )
}
