# CloudTask – Tugas 12 (PaaS) & Tugas 13 (SaaS)

Aplikasi front-end **CloudTask** (React + Vite) untuk Tugas 12 Komputasi Awan dan Terdistribusi.

- `/` Beranda · `/aplikasi` Daftar tugas kelompok · `/tim` Profil anggota kelompok
- Data kelompok: `src/data/info.js` · Data anggota: `src/data/anggota.js`

Panduan lengkap pengerjaan tugas: [`dokumen/PANDUAN_PENGERJAAN.md`](dokumen/PANDUAN_PENGERJAAN.md)
Lembar jawaban: `dokumen/Tugas-12_PaaS_Jawaban.docx`

## Struktur (satu codebase)
```
Tugas-Cloud-12/
├── src/                 # front-end React + Vite
│   ├── config.js        # baca VITE_APP_NAME, VITE_API_URL
│   └── services/tasks.js# akses data (API back-end / localStorage)
├── package.json         # dependency front-end
├── .env.example         # template config front-end
└── backend/             # back-end Node.js + Express (REST API)
    ├── src/config.js    # baca PORT, CORS_ORIGIN, DATA_FILE, NODE_ENV
    ├── src/index.js
    ├── package.json     # dependency back-end
    └── .env.example     # template config back-end
```

## Twelve-Factor App (Tugas 13 no 4)
- **Codebase:** front-end dan back-end ada di satu repository Git ini. Semua deploy (lokal, Vercel) berasal dari repo yang sama.
- **Dependencies:** dideklarasikan di `package.json` dan versinya dikunci di `package-lock.json`, masing-masing untuk front-end dan `backend/`. `node_modules/` tidak di-commit, cukup `npm install`.
- **Config:** semua nilai yang berbeda antar environment dibaca dari environment variable. Yang di-commit hanya `.env.example`; file `.env` asli diabaikan Git.

## Menjalankan
Butuh Node.js 20.19+ (atau 22.12+).

Back-end:
```bash
cd backend
npm install
cp .env.example .env      # Windows: copy .env.example .env
npm run dev               # http://localhost:3000/api/health
```

Front-end (terminal lain, dari folder utama):
```bash
npm install
cp .env.example .env.local
npm run dev               # http://localhost:5173
```

Jika `VITE_API_URL` dikosongkan (misalnya di Vercel tanpa back-end), data tugas disimpan di browser.

## Endpoint API
| Method | Path | Keterangan |
|---|---|---|
| GET | /api/health | status & environment |
| GET | /api/tasks | daftar tugas |
| POST | /api/tasks | tambah tugas `{ "teks": "..." }` |
| PATCH | /api/tasks/:id | ubah `{ "selesai": true }` |
| DELETE | /api/tasks/:id | hapus tugas |
