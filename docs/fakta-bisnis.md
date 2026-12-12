# Fakta bisnis coverbanserep.com

Satu-satunya daftar fakta yang boleh dipakai di teks situs. Yang tidak ada di sini jangan ditulis atau dikarang.
Bila pemilik menjawab pertanyaan terbuka, pindahkan jawabannya ke bagian "Sudah pasti" dan hapus pertanyaannya.

## Sudah pasti (dari pemilik)

**Usaha**
- Merek dan domain: coverbanserep.com (pemilik, 11 Desember 2026; sebelumnya ditulis coverbanserep.id). Hanya menjual
  cover ban serep.
- WhatsApp order: +62 851-8680-0193. Alamat: Jl. Ry. Bani Arsyad No.10, Margasari, Kec. Karawaci, Kota
  Tangerang, Banten 15114 (pemilik, 11 Desember 2026; sebelumnya Gunung Sindur, Bogor).
  Data ini ada di `src/data/bisnis.ts`.
- Tidak memakai Cloudflare Web Analytics. Variabel build `CF_ANALYTICS_TOKEN` tidak dipasang, dan Kebijakan
  Privasi menyatakan situs tanpa analitik.

**Produk**
- Satu produk saja: Cover Ban Serep Premium. Warna hanya hitam polos.
- Dua ukuran dengan harga coret (pemilik, 12 Desember 2026): **Kecil Rp 429.000** (harga normal Rp 549.000) dan
  **Besar Rp 479.000** (harga normal Rp 599.000). Harga normal tampil dicoret di depan harga yang berlaku; pesan
  WhatsApp dan JSON-LD memakai harga yang berlaku. Pemilik menyebut ukurannya L dan XL; di situs tetap Kecil dan Besar.
- Harga normal Rp 549.000 / Rp 599.000 adalah harga yang ditetapkan pemilik; harga diskon berlaku **sampai 31 Maret
  2027**, setelah itu kembali ke harga normal atau diperpanjang dengan tanggal baru (pemilik, 12 Desember 2026). Jangan
  menyebutnya "promo pembukaan" (pemilik tidak mau). Tanggal ada di `diskonSampai` frontmatter produk (JSON-LD
  `priceValidUntil`); tes hasil build gagal setelah tanggal itu lewat sampai harga diperbarui.
  Sebelumnya Rp 549.000 / Rp 659.000 (11 Desember 2026) dan Rp 799.000 / Rp 999.000.
- Ukuran Besar untuk ban berdiameter 80 cm (800 mm) ke atas atau ring R17–R20, selain itu Ukuran Kecil
  (aturan di `src/data/ukuran-ban.ts`).
- Jimny dan Katana dengan ban standar masuk Ukuran Kecil; yang sudah memakai ban besar 32 inci ke atas masuk
  Ukuran Besar (pemilik, 12 Desember 2026). Tidak ada daftar contoh mobil lain di luar yang sudah tertulis.
- Cetak logo/desain sendiri gratis.
- Tidak ada potongan kamera mundur atau lampu rem ketiga.
- Gratis ongkir ke seluruh Jawa dan Bali. Di luar Jawa dan Bali ongkir disubsidi Rp 25.000; sisanya dikonfirmasi
  lewat WhatsApp (pemilik, 11 Desember 2026). Angka subsidi termasuk aturan harga: hanya di beranda dan halaman produk;
  halaman lain cukup menyebut "subsidi ongkir".

**Pemesanan**
- Tanpa form pesanan (pemilik, 11 Desember 2026). Di halaman produk setiap ukuran punya tombol WhatsApp sendiri yang
  membuka pesan pesanan terisi (produk, ukuran, warna, harga). Jumlah, cetak desain, dan data pengiriman dilengkapi
  pembeli di chat. Situs tidak menyimpan data apa pun.

**Teks**
- Teks beranda dan halaman produk ditulis oleh pemilik. Jangan ditulis ulang kecuali diminta.

## Belum dikonfirmasi

Sebagian poin ini sudah muncul di teks situs. Biarkan apa adanya, tapi jangan diperkuat, diulang di tempat
baru, atau dijadikan dasar klaim tambahan.

- Jam operasional (sekarang tertulis Senin–Sabtu 08.00–17.00 WIB).
- Bahan: kulit sintetis tebal, jahitan ganda, piping, lapisan dalam pelindung velg. Tali elastis dan pengunci.
- Metode cetak (sekarang "cetak full color", tanpa teknik tertentu); mockup sebelum cetak dan revisi kecil gratis;
  bantuan merapikan logo.
- Contoh mobil per ukuran (Kecil: Jimny, Katana, Escudo, Grand Vitara, Rush/Terios lama;
  Besar: Wrangler, Defender, G-Class, FJ Cruiser, Prado).
- "Bantu cek ukuran gratis" dan "bisa dipesan mulai 1 unit".
- Belum ada data waktu produksi, garansi, retur, jumlah pelanggan, atau testimoni. Jangan menulis klaim tentang itu.

## Gaya bahasa

- Bahasa Indonesia sehari-hari yang sopan ("Anda"), langsung, tanpa hiperbola, mengikuti kaidah baku (EYD). Versi
  Inggris setara isinya.
- **Istilah pasar dipertahankan apa adanya**, jangan diganti padanan Indonesia: Jeep, SUV, cover, custom,
  custom print, premium, logo, monogram, mockup, finishing, piping, off-road, velg, ring, file, form, order,
  website, via, cookie, material. Tulis "SUV dan Jeep" (J besar), bukan "jip".
- Tanpa emoji, tanpa tanda seru beruntun, tanpa "terbaik/nomor 1" atau klaim lain yang tidak ada buktinya.
- Tombol pesanan: "Pesan Ukuran Kecil via WhatsApp" dan "Pesan Ukuran Besar via WhatsApp".
- Ukuran: "di bawah 80 cm, umumnya pada velg R15–R16" (bukan "atau umumnya"). Ring R17 ke atas selalu Ukuran Besar.
- Versi Inggris memakai ejaan Amerika (tire, color, center, meters) dan tanggal "December 8, 2026".
