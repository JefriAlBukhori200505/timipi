import './css/Hero.css'

const ROWS = [
  ['Data Mining', 2, 1],
  ['Hackathon', 1, 2],
  ['Business Case', 2, 1],
]

export default function Hero({ teams }) {
  const open = teams.filter((t) => t.status !== 'FULL')
  const seats = open.reduce((a, t) => a + (+t.slots || 0), 0)
  const prodi = new Set(open.flatMap((t) => t.prodi)).size
  return (
    <section className="hero">
      <div className="wrap hgrid">
        <div>
          <h1>Masih ada kursi kosong di <em>tim lomba</em> kamu.</h1>
          <p className="lead">Papan terbuka untuk mahasiswa Universitas Sumatera Utara. Pasang kebutuhan timmu, atau temukan tim yang butuh keahlianmu, lalu langsung ngobrol lewat WhatsApp.</p>
          <a className="btn btn-mint" href="#jelajah">Lihat tim yang mencari</a>
          <div className="stats">
            <div><b>{open.length}</b>tim aktif</div>
            <div><b>{seats}</b>kursi kosong</div>
            <div><b>{prodi}</b>program studi dicari</div>
          </div>
        </div>
        <div className="seats" aria-hidden="true">
          <p>Setiap tim punya kursi. Kamu bisa jadi yang mengisinya.</p>
          {ROWS.map(([name, on, pop], r) => (
            <div className="row" key={name}>
              <span>{name}</span>
              {Array.from({ length: on }, (_, i) => <i key={'o' + i} className="seat on" />)}
              {Array.from({ length: pop }, (_, i) => <i key={'p' + i} className="seat pop" style={{ animationDelay: `${0.6 + r * 0.5}s` }} />)}
            </div>
          ))}
        </div>
      </div>
      <div className="waves" aria-hidden="true">
        {[
          'M0 70 C240 10 480 10 720 70 S1200 130 1440 70 C1680 10 1920 10 2160 70 S2640 130 2880 70 V150 H0Z',
          'M0 85 C240 140 480 140 720 85 S1200 30 1440 85 C1680 140 1920 140 2160 85 S2640 30 2880 85 V150 H0Z',
          'M0 100 C240 50 480 50 720 100 S1200 150 1440 100 C1680 50 1920 50 2160 100 S2640 150 2880 100 V150 H0Z',
          'M0 125 C240 95 480 95 720 125 S1200 155 1440 125 C1680 95 1920 95 2160 125 S2640 155 2880 125 V150 H0Z',
        ].map((d) => (
          <svg key={d} viewBox="0 0 2880 150" preserveAspectRatio="none"><path d={d} /></svg>
        ))}
      </div>
    </section>
  )
}
