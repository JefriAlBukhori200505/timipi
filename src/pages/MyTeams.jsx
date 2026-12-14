import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'
import TeamCard from '../components/TeamCard'
import useTeams from '../lib/useTeams'
import { updateTeam, removeTeam } from '../lib/teams'
import './css/Auth.css'

const run = async (fn) => {
  try { await fn() } catch (e) { console.error(e); alert('Aksi gagal. Kamu mungkin tidak punya izin atau koneksi terputus.') }
}

export default function MyTeams() {
  const { user } = useAuth()
  const { teams, loading, error } = useTeams()
  const mine = teams.filter((t) => t.ownerId === user.id)
  return (
    <div className="wrap page">
      <h2>Tim saya</h2>
      <p>Kartu yang kamu terbitkan. Tandai penuh kalau kuota sudah terisi.</p>
      {error && <p className="err" role="alert">{error}</p>}
      <div className="grid">
        {mine.length ? mine.map((t) => (
          <TeamCard key={t.id} team={t} manage
            onToggle={(x) => run(() => updateTeam(x.id, { status: x.status === 'FULL' ? 'OPEN' : 'FULL' }))}
            onDelete={(x) => { if (confirm('Hapus kartu ini secara permanen?')) run(() => removeTeam(x.id)) }} />
        )) : (
          <div className="empty">{loading ? <b>Memuat…</b> : <><b>Belum ada kartu</b><span><Link to="/buat">Pasang kebutuhan timmu</Link> dan biarkan orang lain menemukanmu.</span></>}</div>
        )}
      </div>
    </div>
  )
}
