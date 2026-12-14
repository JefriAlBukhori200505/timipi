import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'
import './css/Auth.css'

export default function Register() {
  const { register, loginWithGoogle } = useAuth()
  const navigate = useNavigate()
  const [f, setF] = useState({ name: '', email: '', password: '' })
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const finish = (r) => {
    setBusy(false)
    if (!r.ok) return setErr(r.error)
    navigate('/', { replace: true })
  }

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setErr('')
    finish(await register(f))
  }

  const google = async () => {
    setBusy(true)
    setErr('')
    finish(await loginWithGoogle())
  }

  return (
    <form className="authcard" onSubmit={submit}>
      <h2>Daftar</h2>
      <p>Buat akun mahasiswa untuk mulai mencari tim.</p>
      <div className="fld"><label htmlFor="nm">Nama</label><input id="nm" className="in" value={f.name} onChange={set('name')} required /></div>
      <div className="fld"><label htmlFor="em">Email</label><input id="em" className="in" type="email" value={f.email} onChange={set('email')} required /></div>
      <div className="fld"><label htmlFor="pw">Password</label><input id="pw" className="in" type="password" value={f.password} onChange={set('password')} required /></div>
      <p className="err" role="alert">{err}</p>
      <button className="btn btn-ink" disabled={busy} style={{ width: '100%', justifyContent: 'center' }}>{busy ? 'Memproses…' : 'Daftar'}</button>
      <p className="or"><span>atau</span></p>
      <button type="button" className="btn gbtn" disabled={busy} onClick={google}>Daftar dengan Google</button>
      <p className="alt">Sudah punya akun? <Link to="/login">Masuk</Link></p>
    </form>
  )
}
