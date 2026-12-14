import { useEffect, useState } from 'react'
import { mode, getTasks, addTask, updateTask, removeTask } from '../services/tasks.js'

export default function Aplikasi() {
  const [items, setItems] = useState([])
  const [teks, setTeks] = useState('')
  const [filter, setFilter] = useState('semua')
  const [error, setError] = useState('')

  const jalankan = async (aksi) => {
    try {
      setError('')
      await aksi()
    } catch {
      setError('Gagal terhubung ke server back-end.')
    }
  }

  useEffect(() => {
    jalankan(async () => setItems(await getTasks()))
  }, [])

  const tambah = (e) => {
    e.preventDefault()
    const t = teks.trim()
    if (!t) return
    jalankan(async () => {
      const baru = await addTask(t)
      setItems((prev) => [...prev, baru])
      setTeks('')
    })
  }
  const toggle = (item) =>
    jalankan(async () => {
      const hasil = await updateTask(item.id, { selesai: !item.selesai })
      setItems((prev) => prev.map((i) => (i.id === item.id ? hasil : i)))
    })
  const hapus = (id) =>
    jalankan(async () => {
      await removeTask(id)
      setItems((prev) => prev.filter((i) => i.id !== id))
    })

  const tampil = items.filter((i) =>
    filter === 'aktif' ? !i.selesai : filter === 'selesai' ? i.selesai : true,
  )
  const jumlahSelesai = items.filter((i) => i.selesai).length
  const persen = items.length ? Math.round((jumlahSelesai / items.length) * 100) : 0

  return (
    <section className="app-page">
      <h1>Daftar Tugas Kelompok</h1>
      <p className="muted">
        {mode === 'api' ? 'Data tersimpan di server back-end (REST API).' : 'Data tersimpan di browser Anda.'}
      </p>
      {error && <p className="error">{error}</p>}

      <div className="card">
        <div className="progress-head">
          <span>Progres</span>
          <strong>{jumlahSelesai}/{items.length} selesai ({persen}%)</strong>
        </div>
        <div className="progress"><div style={{ width: `${persen}%` }} /></div>

        <form className="todo-form" onSubmit={tambah}>
          <input
            value={teks}
            onChange={(e) => setTeks(e.target.value)}
            placeholder="Tulis tugas baru…"
            aria-label="Tugas baru"
          />
          <button className="btn btn-primary" type="submit">Tambah</button>
        </form>

        <div className="filters">
          {['semua', 'aktif', 'selesai'].map((f) => (
            <button key={f} className={filter === f ? 'chip active' : 'chip'} onClick={() => setFilter(f)}>
              {f[0].toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <ul className="todo-list">
          {tampil.length === 0 && <li className="empty">Tidak ada tugas.</li>}
          {tampil.map((i) => (
            <li key={i.id} className={i.selesai ? 'done' : ''}>
              <label>
                <input type="checkbox" checked={i.selesai} onChange={() => toggle(i)} />
                <span>{i.teks}</span>
              </label>
              <button className="icon-btn" onClick={() => hapus(i.id)} aria-label="Hapus">✕</button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
