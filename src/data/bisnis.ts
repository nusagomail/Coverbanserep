/**
 * Satu sumber kebenaran untuk data bisnis (NAP). Semua halaman, JSON-LD, llms.txt dan footer membaca dari sini.
 * Nomor WhatsApp dan alamat sudah dikonfirmasi pemilik; jam operasional belum (lihat docs/fakta-bisnis.md).
 */
export const bisnis = {
  nama: 'coverbanserep.com',
  waNumber: '6285186800193',
  teleponTampil: '+62 851-8680-0193',
  teleponHref: 'tel:+6285186800193',
  alamat: {
    jalan: 'Jl. Ry. Bani Arsyad No.10, Margasari',
    kecamatan: 'Karawaci',
    kabupaten: 'Kota Tangerang',
    provinsi: 'Banten',
    kodePos: '15114',
    negara: 'ID',
  },
  alamatSatuBaris: 'Jl. Ry. Bani Arsyad No.10, Margasari, Kec. Karawaci, Kota Tangerang, Banten 15114',
  /** Kota tempat cover dijahit dan dikirim. */
  produksi: 'Tangerang',
  jam: {
    schema: 'Mo-Sa 08:00-17:00',
    id: 'Senin–Sabtu 08.00–17.00 WIB',
    en: 'Monday–Saturday 08:00–17:00 WIB',
  },
  areaServed: 'Indonesia',
  sameAs: [] as string[],
} as const;
