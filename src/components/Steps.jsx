import './css/Steps.css'

const STEPS = [
  ['Cari yang cocok', 'Saring berdasarkan program studi atau kategori lomba. Kartu yang sudah lewat tenggat hilang otomatis.'],
  ['Lanjut ke WhatsApp', 'Satu klik, pesan perkenalan sudah tertulis. Tinggal kirim.'],
  ['Pasang kebutuhan timmu', 'Tekan tombol + untuk menerbitkan kartu. Tandai penuh atau hapus kapan saja.'],
]

export default function Steps() {
  return (
    <section className="wrap">
      <div className="head"><h2>Tiga langkah sampai satu tim</h2></div>
      <div className="steps">
        {STEPS.map(([title, text], i) => (
          <div className="step" key={title}><i>{i + 1}</i><h3>{title}</h3><p>{text}</p></div>
        ))}
      </div>
    </section>
  )
}
