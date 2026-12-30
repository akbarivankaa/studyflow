# StudyFlow - Aplikasi Manajemen Tugas Perkuliahan

StudyFlow merupakan aplikasi manajemen tugas perkuliahan berbasis web yang dikembangkan untuk membantu mahasiswa mengatur, memantau, dan mengelola tugas akademik. Aplikasi ini menyediakan fitur autentikasi pengguna, pengelolaan tugas, serta integrasi AI untuk membantu membuat draf tugas berdasarkan deskripsi dalam bahasa alami.

Proyek ini dikembangkan secara bertahap sebagai bagian dari tugas perkuliahan, mulai dari pengembangan REST API, integrasi database PostgreSQL, autentikasi JWT, fitur AI, hingga deployment ke lingkungan production.

## Informasi Proyek

| Informasi | Keterangan |
|---|---|
| Nama Proyek | StudyFlow |
| Nama Mahasiswa | Muhammad Akbar Ivanka |
| NIM | 103122400069 |
| Frontend | React + Vite |
| Backend | NestJS + TypeScript |
| Database | PostgreSQL |
| ORM | Prisma 7 |
| AI Provider | Google Gemini |
| Frontend Hosting | Vercel |
| Backend Hosting | Vercel |
| Database Hosting | Neon |

## Demo Aplikasi

| Komponen | URL |
|---|---|
| Frontend | https://studyflow-frontend-zeta.vercel.app/ |
| Backend | https://studyflow-backend-eta.vercel.app/ |
| Repository | https://github.com/akbarivankaa/studyflow |

## Teknologi yang Digunakan

**Frontend**
- React 19
- Vite 8
- JavaScript
- CSS
- Fetch API

**Backend**
- NestJS 12
- Node.js 24
- TypeScript
- JWT Authentication
- bcrypt
- class-validator
- Helmet
- Google GenAI SDK

**Database dan ORM**
- PostgreSQL
- Prisma ORM 7.10.1
- Prisma Client
- PostgreSQL Driver Adapter

**Layanan Deployment**
- Vercel untuk frontend dan backend.
- Neon untuk database PostgreSQL production.

## Fitur Aplikasi

1. Registrasi akun dan login menggunakan autentikasi JWT.
2. Pengamanan endpoint menggunakan JWT Guard.
3. Menambahkan tugas perkuliahan.
4. Menampilkan daftar dan detail tugas.
5. Memperbarui informasi dan status pengerjaan tugas.
6. Menghapus tugas.
7. Memfilter tugas berdasarkan status dan prioritas.
8. Menampilkan ringkasan jumlah tugas.
9. Menyimpan data pengguna dan tugas secara permanen di PostgreSQL.
10. Membuat draf tugas menggunakan bantuan AI Gemini.

## Integrasi AI Gemini

StudyFlow memiliki fitur AI Task Generator yang membantu pengguna mengubah deskripsi tugas dalam bahasa alami menjadi data terstruktur.

Pengguna dapat memasukkan deskripsi tugas, kemudian backend mengirimkan permintaan ke Google Gemini. Hasilnya dinormalisasi menjadi beberapa field, yaitu:

- Judul tugas.
- Mata kuliah.
- Deadline.
- Prioritas.

Hasil AI hanya digunakan untuk mengisi formulir sebagai draf. Pengguna tetap harus memeriksa dan mengonfirmasi data sebelum menyimpannya ke database.

Endpoint AI:

`POST /ai/parse-task`

Endpoint ini dilindungi JWT dan menggunakan validasi input melalui DTO.

API key Gemini disimpan sebagai environment variable backend dan tidak diletakkan di frontend.

## Autentikasi dan Keamanan

Sistem autentikasi menggunakan JSON Web Token (JWT) untuk melindungi akses terhadap data tugas.

Implementasi keamanan mencakup:

- Password pengguna di-hash menggunakan bcrypt.
- JWT digunakan untuk autentikasi request.
- JWT Guard melindungi endpoint tugas dan AI.
- ValidationPipe digunakan untuk validasi data masuk.
- Helmet digunakan untuk pengaturan keamanan HTTP header.
- CORS membatasi origin frontend yang diizinkan mengakses backend.
- Secret dan API key disimpan menggunakan environment variable.

## REST API Endpoints

| HTTP Method | Endpoint | Keterangan |
|---|---|---|
| POST | `/auth/register` | Registrasi pengguna |
| POST | `/auth/login` | Login pengguna |
| GET | `/tasks` | Mengambil daftar tugas |
| GET | `/tasks/:id` | Mengambil detail tugas |
| POST | `/tasks` | Menambahkan tugas |
| PATCH | `/tasks/:id` | Memperbarui tugas |
| DELETE | `/tasks/:id` | Menghapus tugas |
| POST | `/ai/parse-task` | Membuat draf tugas dengan AI |

Endpoint tugas dan AI memerlukan token JWT. Endpoint autentikasi digunakan untuk registrasi dan login.

**Base URL Backend Production:**

`https://studyflow-backend-eta.vercel.app`

## Database dan Prisma ORM

StudyFlow menggunakan PostgreSQL sebagai sistem penyimpanan data dan Prisma ORM sebagai penghubung antara backend dengan database.

Database development menggunakan PostgreSQL lokal, sedangkan database production menggunakan Neon PostgreSQL.

Koneksi database dikelola melalui environment variable:

- `DATABASE_URL` digunakan sebagai koneksi aplikasi. Pada production menggunakan koneksi pooled Neon.
- `DIRECT_URL` digunakan untuk operasi migrasi Prisma dengan koneksi direct Neon.

Migrasi database yang sudah dibuat selama pengembangan diterapkan ke production menggunakan:

`npx prisma migrate deploy`

Dengan demikian, struktur database production mengikuti file migrasi yang tersimpan di repository.

## Konfigurasi Environment Variable

Aplikasi menggunakan environment variable untuk memisahkan konfigurasi development dan production.

**Frontend (`StudyFlow-Frontend/.env`)**

```env
VITE_API_URL="http://localhost:3000"
```

**Backend (`studyflow-backend/.env`)**

```env
DATABASE_URL="URL_DATABASE_LOKAL"
DIRECT_URL="URL_DATABASE_LOKAL"

PORT="3000"
CORS_ORIGIN="http://localhost:5173"

JWT_SECRET="SECRET_JWT_LOKAL"

GEMINI_API_KEY="API_KEY_GEMINI"
GEMINI_MODEL="gemini-3.5-flash-lite"
```

Untuk production, nilai environment variable dikonfigurasi melalui pengaturan project Vercel. URL database Neon dan kredensial production tidak disimpan di repository.

## Deployment Production

StudyFlow di-deploy menggunakan layanan berikut:

**Frontend**
- Platform: Vercel
- Root Directory: `StudyFlow-Frontend`
- Framework: Vite
- Build Output: `dist`

**Backend**
- Platform: Vercel
- Root Directory: `studyflow-backend`
- Framework: NestJS
- Node.js: 24.x

**Database**
- Platform: Neon
- Database Engine: PostgreSQL
- Region: AWS Asia Pacific 1 (Singapore)

Konfigurasi CORS backend mengizinkan domain frontend production agar komunikasi lintas origin dapat dilakukan.

## Pengujian Production

Pengujian dilakukan untuk memastikan aplikasi dapat digunakan setelah deployment.

Pengujian meliputi:

1. Registrasi akun pengguna.
2. Login menggunakan akun production.
3. Pengambilan data tugas.
4. Penambahan tugas secara manual.
5. Pengujian fitur AI Gemini.
6. Penyimpanan tugas hasil AI setelah dikonfirmasi pengguna.
7. Memastikan data tetap tersedia setelah halaman di-refresh.
8. Memastikan data tetap tersedia setelah logout dan login kembali.
9. Memperbarui tugas.
10. Menghapus tugas.
11. Memeriksa komunikasi frontend dan backend melalui tab Network browser.

Hasil pengujian menunjukkan bahwa fitur utama aplikasi dapat digunakan pada domain production.

## Dokumentasi Screenshot Pekan 14

Bukti pengujian deployment disimpan pada folder `docs/screenshots/pekan14/`.

| File | Keterangan |
|---|---|
| `01-network-cors-production.png` | Komunikasi frontend dan backend melalui Network |
| `02-crud-tugas-production.png` | Pengujian CRUD tugas |
| `03-ai-production.png` | Hasil AI dalam bentuk draf |
| `04-ai-task-saved.png` | Penyimpanan tugas hasil AI |
| `05-update-delete-production.png` | Pengujian update dan delete |

## Cara Menjalankan Aplikasi Secara Lokal

**1. Persiapan**

Pastikan Node.js, npm, dan PostgreSQL sudah terpasang.

Buat database lokal dengan nama `studyflow_db`.

**2. Menjalankan Backend**

```powershell
cd studyflow-backend
npm install
```

Salin `.env.example` menjadi `.env`, kemudian sesuaikan konfigurasi database, JWT, dan Gemini.

Generate Prisma Client:

```powershell
npx prisma generate
```

Terapkan migrasi:

```powershell
npx prisma migrate deploy
```

Jalankan backend:

```powershell
npm run start:dev
```

Backend lokal berjalan pada `http://localhost:3000`.

**3. Menjalankan Frontend**

Buka terminal baru:

```powershell
cd StudyFlow-Frontend
npm install
```

Salin `.env.example` menjadi `.env`, kemudian sesuaikan `VITE_API_URL`.

Jalankan frontend:

```powershell
npm run dev
```

Frontend lokal berjalan pada `http://localhost:5173`.

## Build Aplikasi

Build backend:

```powershell
cd studyflow-backend
npm run build
```

Build frontend:

```powershell
cd StudyFlow-Frontend
npm run build
```

## Struktur Repository

```text
StudyFlow/
│
├── StudyFlow-Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── index.css
│   ├── .env.example
│   └── package.json
│
├── studyflow-backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── auth/
│   │   ├── tasks/
│   │   ├── ai/
│   │   ├── prisma/
│   │   └── main.ts
│   ├── .env.example
│   ├── prisma7.config.ts
│   └── package.json
│
├── docs/
│   ├── pekan13/
│   └── screenshots/
│       ├── pekan13/
│       └── pekan14/
│
├── .gitignore
└── README.md
```

## Repository GitHub

Source code dan dokumentasi proyek StudyFlow tersedia melalui:

https://github.com/akbarivankaa/studyflow