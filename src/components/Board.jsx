import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { CATS } from '../lib/constants'
import { daysLeft, updateTeam, removeTeam } from '../lib/teams'
import TeamCard from './TeamCard'
import './css/Board.css'

const QUICK = [['all', 'Semua'], ['one', 'Butuh 1 orang'], ['many', 'Butuh 2+ orang'], ['soon', 'Segera tutup'], ['mine', 'Tim saya']]

export default function Board({ teams, loading, error }) {
  const { user } = useAuth()
  const [q, setQ] = useState('')
  const [prodi, setProdi] = useState('')
  const [cat, setCat] = useState('')
  const [quick, setQuick] = useState('all')

  const prodis = [...new Set(teams.flatMap((t) => t.prodi))].sort()
  const text = q.trim().toLowerCase()
  const list = teams
    .filter((t) => (!text || (t.title + t.creator).toLowerCase().includes(text)) && (!prodi || t.prodi.includes(prodi)) && (!cat || t.category === cat))
    .filter((t) => quick === 'all' || (quick === 'one' && +t.slots === 1) || (quick === 'many' && +t.slots >= 2) || (quick === 'soon' && daysLeft(t.deadline) <= 7) || (quick === 'mine' && user && t.ownerId === user.id))
    .sort((a, b) => (a.status === 'FULL') - (b.status === 'FULL') || a.deadline.localeCompare(b.deadline))

  const canManage = (t) => user && (t.ownerId === user.id || user.role === 'admin')
  const run = async (fn) => {
    try { await fn() } catch (e) { console.error(e); alert('Aksi gagal. Kamu mungkin tidak punya izin atau koneksi terputus.') }
  }
  const toggle = (t) => run(() => updateTeam(t.id, { status: t.status === 'FULL' ? 'OPEN' : 'FULL' }))
  const del = (t) => { if (confirm('Hapus kartu ini secara permanen?')) run(() => removeTeam(t.id)) }

  return (
    <main className="wrap" id="jelajah">
      <div className="bar">
        <input className="in" placeholder="Cari nama lomba atau pembuat tim" aria-label="Cari" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="in" aria-label="Program studi dicari" value={prodi} onChange={(e) => setProdi(e.target.value)}>
          <option value="">Semua program studi</option>
          {prodis.map((p) => <option key={p}>{p}</option>)}
        </select>
        <select className="in" aria-label="Kategori" value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="">Semua kategori</option>
          {CATS.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div className="chips" role="group" aria-label="Filter cepat">
        {QUICK.map(([k, label]) => (
          <button key={k} className="chip" aria-pressed={quick === k} onClick={() => setQuick(k)}>{label}</button>
        ))}
      </div>
      <div className="head"><h2>Tim yang sedang mencari anggota</h2><span>{list.length} kartu</span></div>
      <div className="grid">
        {list.length ? list.map((t) => (
          <TeamCard key={t.id} team={t} manage={canManage(t)} onToggle={toggle} onDelete={del} />
        )) : (
          <div className="empty">
            {loading ? <b>Memuat kartu tim…</b> : error ? <b>{error}</b> : <><b>Tidak ada tim yang cocok</b><span>Coba ubah filter, atau pasang kebutuhan timmu sendiri.</span></>}
          </div>
        )}
      </div>
    </main>
  )
}
