import TeamCard from '../../components/TeamCard'
import useTeams from '../../lib/useTeams'
import { removeTeam } from '../../lib/teams'
import '../css/Auth.css'

/* Moderasi: admin melihat semua kartu (termasuk yang sudah lewat tenggat) dan bisa menghapus */
export default function AllTeams() {
  const { teams, loading, error } = useTeams()
  const del = async (t) => {
    if (!confirm('Hapus kartu ini?')) return
    try { await removeTeam(t.id) } catch (e) { console.error(e); alert('Gagal menghapus kartu.') }
  }
  return (
    <div className="wrap page">
      <h2>Moderasi kartu tim</h2>
      <p>{loading ? 'Memuat…' : `${teams.length} kartu tersimpan.`} Hapus kartu yang melanggar aturan atau sudah tidak relevan.</p>
      {error && <p className="err" role="alert">{error}</p>}
      <div className="grid">
        {teams.map((t) => (
          <TeamCard key={t.id} team={t} manage onToggle={() => {}} onDelete={del} />
        ))}
      </div>
    </div>
  )
}
