import { useState } from 'react'
import { CATS, PRODI } from '../lib/constants'
import { today } from '../lib/teams'
import './css/TeamForm.css'

const plus14 = () => {
  const d = new Date()
  d.setDate(d.getDate() + 14)
  return d.toISOString().slice(0, 10)
}

export default function TeamForm({ defaultName, onSubmit }) {
  const [f, setF] = useState({ title: '', creator: defaultName, instansi: 'Universitas Sumatera Utara', category: CATS[0], slots: 1, deadline: plus14(), wa: '', note: '' })
  const [prodi, setProdi] = useState([])
  const [draft, setDraft] = useState('')
  const [err, setErr] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const add = (v) => { v = v.trim(); if (v && !prodi.includes(v)) setProdi([...prodi, v]) }

  const submit = () => {
    const list = draft.trim() && !prodi.includes(draft.trim()) ? [...prodi, draft.trim()] : prodi
    const wa = f.wa.replace(/\D/g, '')
    let m = ''
    if (!f.title.trim()) m = 'Isi nama lomba.'
    else if (!f.creator.trim()) m = 'Isi nama kamu.'
    else if (!list.length) m = 'Pilih minimal satu program studi yang dibutuhkan.'
    else if (wa.length < 9 || wa.length > 15) m = 'Nomor WhatsApp belum valid.'
    else if (!f.deadline || f.deadline < today()) m = 'Tenggat harus hari ini atau setelahnya.'
    if (m) return setErr(m)
    onSubmit({ ...f, title: f.title.trim(), creator: f.creator.trim(), wa, prodi: list, slots: Math.max(1, Math.min(10, +f.slots || 1)) })
  }

  return (
    <div className="formcard">
      <h2>Pasang kebutuhan tim</h2>
      <p>Kartu ini tampil untuk semua pengunjung sampai tenggat pendaftaran.</p>
      <div className="f">
        <div className="w"><label htmlFor="iTitle">Nama lomba</label><input id="iTitle" className="in" value={f.title} onChange={set('title')} placeholder="Contoh: Hackathon Merdeka Digital 2026" /></div>
        <div><label htmlFor="iName">Nama kamu</label><input id="iName" className="in" value={f.creator} onChange={set('creator')} /></div>
        <div><label htmlFor="iInst">Instansi</label><input id="iInst" className="in" value={f.instansi} onChange={set('instansi')} /></div>
        <div><label htmlFor="iCat">Kategori</label><select id="iCat" className="in" value={f.category} onChange={set('category')}>{CATS.map((c) => <option key={c}>{c}</option>)}</select></div>
        <div><label htmlFor="iSlots">Kurang berapa orang</label><input id="iSlots" className="in" type="number" min="1" max="10" value={f.slots} onChange={set('slots')} /></div>
        <div><label htmlFor="iDead">Tenggat pendaftaran</label><input id="iDead" className="in" type="date" min={today()} value={f.deadline} onChange={set('deadline')} /></div>
        <div><label htmlFor="iWa">Nomor WhatsApp</label><input id="iWa" className="in" inputMode="tel" placeholder="08123456789" value={f.wa} onChange={set('wa')} /></div>
        <div className="w">
          <label htmlFor="iSkill">Program studi yang dibutuhkan</label>
          <input id="iSkill" className="in" value={draft} placeholder="Ketik lalu tekan Enter, misalnya S1 Statistika" onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(draft); setDraft('') } }} />
          <div className="sel">{PRODI.filter((p) => !prodi.includes(p)).slice(0, 6).map((p) => <button type="button" key={p} className="chip" onClick={() => add(p)}>+ {p}</button>)}</div>
          <div className="sel">{prodi.map((p) => <button type="button" key={p} className="x" onClick={() => setProdi(prodi.filter((y) => y !== p))}>{p}  ×</button>)}</div>
        </div>
        <div className="w"><label htmlFor="iNote">Cerita singkat tim</label><textarea id="iNote" className="in" rows="3" value={f.note} onChange={set('note')} placeholder="Siapa saja yang sudah ada dan apa tugas yang menunggu?" /></div>
      </div>
      <p className="err" role="alert">{err}</p>
      <div className="acts"><button type="button" className="btn btn-ink" onClick={submit}>Terbitkan kartu</button></div>
    </div>
  )
}
