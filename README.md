# Portofolio Februwati Silalahi (React + CSS + PHP)

- **Frontend:** React (Vite) + CSS biasa
- **Backend:** PHP (`php/contact.php`) untuk form kontak
- Musik latar, smooth scroll, modal proyek dan sertifikat sudah termasuk.

## 1. Jalankan di komputer
```bash
npm install
npm run dev        # buka http://localhost:5173
```

## 2. Isi data kamu
Semua teks, link, proyek, dan sertifikat ada di **`src/data.js`**:
- `cvUrl`, `linkedin`, `github` -> isi link kamu
- `PROJECTS[].links` -> tambahkan banyak link pekerjaan: `{ label: 'Behance', url: 'https://...' }`
- `CERTS[].image` -> taruh gambar sertifikat di folder `public/`, lalu isi `'./nama.jpg'`
- Foto: ganti `public/photo.jpg`

## 3. Deploy frontend ke GitHub Pages (gratis)
1. Buat repository di GitHub, upload semua isi folder ini.
2. Di repo: **Settings -> Pages -> Source: GitHub Actions**.
3. Setiap push ke branch `main`, situs otomatis terbit di `https://USERNAME.github.io/NAMA-REPO/`.
   Agar linknya lebih rapi, beri nama repo `USERNAME.github.io`.

## 4. Pasang PHP (form kontak)
**GitHub Pages tidak bisa menjalankan PHP.** Ada dua pilihan:
- **Tanpa PHP (paling mudah):** biarkan `apiUrl` kosong di `src/data.js`. Tombol "Kirim pesan" akan membuka email pengunjung ke alamatmu.
- **Dengan PHP:** upload folder `php/` ke hosting PHP (InfinityFree, Hostinger, cPanel). Salin `config.sample.php` jadi `config.php`, isi `allowed_origin` dengan alamat GitHub Pages kamu, lalu isi `apiUrl` di `src/data.js` dengan alamat `contact.php` kamu dan push lagi.

## Struktur
```
src/        App.jsx, data.js, ContactForm.jsx, useMusic.js, styles.css
public/     photo.jpg (foto), file statis lain
php/        contact.php, config.sample.php
.github/    workflows/deploy.yml (deploy otomatis)
```
