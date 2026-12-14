import { useEffect, useState } from 'react'
import { subscribeTeams } from './teams'

export default function useTeams() {
  const [teams, setTeams] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(
    () =>
      subscribeTeams(
        (list) => { setTeams(list); setError(''); setLoading(false) },
        (e) => { console.error(e); setError('Gagal memuat data tim. Coba muat ulang halaman.'); setLoading(false) },
      ),
    [],
  )

  return { teams, loading, error, refresh: () => {} }
}
