// Factor III - Config: konfigurasi front-end dibaca dari environment (.env.local / env Vercel).
export const config = {
  appName: import.meta.env.VITE_APP_NAME || 'CloudTask',
  apiUrl: (import.meta.env.VITE_API_URL || '').replace(/\/$/, ''),
}
