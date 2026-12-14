import Hero from '../components/Hero'
import Board from '../components/Board'
import Steps from '../components/Steps'
import useTeams from '../lib/useTeams'
import { isLive } from '../lib/teams'

export default function Home() {
  const { teams, loading, error } = useTeams()
  const live = teams.filter(isLive)
  return (
    <>
      <Hero teams={live} />
      <Board teams={live} loading={loading} error={error} />
      <Steps />
    </>
  )
}
