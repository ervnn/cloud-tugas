// Layanan data tugas. Jika VITE_API_URL diisi, data diambil dari back-end;
// jika kosong, data disimpan di browser (localStorage).
import { config } from '../config.js'

export const mode = config.apiUrl ? 'api' : 'local'

const KEY = 'cloudtask-items'
const awal = [
  { id: 1, teks: 'Membuat repository GitHub', selesai: true },
  { id: 2, teks: 'Deploy aplikasi ke Vercel', selesai: true },
  { id: 3, teks: 'Menerapkan Twelve-Factor App', selesai: false },
]

const local = {
  read() {
    try {
      const data = JSON.parse(localStorage.getItem(KEY))
      return Array.isArray(data) ? data : awal
    } catch {
      return awal
    }
  },
  write(items) {
    localStorage.setItem(KEY, JSON.stringify(items))
    return items
  },
}

async function request(path, options = {}) {
  const res = await fetch(`${config.apiUrl}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) throw new Error(`API error ${res.status}`)
  return res.status === 204 ? null : res.json()
}

export async function getTasks() {
  return mode === 'api' ? request('/api/tasks') : local.read()
}

export async function addTask(teks) {
  if (mode === 'api') return request('/api/tasks', { method: 'POST', body: JSON.stringify({ teks }) })
  const task = { id: Date.now(), teks, selesai: false }
  local.write([...local.read(), task])
  return task
}

export async function updateTask(id, patch) {
  if (mode === 'api') return request(`/api/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(patch) })
  const items = local.read().map((t) => (t.id === id ? { ...t, ...patch } : t))
  local.write(items)
  return items.find((t) => t.id === id)
}

export async function removeTask(id) {
  if (mode === 'api') return request(`/api/tasks/${id}`, { method: 'DELETE' })
  local.write(local.read().filter((t) => t.id !== id))
}
