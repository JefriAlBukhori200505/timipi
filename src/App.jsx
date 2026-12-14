import { Routes, Route } from 'react-router'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import CreateTeam from './pages/CreateTeam'
import MyTeams from './pages/MyTeams'
import AllTeams from './pages/admin/AllTeams'
import NotFound from './pages/NotFound'
import Forbidden from './pages/Forbidden'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />

        {/* user & admin yang sudah login */}
        <Route element={<ProtectedRoute roles={['user', 'admin']} />}>
          <Route path="buat" element={<CreateTeam />} />
          <Route path="kelola" element={<MyTeams />} />
        </Route>

        {/* khusus admin */}
        <Route element={<ProtectedRoute roles={['admin']} />}>
          <Route path="admin/tim" element={<AllTeams />} />
        </Route>

        <Route path="403" element={<Forbidden />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
