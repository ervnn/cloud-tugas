import { info } from '../data/info.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          © {info.tahun} {info.kelompok} · {info.kelas} · {info.mataKuliah}
        </p>
        <p className="muted">{info.kampus} · Deployed on Vercel (PaaS)</p>
      </div>
    </footer>
  )
}
