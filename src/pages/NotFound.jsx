import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="hero">
      <h1>404</h1>
      <p className="lead">Halaman tidak ditemukan.</p>
      <Link to="/" className="btn btn-primary">Kembali ke Beranda</Link>
    </section>
  )
}
