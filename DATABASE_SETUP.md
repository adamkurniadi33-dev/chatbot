# Panduan Setup Database PostgreSQL

## Masalah Saat Ini
Error `ECONNREFUSED` berarti database PostgreSQL belum berjalan di komputer Anda.

## Solusi: Pilih Salah Satu

### Opsi 1: Menggunakan Docker (Paling Mudah)
Jika Anda punya Docker Desktop:
```bash
docker-compose up -d
```

### Opsi 2: Install PostgreSQL Lokal (Windows)
1. Download PostgreSQL dari: https://www.postgresql.org/download/windows/
2. Install dengan password: `postgres`
3. Buka pgAdmin atau psql
4. Buat database baru bernama `denmas`:
   ```sql
   CREATE DATABASE denmas;
   ```

### Opsi 3: Gunakan PostgreSQL Online (Gratis)
Gunakan layanan seperti:
- **Neon.tech** (https://neon.tech) - Gratis, mudah
- **Supabase** (https://supabase.com) - Gratis, full-featured

Setelah dapat connection string, update file `apps/api/.env`:
```
DATABASE_URL=postgresql://user:password@host:5432/database
```

## Setelah Database Siap
Jalankan migrasi:
```bash
npm run db:push
npm run db:seed
```

Lalu restart aplikasi:
```bash
npm run dev
```
