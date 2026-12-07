import type { Locale } from '../i18n/ui';
import type { ProdukKey } from '../lib/content-pure';

/**
 * Kata kunci utama per halaman (satu per halaman, per bahasa).
 *
 * Aturan: kata kunci utama wajib muncul di <title>, <h1>, meta description,
 * dan paragraf pembuka halaman. Uji `tests/dist/keywords.test.ts` memeriksanya
 * pada hasil build, jadi build gagal diuji bila teks halaman diubah tanpa
 * menyertakan kata kuncinya. Kata kunci pendukung dipakai secara alami di isi.
 */
export interface KataKunci {
  utama: string;
  pendukung: string[];
}

type PerBahasa = Record<Locale, KataKunci>;

export const kataKunciHalaman: Record<'home' | 'products' | 'about' | 'contact' | 'blog', PerBahasa> = {
  home: {
    id: { utama: 'jual cover mobil dan motor', pendukung: ['cover ban serep', 'cover ban serep custom print', 'sarung mobil'] },
    en: { utama: 'car and motorcycle covers', pendukung: ['spare tire cover', 'custom printed spare tire cover'] },
  },
  products: {
    id: { utama: 'cover kendaraan', pendukung: ['harga cover mobil', 'harga cover motor'] },
    en: { utama: 'vehicle covers', pendukung: ['car cover price', 'motorcycle cover price'] },
  },
  about: {
    id: { utama: 'toko cover kendaraan', pendukung: ['cover mobil', 'cover ban serep custom'] },
    en: { utama: 'vehicle cover shop', pendukung: ['Indonesia', 'custom spare tire covers'] },
  },
  contact: {
    id: { utama: 'order cover via WhatsApp', pendukung: ['pesan cover mobil', 'kontak Multicover'] },
    en: { utama: 'order covers on WhatsApp', pendukung: ['buy a car cover', 'contact Multicover'] },
  },
  blog: {
    id: { utama: 'tips cover kendaraan', pendukung: ['ukuran cover mobil', 'bahan cover motor'] },
    en: { utama: 'vehicle cover tips', pendukung: ['car cover size', 'motorcycle cover material'] },
  },
};

export const kataKunciProduk: Record<ProdukKey, PerBahasa> = {
  'car-cover': {
    id: { utama: 'cover mobil', pendukung: ['sarung mobil', 'cover mobil waterproof', 'harga cover mobil'] },
    en: { utama: 'car cover', pendukung: ['waterproof car cover', 'outdoor car cover'] },
  },
  'motorcycle-cover': {
    id: { utama: 'cover motor', pendukung: ['sarung motor', 'cover motor matic', 'cover motor waterproof'] },
    en: { utama: 'motorcycle cover', pendukung: ['scooter cover', 'waterproof motorcycle cover'] },
  },
  'spare-tire-cover': {
    id: { utama: 'cover ban serep', pendukung: ['sarung ban serep', 'cover ban serep SUV'] },
    en: { utama: 'spare tire cover', pendukung: ['spare wheel cover', 'SUV spare tire cover'] },
  },
  'custom-print-spare-tire-cover': {
    id: { utama: 'cover ban serep custom', pendukung: ['cover ban serep custom print', 'cover ban serep logo'] },
    en: { utama: 'custom printed spare tire cover', pendukung: ['custom spare tire cover', 'logo spare tire cover'] },
  },
};

/** Kunci terjemahan artikel → kata kunci. */
export const kataKunciArtikel: Record<string, PerBahasa> = {
  'ukuran-cover-mobil': {
    id: { utama: 'ukuran cover mobil', pendukung: ['kelas kendaraan', 'cover mobil pas'] },
    en: { utama: 'car cover size', pendukung: ['vehicle class', 'car cover fit'] },
  },
  'bahan-cover-motor': {
    id: { utama: 'bahan cover motor', pendukung: ['cover motor waterproof', 'merawat cover motor'] },
    en: { utama: 'motorcycle cover material', pendukung: ['waterproof motorcycle cover', 'cover care'] },
  },
  'desain-cover-ban-serep': {
    id: { utama: 'desain cover ban serep', pendukung: ['custom print', 'resolusi file'] },
    en: { utama: 'spare tire cover design', pendukung: ['custom print', 'file resolution'] },
  },
};
