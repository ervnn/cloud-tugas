import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { info } from '../data/info.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={close}>
          <img src="/favicon.svg" alt="" width="28" height="28" />
          <span>{info.namaAplikasi}</span>
        </Link>
        <button className="nav-toggle" aria-label="Buka menu" onClick={() => setOpen(!open)}>
          ☰
        </button>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          <NavLink to="/" end onClick={close}>Beranda</NavLink>
          <NavLink to="/aplikasi" onClick={close}>Aplikasi</NavLink>
          <NavLink to="/tim" onClick={close}>Profil Tim</NavLink>
        </nav>
      </div>
    </header>
  )
}
