# Panduan Instalasi dan Deployment Vanguard Class Website

## Persyaratan Sistem

- Node.js versi 18 atau lebih baru. Disarankan Node.js v20 LTS.
- npm (Node Package Manager).
- MongoDB (Lokal atau MongoDB Atlas).

## Cara Menjalankan Project (Local Development)

1. Buka terminal atau command prompt.
2. Buka folder project:
   ```bash
   cd vanguard-class
   ```
3. Install semua dependensi menggunakan npm:
   ```bash
   npm install
   ```
4. Buat file `.env.local` di folder *root* (sejajar dengan package.json) dengan isi sebagai berikut:
   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/vanguard
   JWT_SECRET=rahasia-kelas-vanguard-12345
   ```
   *Catatan: Ubah `MONGODB_URI` jika Anda menggunakan MongoDB Atlas.*

5. Jalankan *development server*:
   ```bash
   npm run dev
   ```
6. Buka browser dan akses `http://localhost:3000`.

## Cara Akses Admin

1. Buka halaman login di `http://localhost:3000/login`.
2. Masukkan nama: `Admin` (huruf kapital atau kecil tidak masalah, otomatis akan dikenali sebagai admin jika pertama kali dibuat).
3. Anda akan diarahkan ke halaman Home, kemudian tambahkan `/admin` pada URL (`http://localhost:3000/admin`) untuk mengakses Dashboard Admin.

## Cara Build & Hosting (VPS / Vercel)

### Deploy ke Vercel (Paling Direkomendasikan)
1. Push kode ini ke repositori GitHub Anda.
2. Login ke [Vercel](https://vercel.com/) dan buat project baru dari repositori GitHub tersebut.
3. Di bagian **Environment Variables**, tambahkan:
   - `MONGODB_URI` (Gunakan URL MongoDB Atlas Anda).
   - `JWT_SECRET` (Gunakan teks rahasia yang aman).
4. Klik **Deploy**. Vercel akan otomatis melakukan proses build dan hosting website Anda secara gratis dengan performa tinggi.

### Deploy ke VPS Ubuntu (Manual)
1. Clone repositori ke VPS Anda.
2. Install Node.js dan PM2 (Process Manager):
   ```bash
   npm install -g pm2
   ```
3. Install dependensi dan build aplikasi:
   ```bash
   npm install
   npm run build
   ```
4. Jalankan menggunakan PM2 agar berjalan di background:
   ```bash
   pm2 start npm --name "vanguard-web" -- start
   ```
5. Untuk menghubungkan ke domain (contoh: www.vanguardclass.com), disarankan menggunakan Nginx sebagai *Reverse Proxy* yang diarahkan ke port `3000`.
