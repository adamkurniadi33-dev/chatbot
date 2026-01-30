# Panduan Menjalankan Aplikasi

Untuk menjalankan aplikasi ini secara penuh (Full Stack), Anda perlu membuka **3 Terminal** berbeda.

## 1. Terminal 1: Database
Pastikan database PostgreSQL sudah berjalan.
Jika menggunakan Docker:
```bash
docker-compose up -d
```
Jika manual, pastikan service PostgreSQL aktif di komputer Anda.

**Migrasi Data (Hanya dilakulan sekali atau jika schema berubah):**
```bash
cd apps/api
# Push schema ke database
npm run db:push
# Isi data awal (seeding)
npm run db:seed
```

## 2. Terminal 2: Backend (API)
Jalankan server API.
```bash
cd apps/api
npm run dev
```
*Pastikan muncul pesan: `Server is running on http://localhost:3000`*

## 3. Terminal 3: Frontend (Web)
Jalankan aplikasi web React.
```bash
cd apps/web
npm run dev
```
*Akses di browser: `http://localhost:5173`*

## Cara Test Koneksi
1. Buka `http://localhost:5173` di browser.
2. Klik menu **"Kuliner"**.
3. Jika daftar makanan muncul (seperti *Selat Solo Mbak Lies*), berarti **Frontend berhasil mengambil data dari Backend**.
4. Jika loading terus-menerus atau error, cek terminal Backend apakah ada error.
