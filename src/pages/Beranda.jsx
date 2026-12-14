import { Link } from 'react-router-dom'
import { info } from '../data/info.js'

const fitur = [
  { ikon: '✅', judul: 'Kelola Tugas', isi: 'Tambah, tandai selesai, dan hapus tugas kelompok dalam satu halaman.' },
  { ikon: '💾', judul: 'Tersimpan Otomatis', isi: 'Data tugas disimpan di server back-end (REST API), atau di browser jika back-end tidak dipakai.' },
  { ikon: '☁️', judul: 'Di-deploy di PaaS', isi: 'Aplikasi di-build dan di-hosting otomatis oleh Vercel setiap kali kode di-push ke GitHub.' },
  { ikon: '👥', judul: 'Profil Tim', isi: 'Halaman khusus yang memuat profil seluruh anggota kelompok.' },
]

export default function Beranda() {
  return (
    <>
      <section className="hero">
        <span className="badge">Tugas 12 · Platform as a Service</span>
        <h1>{info.namaAplikasi}</h1>
        <p className="lead">{info.tagline}</p>
        <div className="hero-actions">
          <Link to="/aplikasi" className="btn btn-primary">Coba Aplikasi</Link>
          <Link to="/tim" className="btn btn-ghost">Lihat Profil Tim</Link>
        </div>
      </section>

      <section>
        <h2 className="section-title">Fitur</h2>
        <div className="grid grid-4">
          {fitur.map((f) => (
            <div className="card" key={f.judul}>
              <div className="feature-icon">{f.ikon}</div>
              <h3>{f.judul}</h3>
              <p className="muted">{f.isi}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="card info-deploy">
        <h2>Alur Deploy</h2>
        <ol className="steps">
          <li><strong>Push</strong> kode ke repository GitHub.</li>
          <li><strong>Build</strong> – Vercel menjalankan <code>npm install</code> dan <code>npm run build</code>.</li>
          <li><strong>Deploy</strong> – hasil build (folder <code>dist</code>) disebar ke Edge Network Vercel.</li>
          <li><strong>Live</strong> – aplikasi dapat diakses lewat domain <code>*.vercel.app</code>.</li>
        </ol>
      </section>
    </>
  )
}
