# StudyFlow - Student Task Management

StudyFlow merupakan aplikasi manajemen tugas perkuliahan yang dikembangkan untuk membantu mahasiswa mengatur dan memantau tugas akademik. Melalui aplikasi ini, pengguna dapat menambahkan tugas, melihat daftar tugas, mengatur prioritas, memperbarui status pengerjaan, dan menghapus tugas.

Proyek ini dikembangkan secara bertahap sebagai aplikasi fullstack dalam rangka memenuhi tugas perkuliahan. Pada BAB 9, backend dibangun menggunakan NestJS dengan penyimpanan data sementara menggunakan array. Selanjutnya, pada BAB 10, backend dikembangkan dengan mengintegrasikan PostgreSQL dan Prisma ORM agar data tugas dapat disimpan secara permanen.

## Identitas Proyek

| Informasi | Keterangan |
|---|---|
| Nama Proyek | StudyFlow |
| Nama Mahasiswa | Muhammad Akbar Ivanka |
| NIM | 103122400069 |
| Materi | BAB 9 - NestJS Dasar + Struktur MVC |
| Materi Lanjutan | BAB 10 - Implementasi REST API + PostgreSQL + ORM (Prisma) |

## Teknologi yang Digunakan

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Backend**
- NestJS
- TypeScript
- Node.js
- class-validator
- REST API

**Database dan ORM**
- PostgreSQL
- Prisma ORM 7.10.1
- Prisma Client

## Fitur Aplikasi

1. Menambahkan tugas perkuliahan.
2. Menampilkan seluruh daftar tugas.
3. Mengambil detail tugas berdasarkan ID.
4. Memperbarui data dan status pengerjaan tugas.
5. Menghapus tugas.
6. Memfilter tugas berdasarkan status pengerjaan.
7. Menampilkan deadline dan tingkat prioritas.
8. Menampilkan ringkasan jumlah tugas berdasarkan status.
9. Menyimpan data tugas secara permanen menggunakan PostgreSQL.

## Struktur Backend

Backend StudyFlow menggunakan NestJS dengan resource utama `Tasks`. Kode backend dibagi menjadi beberapa komponen agar setiap bagian memiliki tanggung jawab masing-masing.

- **Controller:** Menerima request HTTP dan meneruskannya ke Service.
- **Service:** Mengelola logika aplikasi dan operasi CRUD.
- **Entity:** Merepresentasikan struktur data tugas.
- **DTO (Data Transfer Object):** Mengatur data yang diterima serta validasi input.
- **Module:** Mengelompokkan komponen dan mengatur dependency injection.
- **PrismaService:** Menghubungkan NestJS dengan Prisma Client dan PostgreSQL.
- **PrismaModule:** Menyediakan PrismaService agar dapat digunakan oleh modul lain.

## Struktur Data Task

Entitas utama yang dikelola backend adalah `Task`, dengan tujuh field berikut:

| Field | Tipe Data Prisma | Deskripsi |
|---|---|---|
| `id` | Int | Identitas unik tugas |
| `title` | String | Judul tugas |
| `course` | String | Nama mata kuliah |
| `deadline` | String | Tenggat pengerjaan |
| `priority` | String | Tingkat prioritas |
| `status` | String | Status pengerjaan |
| `createdAt` | DateTime | Waktu pembuatan tugas |

Prioritas tugas terdiri dari `Rendah`, `Sedang`, dan `Tinggi`.

Status pengerjaan terdiri dari `Belum dikerjakan`, `Sedang dikerjakan`, dan `Selesai`.

Status awal tugas secara otomatis diatur menjadi `Belum dikerjakan` apabila pengguna tidak menentukan status saat membuat tugas.

## Implementasi PostgreSQL dan Prisma ORM

Pada BAB 10, penyimpanan data yang sebelumnya menggunakan array di dalam memori diganti dengan PostgreSQL melalui Prisma ORM.

Implementasi dilakukan melalui beberapa tahapan:

1. Menyiapkan PostgreSQL lokal dan membuat database `studyflow_db`.
2. Membuat model `Task` pada file `prisma/schema.prisma`.
3. Mengatur koneksi database melalui file `.env` dan `prisma7.config.ts`.
4. Membuat migrasi awal menggunakan Prisma Migrate.
5. Menghasilkan Prisma Client berdasarkan model yang telah dibuat.
6. Membuat `PrismaService` dan `PrismaModule` sebagai penghubung NestJS dengan database.
7. Mengintegrasikan PrismaService ke dalam TasksModule dan TasksService.
8. Mengganti penyimpanan array dengan operasi database menggunakan Prisma Client.

Dengan implementasi ini, data tugas tidak lagi hanya disimpan sementara di memori aplikasi, tetapi tersimpan secara permanen di PostgreSQL.

## Implementasi CRUD

Seluruh operasi CRUD dikelola melalui `TasksService` dengan menggunakan Prisma Client.

| Operasi | Prisma Client | Fungsi |
|---|---|---|
| Create | `create()` | Menambahkan tugas baru |
| Read All | `findMany()` | Mengambil seluruh data tugas |
| Read One | `findUnique()` | Mengambil tugas berdasarkan ID |
| Update | `update()` | Memperbarui data tugas |
| Delete | `delete()` | Menghapus tugas berdasarkan ID |
| Validasi Duplikat | `findFirst()` | Memeriksa kesamaan judul dan mata kuliah |

Pemeriksaan duplikasi dilakukan dengan mempertimbangkan judul dan mata kuliah tanpa membedakan huruf besar maupun kecil.

## REST API Endpoints

Backend menyediakan lima endpoint utama untuk mengelola data tugas.

| HTTP Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/tasks` | Mengambil seluruh data tugas |
| GET | `/tasks/:id` | Mengambil tugas berdasarkan ID |
| POST | `/tasks` | Menambahkan tugas baru |
| PATCH | `/tasks/:id` | Memperbarui data tugas |
| DELETE | `/tasks/:id` | Menghapus tugas |

**Base URL:** `http://localhost:3000`

## Validasi Data dan Exception Handling

Validasi input menggunakan library `class-validator` yang diterapkan melalui `CreateTaskDto` dan `UpdateTaskDto`.

Beberapa aturan validasi yang digunakan:

- `@IsString()` untuk memastikan input berupa teks.
- `@IsNotEmpty()` untuk mencegah input kosong.
- `@MinLength()` untuk menentukan panjang minimum teks.
- `@IsDateString()` untuk memvalidasi format tanggal.
- `@IsIn()` untuk membatasi pilihan prioritas dan status.
- `@IsOptional()` untuk menentukan field yang boleh tidak diisi.

Seluruh validasi dijalankan secara global menggunakan `ValidationPipe` pada `main.ts`.

Untuk menangani kesalahan, backend menggunakan exception bawaan NestJS:

- `NotFoundException` ketika tugas yang dicari berdasarkan ID tidak ditemukan.
- `ConflictException` ketika terdapat tugas dengan judul dan mata kuliah yang sama.

## Pengujian REST API dan Persistensi Data

Pengujian dilakukan untuk memastikan setiap endpoint dapat beroperasi menggunakan Prisma Client dan PostgreSQL.

Pengujian meliputi:

1. POST untuk menambahkan tugas baru.
2. GET untuk mengambil seluruh data tugas.
3. GET berdasarkan ID untuk mengambil detail tugas.
4. PATCH untuk memperbarui data dan status tugas.
5. DELETE untuk menghapus tugas.
6. Memastikan data tetap tersedia setelah backend dihentikan dan dijalankan kembali.
7. Memastikan data yang ditambahkan melalui frontend React tersimpan di PostgreSQL.
8. Memastikan data yang telah dihapus tidak lagi muncul pada hasil GET.

Hasil pengujian menunjukkan bahwa seluruh operasi CRUD berhasil dijalankan. Data juga tetap tersedia setelah server backend direstart, sehingga penyimpanan permanen melalui PostgreSQL telah berjalan.

## Integrasi Frontend dan Backend

Frontend React terhubung dengan backend NestJS menggunakan fungsi `fetch()` untuk mengirim dan menerima data melalui REST API.

Integrasi digunakan untuk beberapa proses pengelolaan tugas:

- Mengambil dan menampilkan data tugas dari PostgreSQL.
- Menambahkan tugas melalui HTTP POST.
- Memperbarui data dan status tugas melalui HTTP PATCH.
- Menghapus tugas melalui HTTP DELETE.

Frontend dan backend berjalan pada server yang berbeda. Konfigurasi CORS pada NestJS digunakan agar keduanya dapat saling berkomunikasi selama proses pengembangan.

## Cara Menjalankan Aplikasi

Pastikan Node.js, npm, dan PostgreSQL sudah terpasang serta server PostgreSQL sedang berjalan.

### 1. Menyiapkan Database

Buat database PostgreSQL dengan nama:

```sql
CREATE DATABASE studyflow_db;
```

### 2. Menjalankan Backend

Buka terminal dan masuk ke folder backend:

```bash
cd studyflow-backend
```

Instal dependensi:

```bash
npm install
```

Buat file `.env` pada folder backend dan atur alamat koneksi database:

```env
DATABASE_URL="postgresql://postgres:PASSWORD_KAMU@localhost:5432/studyflow_db?schema=public"
```

Ganti `PASSWORD_KAMU` dengan password PostgreSQL lokal.

Generate Prisma Client:

```bash
npx prisma generate
```

Jalankan migrasi database yang sudah tersedia:

```bash
npx prisma migrate deploy
```

Jalankan backend:

```bash
npm run start:dev
```

Backend dapat diakses melalui:

`http://localhost:3000`

### 3. Menjalankan Frontend

Buka terminal baru dan masuk ke folder frontend:

```bash
cd StudyFlow-Frontend
```

Instal dependensi:

```bash
npm install
```

Jalankan aplikasi React:

```bash
npm run dev
```

Frontend dapat diakses melalui:

`http://localhost:5173`

## Build Aplikasi

Build backend dapat dilakukan menggunakan:

```bash
cd studyflow-backend
npm run build
```

Build frontend dapat dilakukan menggunakan:

```bash
cd StudyFlow-Frontend
npm run build
```

Kedua proses build telah berhasil dijalankan selama pengembangan BAB 10.

## Dokumentasi dan Screenshot

Dokumentasi proses pengerjaan dan pengujian aplikasi disimpan pada folder `docs/screenshots`.

Dokumentasi mencakup proses instalasi Prisma, konfigurasi database, pembuatan schema, migrasi, integrasi PrismaService, pengujian CRUD, persistensi data, serta tampilan akhir aplikasi.

Screenshot tampilan aplikasi juga mencakup versi desktop dan mobile.

### Tampilan Desktop

![StudyFlow Desktop](docs/screenshots/bab10/14-studyflow-desktop.png)

### Tampilan Mobile

![StudyFlow Mobile](docs/screenshots/bab10/15-studyflow-mobile.png)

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
│   ├── package.json
│   └── package-lock.json
│
├── studyflow-backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── generated/
│   │   │   └── prisma/
│   │   ├── prisma/
│   │   │   ├── prisma.module.ts
│   │   │   └── prisma.service.ts
│   │   ├── tasks/
│   │   │   ├── dto/
│   │   │   ├── entities/
│   │   │   ├── tasks.controller.ts
│   │   │   ├── tasks.service.ts
│   │   │   └── tasks.module.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── prisma7.config.ts
│   ├── package.json
│   └── package-lock.json
│
├── docs/
│   └── screenshots/
│       ├── bab9/
│       └── bab10/
│
├── .gitignore
└── README.md
```

## Repository GitHub

Source code frontend, backend, dan dokumentasi StudyFlow tersedia melalui repository berikut:

[GitHub - akbarivankaa/studyflow](https://github.com/akbarivankaa/studyflow)

Repository ini digunakan sebagai tempat penyimpanan dan pengembangan proyek StudyFlow secara berkelanjutan.