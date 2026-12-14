import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'
import './css/Auth.css'

export default function Login() {
  const { login, loginWithGoogle } = useAuth()
  const navigate = useNavigate()
  const from = useLocation().state?.from
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  const finish = (r) => {
    setBusy(false)
    if (!r.ok) return setErr(r.error)
    navigate(from || '/', { replace: true })
  }

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setErr('')
    finish(await login(email, password))
  }

  const google = async () => {
    setBusy(true)
    setErr('')
    finish(await loginWithGoogle())
  }

  return (
    <form className="authcard" onSubmit={submit}>
      <h2>Masuk</h2>
      <p>Masuk untuk memasang kartu tim dan mengelolanya.</p>
      <div className="fld"><label htmlFor="em">Email</label><input id="em" className="in" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
      <div className="fld"><label htmlFor="pw">Password</label><input id="pw" className="in" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
      <p className="err" role="alert">{err}</p>
      <button className="btn btn-ink" disabled={busy} style={{ width: '100%', justifyContent: 'center' }}>{busy ? 'Memproses…' : 'Masuk'}</button>
      <p className="or"><span>atau</span></p>
      <button type="button" className="btn gbtn" disabled={busy} onClick={google}>Masuk dengan Google</button>
      <p className="alt">Belum punya akun? <Link to="/register">Daftar</Link></p>
    </form>
  )
}
