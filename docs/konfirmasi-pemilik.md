# Daftar konfirmasi untuk pemilik

Situs ini disiapkan dengan data contoh agar bisa langsung dicoba. Mohon cek poin berikut sebelum rilis; bila ada yang
tidak sesuai, beri tahu agar teksnya disesuaikan. Penanda `# TODO-KONFIRMASI` juga ada di bagian atas frontmatter
file produk di `src/content/produk/` (tidak tampil di situs).

## Data usaha (`src/data/bisnis.ts`)

Nomor WhatsApp dan alamat sama dengan Multitangki (sudah dikonfirmasi). Yang masih perlu dicek:

- [x] Nomor WhatsApp untuk order (`waNumber`, `teleponTampil`): sama dengan Multitangki, +62 851-8680-0193. Semua tombol "Order via WhatsApp" memakai nomor ini.
- [x] Alamat: sama dengan Multitangki, Jl. Intan 1, Cidokom, Gunung Sindur, Kabupaten Bogor, Jawa Barat. (Kode pos dan koordinat bisa ditambahkan bila ada.)
- [ ] Jam operasional (saat ini Senin–Sabtu 08.00–17.00).
- [ ] Kota produksi: teks "dibuat di Bogor" muncul di beranda, halaman Tentang, dan data terstruktur. Benar?
- [ ] Domain final (contoh di dokumentasi: `coverbanserep.id`).

## Harga dan produk

Situs hanya menampilkan harga mulai, sesuai arahan pemilik:

- [x] Bisnis hanya menjual cover ban serep, dengan merek coverbanserep.id.
- [x] Cover Ban Serep Premium mulai Rp 799.000; Custom Print Cover Ban Serep mulai Rp 999.000.
- [ ] Ukuran cover menurut diameter ban: S hingga 700 mm, M 701–760 mm, L 761–820 mm, XL 821–900 mm. Batasnya sesuai pola jahit?
- [ ] Daftar mobil di form order (`src/data/ukuran-ban.ts`, ukuran ban standar pabrik): ada mobil yang perlu ditambah atau dihapus?
- [ ] Klaim bahan: "kulit sintetis tebal, jahitan ganda, piping, lapisan dalam pelindung velg". Benar?
- [x] Pilihan warna: hanya hitam (dikonfirmasi pemilik).
- [ ] Tali elastis dan pengunci di belakang cover: benar ada?
- [ ] Potongan kamera mundur / lampu rem ketiga: benar bisa dibuat, dan apakah ada biaya tambahan?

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
