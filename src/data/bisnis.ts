/**
 * Satu sumber kebenaran untuk data bisnis (NAP). Semua halaman, JSON-LD, llms.txt dan footer membaca dari sini.
 * Nomor WhatsApp dan alamat sudah dikonfirmasi pemilik (sama dengan Multitangki); jam operasional masih perlu dikonfirmasi: lihat docs/konfirmasi-pemilik.md.
 */
export const bisnis = {
  nama: 'coverbanserep.id',
  waNumber: '6285186800193',
  teleponTampil: '+62 851-8680-0193',
  teleponHref: 'tel:+6285186800193',
  alamat: {
    jalan: 'Jl. Intan 1, Cidokom',
    kecamatan: 'Gunung Sindur',
    kabupaten: 'Kabupaten Bogor',
    provinsi: 'Jawa Barat',
    negara: 'ID',
  },
  alamatSatuBaris: 'Jl. Intan 1, Cidokom, Gunung Sindur, Kabupaten Bogor, Jawa Barat',
  /** Kota tempat cover dijahit dan dikirim. */
  produksi: 'Bogor',
  jam: {
    schema: 'Mo-Sa 08:00-17:00',
    id: 'Senin–Sabtu 08.00–17.00 WIB',
    en: 'Monday–Saturday 08:00–17:00 WIB',
  },
  areaServed: 'Indonesia',
  sameAs: [] as string[],
} as const;
