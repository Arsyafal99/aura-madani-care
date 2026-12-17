# Aura Madani Care

Starter website homecare berbasis Next.js App Router + React + Tailwind CSS v4.

## Persyaratan

- Node.js versi 20.9 atau lebih baru (disarankan Node.js LTS)
- npm
- VS Code (opsional)

## Instalasi

1. Ekstrak ZIP.
2. Buka folder `aura-madani-care` di VS Code.
3. Buka terminal di folder project.
4. Jalankan:

```bash
npm install
```

5. Buat file `.env.local` dengan menyalin `.env.example`, lalu isi nomor WhatsApp admin.
6. Jalankan website:

```bash
npm run dev
```

7. Buka `http://localhost:3000`.

## Build untuk cek kesiapan deployment

```bash
npm run build
npm run start
```

## Edit data

- Data layanan dan harga: `src/data/layanan.js`
- Data paket: `src/data/paket.js`
- Data wilayah: `src/data/wilayah.js`
- Warna dan identitas: `src/data/brand.js`
- Nomor WhatsApp: `.env.local`

## Catatan penting

- Konten layanan, harga, wilayah, dan klaim brand di starter ini adalah placeholder. Verifikasi dan ganti sebelum website dipublikasikan.
- Tombol booking membuka WhatsApp dengan pesan terisi; pesan belum terkirim otomatis dan booking belum terkonfirmasi sampai admin membalas.
- Validasi tanggal menerapkan minimal H-1 berdasarkan tanggal lokal browser. Admin tetap perlu mengonfirmasi ketersediaan jadwal.
- Foto awal memakai URL Unsplash sebagai visual demo. Untuk produksi, pilih dan simpan foto yang lisensinya sudah diperiksa di `public/images/`, lalu ganti URL pada data.
