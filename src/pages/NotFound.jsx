import { Link } from 'react-router'
import './css/Auth.css'

export default function NotFound() {
  return (
    <div className="authcard">
      <h2>404 · Halaman tidak ditemukan</h2>
      <p>Alamat yang kamu buka tidak ada.</p>
      <Link className="btn btn-ink" to="/">Kembali ke beranda</Link>
    </div>
  )
}
