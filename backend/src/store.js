// Penyimpanan sederhana berbasis file JSON (lokasi file diatur lewat config).
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { config } from './config.js'

const awal = [
  { id: 1, teks: 'Membuat repository GitHub', selesai: true },
  { id: 2, teks: 'Deploy aplikasi ke Vercel', selesai: true },
  { id: 3, teks: 'Menerapkan Twelve-Factor App', selesai: false },
]

export async function load() {
  try {
    return JSON.parse(await readFile(config.dataFile, 'utf8'))
  } catch {
    return structuredClone(awal)
  }
}

export async function save(tasks) {
  await mkdir(dirname(config.dataFile), { recursive: true })
  await writeFile(config.dataFile, JSON.stringify(tasks, null, 2))
}
