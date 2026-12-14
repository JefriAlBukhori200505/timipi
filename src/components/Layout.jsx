import { Outlet, Link } from 'react-router'
import Navbar from './Navbar'
import Footer from './Footer'
import './css/Layout.css'

export default function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
      <Link className="fab" to="/buat" aria-label="Tambah kartu tim">
        <b>+</b>
        <span>Tambah kartu tim</span>
      </Link>
    </>
  )
}
