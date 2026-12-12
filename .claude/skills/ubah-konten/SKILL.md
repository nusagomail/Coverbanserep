---
name: ubah-konten
description: Gunakan saat mengubah teks, judul, FAQ, spesifikasi, harga, ukuran, atau foto di situs coverbanserep.com (beranda, halaman produk, tentang, kontak, privasi, koleksi). Memastikan ID dan EN berubah bersamaan, kata kunci dan aturan harga tetap terpenuhi, dan tidak ada klaim baru di luar docs/fakta-bisnis.md.
---

# Mengubah konten situs

## 1. Sebelum menulis

1. Baca `docs/fakta-bisnis.md`. Klaim yang tidak tercantum di sana jangan ditulis. Kalau permintaan pemilik membawa
   fakta baru, tambahkan dulu fakta itu ke bagian "Sudah pasti".
2. Cari lokasi teksnya (lihat "Peta kode" di `CLAUDE.md`). Teks halaman ada di objek `copy` di
   `src/views/<Nama>View.astro`. Teks produk ada di frontmatter `src/content/produk/{id,en}/*.md`.
3. Buka kata kunci halaman itu di `src/data/kata-kunci.ts`.

## 2. Saat menulis

- Ubah **hanya** yang diminta. Jangan memoles kalimat di sekitarnya: teks beranda dan produk ditulis pemilik.
- Ubah versi **ID dan EN** dalam langkah yang sama, dengan isi setara (bukan terjemahan kata per kata).
- Kalau `title`, `h1`/`judul`, `description`/`deskripsiMeta`, atau paragraf pembuka (`lead`/`pembuka[0]`) berubah,
  kata kunci utama harus tetap ada di keempatnya. Kalau tidak bisa, ubah kata kuncinya di `kata-kunci.ts`
  untuk kedua bahasa, dengan persetujuan pemilik.
- Meta description: 50–160 karakter. `ringkasan` produk: maksimal 320 karakter. FAQ produk: 3–12 butir.
- Gaya: "Anda", kalimat langsung, tanpa emoji, tanpa tanda seru beruntun, tanpa klaim "terbaik/nomor 1".
- Pertahankan istilah pasar dan teknis yang tercantum di `docs/fakta-bisnis.md` (bagian "Gaya bahasa").
  Jangan menggantinya dengan padanan Indonesia.
- YAML: beri tanda kutip pada nilai yang mengandung titik dua.

## 3. Kasus khusus

**Harga atau ukuran.** Ubah `varian[].harga` (rupiah, angka bulat) di kedua file produk. Lalu cari teks harga yang
ditulis manual: `grep -rn "429\|479\|549\|599" src tests` (FAQ beranda di `HomeView.astro`, FAQ produk, dan tes di
`tests/dist/pages.test.ts` serta `tests/e2e/product.spec.ts`). Perbarui `docs/fakta-bisnis.md`.
Harga tidak boleh muncul di title, meta description, halaman koleksi, blog, atau `llms.txt`.

**Foto produk.** Simpan JPG/WebP (lebar ≥ 1600 px) di `src/assets/produk/spare-tire-cover/` dengan nama deskriptif
berbahasa Indonesia, lalu tambahkan ke `gambar` di **kedua** file produk dengan `alt` dalam bahasa file itu.
Foto pertama adalah foto utama (LCP). Foto hero beranda ada di `src/assets/home/`, gambar Open Graph di
`src/assets/brand/og.jpg`. Jangan memakai SVG sebagai foto produk.

**Data usaha** (WhatsApp, alamat, jam). Ubah hanya di `src/data/bisnis.ts`.

**Halaman baru.** Tambahkan kunci di `src/i18n/routes.ts`, view baru di `src/views/`, dua pembungkus di
`src/pages/` (ID dan EN), dan kata kunci di `kataKunciHalaman`. Tes `builds all 13 core pages` perlu diperbarui.

## 4. Selesai

Jalankan skill `cek-situs`. Tulis ringkasan perubahan dalam bahasa yang dimengerti pemilik.
