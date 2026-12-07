# Daftar konfirmasi untuk pemilik

Situs ini disiapkan dengan data contoh agar bisa langsung dicoba. Mohon cek poin berikut sebelum rilis; bila ada yang
tidak sesuai, beri tahu agar teksnya disesuaikan. Penanda `# TODO-KONFIRMASI` juga ada di bagian atas frontmatter
file produk di `src/content/produk/` (tidak tampil di situs).

## Data usaha (`src/data/bisnis.ts`)

Nilai berikut **masih disalin dari Multitangki** sebagai pengisi sementara dan wajib diganti:

- [ ] Nomor WhatsApp untuk order (`waNumber`, `teleponTampil`). Semua tombol "Order via WhatsApp" memakai nomor ini.
- [ ] Alamat lengkap (jalan, kecamatan, kota, provinsi, kode pos) dan koordinat bila ada.
- [ ] Jam operasional (saat ini Senin–Sabtu 08.00–17.00).
- [ ] Kota produksi: teks "dijahit di Bogor" muncul di beranda, halaman Tentang, dan data terstruktur. Benar?
- [ ] Domain final (contoh di dokumentasi: `multicover.id`).

## Harga dan varian (semua produk)

Semua harga adalah **contoh yang dianggap wajar**, belum harga resmi:

- [ ] Cover mobil: standar Rp 185.000 / 215.000 / 245.000; premium waterproof Rp 295.000 / 335.000 / 375.000 / 425.000.
- [ ] Cover motor: Rp 85.000 – Rp 175.000 (6 varian, dari matic kecil sampai motor besar/touring).
- [ ] Cover ban serep: Rp 95.000 (ring 14–15) / 110.000 (ring 16) / 125.000 (ring 17–18).
- [ ] Cover ban serep custom print: Rp 165.000 / 185.000 / 205.000; paket komunitas Rp 145.000/pcs.
- [ ] Nama bahan (polyester, premium waterproof berlapis, dll.) dan pilihan warna tiap produk.
- [ ] Apakah ukuran custom (di luar varian) dilayani? Saat ini teks menyarankan bertanya via WhatsApp.

## Custom print

- [ ] Metode cetak (saat ini disebut "cetak full color", tanpa menyebut teknik tertentu).
- [ ] Minimum order paket komunitas (saat ini min. 10 pcs, desain sama).
- [ ] Mockup desain gratis dan dikirim sebelum cetak: benar?
- [ ] Bantuan merapikan logo/teks sederhana: benar, dan gratis?
- [ ] Estimasi waktu produksi custom print (belum disebut angka pasti).

## Lain-lain

- [ ] "Kirim ke seluruh Indonesia" dan "Bantu cek ukuran gratis": benar?
- [ ] Foto produk asli: ilustrasi SVG saat ini hanya sementara (lihat README, bagian "Menambah foto produk").
- [ ] Cloudflare Web Analytics: aktifkan atau tidak? Bila ya, pasang token sebagai variabel build `CF_ANALYTICS_TOKEN`.
      Kebijakan Privasi sudah menyebut analitik tanpa cookie; bila tidak dipakai, kalimat itu perlu dihapus.
