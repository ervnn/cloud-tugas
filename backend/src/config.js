// Factor III - Config: semua konfigurasi dibaca dari environment variable (.env),
// tidak ada nilai yang di-hardcode di dalam kode.
import 'dotenv/config'

export const config = {
  env: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 3000),
  corsOrigin: (process.env.CORS_ORIGIN ?? 'http://localhost:5173')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  dataFile: process.env.DATA_FILE ?? './data/tasks.json',
}
