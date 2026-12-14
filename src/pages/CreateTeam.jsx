import { useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'
import TeamForm from '../components/TeamForm'
import { addTeam } from '../lib/teams'

export default function CreateTeam() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const submit = async (data) => {
    try {
      await addTeam({ ...data, ownerId: user.id })
      navigate('/kelola')
    } catch (e) {
      console.error(e)
      alert('Kartu gagal diterbitkan. Periksa isian dan koneksi, lalu coba lagi.')
    }
  }
  return (
    <div className="wrap">
      <TeamForm defaultName={user.name} onSubmit={submit} />
    </div>
  )
}
