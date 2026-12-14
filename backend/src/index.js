import express from 'express'
import cors from 'cors'
import { config } from './config.js'
import { load, save } from './store.js'

const app = express()
app.use(cors({ origin: config.corsOrigin }))
app.use(express.json())

// Factor XI - Logs: setiap request dicatat ke stdout
app.use((req, res, next) => {
  const t = Date.now()
  res.on('finish', () =>
    console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - t}ms`),
  )
  next()
})

app.get('/api/health', (req, res) => res.json({ status: 'ok', env: config.env }))

app.get('/api/tasks', async (req, res) => res.json(await load()))

app.post('/api/tasks', async (req, res) => {
  const teks = String(req.body?.teks ?? '').trim()
  if (!teks) return res.status(400).json({ error: 'teks wajib diisi' })
  const tasks = await load()
  const task = { id: Date.now(), teks, selesai: false }
  tasks.push(task)
  await save(tasks)
  res.status(201).json(task)
})

app.patch('/api/tasks/:id', async (req, res) => {
  const tasks = await load()
  const task = tasks.find((t) => t.id === Number(req.params.id))
  if (!task) return res.status(404).json({ error: 'tugas tidak ditemukan' })
  if (typeof req.body?.selesai === 'boolean') task.selesai = req.body.selesai
  if (typeof req.body?.teks === 'string' && req.body.teks.trim()) task.teks = req.body.teks.trim()
  await save(tasks)
  res.json(task)
})

app.delete('/api/tasks/:id', async (req, res) => {
  const tasks = await load()
  const sisa = tasks.filter((t) => t.id !== Number(req.params.id))
  if (sisa.length === tasks.length) return res.status(404).json({ error: 'tugas tidak ditemukan' })
  await save(sisa)
  res.status(204).end()
})

app.listen(config.port, () => {
  console.log(`CloudTask API (${config.env}) berjalan di http://localhost:${config.port}`)
})
