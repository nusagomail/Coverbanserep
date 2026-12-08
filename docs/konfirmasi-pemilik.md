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

Dua ukuran cover dengan harga tetap, sesuai arahan pemilik:

- [x] Bisnis hanya menjual cover ban serep, dengan merek coverbanserep.id.
- [x] Satu produk saja (Cover Ban Serep Premium); custom print kini pilihan gratis di produk yang sama.
- [x] Hanya dua ukuran: Kecil Rp 799.000 dan Besar Rp 999.000.
- [x] Ukuran Besar untuk ban berdiameter 80 cm (800 mm) ke atas atau ring R17–R20; selain itu Ukuran Kecil.
- [x] Warna hitam polos, gratis desain cetak.
- [x] Gratis ongkir se-Jawa & Bali; di luar Jawa & Bali ongkir dikonfirmasi lewat WhatsApp.
- [ ] Daftar mobil di form order (`src/data/ukuran-ban.ts`, ukuran ban standar pabrik): ada mobil yang perlu ditambah atau dihapus?
  Ukuran yang sumbernya kurang tegas dan sebaiknya dicek dengan pelanggan: Daihatsu Taft lama (235/70 R15), Mitsubishi Pajero generasi 2 (265/70 R15, data pasar Australia), Honda CR-V 1996–2001 (205/70 R15) dan Rush/Terios 2006–2017 (235/60 R16; sebagian tipe memakai 215/65 R16).
- [ ] Klaim bahan: "kulit sintetis tebal, jahitan ganda, piping, lapisan dalam pelindung velg". Benar?
- [x] Pilihan warna: hanya hitam (dikonfirmasi pemilik).
- [ ] Tali elastis dan pengunci di belakang cover: benar ada?
- [x] Tidak ada potongan kamera mundur / lampu rem ketiga (dikonfirmasi pemilik).

## Custom print

- [ ] Metode cetak (saat ini disebut "cetak full color", tanpa menyebut teknik tertentu).
- [ ] Mockup sebelum cetak, dan "revisi kecil pada tahap ini tidak dikenakan biaya": benar?
- [ ] Bantuan merapikan logo, monogram, dan tata letak teks: benar, dan gratis?
- [ ] Bisa dipesan mulai 1 pcs: benar?

## Lain-lain

- [ ] "Kirim ke seluruh Indonesia" (di luar Jawa & Bali dengan ongkir) dan "Bantu cek ukuran gratis": benar?
- [ ] Foto produk asli: ilustrasi SVG saat ini hanya sementara (lihat README, bagian "Menambah foto produk").
- [ ] Cloudflare Web Analytics: aktifkan atau tidak? Bila ya, pasang token sebagai variabel build `CF_ANALYTICS_TOKEN`.
      Kebijakan Privasi sudah menyebut analitik tanpa cookie; bila tidak dipakai, kalimat itu perlu dihapus.
