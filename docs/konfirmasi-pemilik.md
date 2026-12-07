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

## Harga dan produk

Situs hanya menampilkan harga mulai, sesuai arahan pemilik:

- [x] Cover Mobil Premium mulai Rp 1.399.000; Cover Ban Serep Premium mulai Rp 799.000; Custom Print Cover Ban Serep mulai Rp 999.000.
- [ ] Pilihan ukuran cover mobil (Sedan / Hatchback, SUV / MPV, SUV besar / Double cabin, Mobil sport & klasik): sesuai?
- [ ] Pilihan ring cover ban serep (15–16, 17–18, 19–20): sesuai?
- [ ] Nama dan klaim bahan: cover mobil "bahan luar berlapis, bernapas, lapisan dalam lembut", cover ban serep "kulit sintetis tebal, jahitan ganda, piping". Benar?
- [ ] Pilihan warna: cover mobil (Hijau botol, Abu graphite, Hitam, Silver); cover ban serep (Hitam, Cokelat cognac, Abu graphite).
- [ ] "Pola mengikuti model mobil": apakah setiap cover benar-benar dibuat per model, atau per kelompok ukuran?

## Custom print

- [ ] Metode cetak (saat ini disebut "cetak full color", tanpa menyebut teknik tertentu).
- [ ] Mockup sebelum cetak, dan "revisi kecil pada tahap ini tidak dikenakan biaya": benar?
- [ ] Bantuan merapikan logo, monogram, dan tata letak teks: benar, dan gratis?
- [ ] Bisa dipesan mulai 1 pcs: benar?

## Lain-lain

- [ ] "Kirim ke seluruh Indonesia" dan "Bantu cek ukuran gratis": benar?
- [ ] Foto produk asli: ilustrasi SVG saat ini hanya sementara (lihat README, bagian "Menambah foto produk").
- [ ] Cloudflare Web Analytics: aktifkan atau tidak? Bila ya, pasang token sebagai variabel build `CF_ANALYTICS_TOKEN`.
      Kebijakan Privasi sudah menyebut analitik tanpa cookie; bila tidak dipakai, kalimat itu perlu dihapus.
