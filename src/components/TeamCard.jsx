import { daysLeft, waLink } from '../lib/teams'
import './css/TeamCard.css'

export default function TeamCard({ team: t, manage, onToggle, onDelete }) {
  const full = t.status === 'FULL'
  const dl = daysLeft(t.deadline)
  const expired = dl < 0
  return (
    <article className={'card' + (full || expired ? ' full' : '')}>
      <div className="top">
        <span className="pill cat">{t.category}</span>
        <span className="pill">{full ? 'Tim penuh' : `Kurang ${t.slots} orang`}</span>
        {expired && <span className="pill warn">Sudah lewat tenggat</span>}
        {!full && !expired && dl <= 7 && <span className="pill warn">{dl <= 0 ? 'Tutup hari ini' : `${dl} hari lagi`}</span>}
      </div>
      <h3>{t.title}</h3>
      <div className="who">
        <div className="av">{t.creator[0].toUpperCase()}</div>
        <div><b>{t.creator}</b>{t.instansi}</div>
      </div>
      <div className="need">
        <small>Program studi yang dicari</small>
        <div className="chips">{t.prodi.map((p) => <span className="pill" key={p}>{p}</span>)}</div>
      </div>
      {t.note && <p className="note">{t.note}</p>}
      <div className="meta">
        <div className="pips">{Array.from({ length: Math.min(+t.slots || 0, 8) }, (_, i) => <i key={i} className={'seat' + (full ? ' on' : '')} />)}</div>
        <span>Tenggat {new Date(t.deadline).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
      </div>
      {full || expired ? (
        <a className="wa" aria-disabled="true">{full ? 'Kuota sudah penuh' : 'Pendaftaran ditutup'}</a>
      ) : (
        <a className="wa" href={waLink(t)} target="_blank" rel="noopener noreferrer">Lanjutkan ke WhatsApp</a>
      )}
      {manage && (
        <div className="own">
          <button onClick={() => onToggle(t)}>{full ? 'Buka kembali' : 'Tandai penuh'}</button>
          <button className="del" onClick={() => onDelete(t)}>Hapus</button>
        </div>
      )}
    </article>
  )
}
