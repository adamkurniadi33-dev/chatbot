# Panduan Menambahkan Gambar (Thumbnail)

Saat ini aplikasi mencari gambar di folder `apps/web/public/static/images/`.
Agar gambar muncul di website, Anda harus memasukkan file gambar ke dalam folder yang sesuai.

## Struktur Folder
Saya sudah membuatkan folder kosong untuk Anda. Silakan isi sesuai kategorinya:

1.  **Kuliner**: `apps/web/public/static/images/kuliner/`
    - Contoh: `selat-solo.jpg`, `serabi.jpg`
2.  **Wisata**: `apps/web/public/static/images/wisata/`
    - Contoh: `keraton.jpg`, `mangkunegaran.jpg`
3.  **Budaya**: `apps/web/public/static/images/kesenian/`
    - Contoh: `batik.jpg`, `keris.jpg`
4.  **Event**: `apps/web/public/static/images/events/`
    - Contoh: `sbc.jpg`, `sekaten.jpg`

## Cara Kerja
Di file JSON (misal `data/kuliner.json`), path gambar tertulis seperti ini:
```json
"gambar": "/static/images/kuliner/selat-solo.jpg"
```
Ini artinya aplikasi akan mencari file bernama `selat-solo.jpg` di dalam folder `.../images/kuliner/`.

## Langkah-langkah
1.  Siapkan gambar (format `.jpg` atau `.png`).
2.  Beri nama file sesuai dengan `id` atau nama di JSON (hindari spasi, gunakan tanda hubung `-`).
3.  Copy file gambar tersebut ke folder kategori yang sesuai di atas.
4.  Refresh website.

**Tips:** Jika gambar belum ada, website akan menampilkan gambar pengganti (placeholder) abu-abu.
