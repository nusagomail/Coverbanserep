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
    id: { utama: 'cover mobil premium', pendukung: ['cover ban serep premium', 'custom print cover ban serep', 'sarung mobil'] },
    en: { utama: 'premium car covers', pendukung: ['premium spare tire cover', 'custom printed spare tire cover'] },
  },
  products: {
    id: { utama: 'koleksi cover premium', pendukung: ['harga cover mobil premium', 'harga cover ban serep'] },
    en: { utama: 'premium cover collection', pendukung: ['premium car cover price', 'spare tire cover price'] },
  },
  about: {
    id: { utama: 'atelier cover mobil', pendukung: ['cover mobil premium', 'cover ban serep custom'] },
    en: { utama: 'car cover atelier', pendukung: ['Indonesia', 'custom spare tire covers'] },
  },
  contact: {
    id: { utama: 'order cover via WhatsApp', pendukung: ['pesan cover mobil premium', 'kontak Multicover'] },
    en: { utama: 'order covers on WhatsApp', pendukung: ['buy a car cover', 'contact Multicover'] },
  },
  blog: {
    id: { utama: 'panduan cover mobil', pendukung: ['ukuran cover mobil', 'bahan cover mobil'] },
    en: { utama: 'car cover guides', pendukung: ['car cover size', 'car cover material'] },
  },
};

export const kataKunciProduk: Record<ProdukKey, PerBahasa> = {
  'car-cover': {
    id: { utama: 'cover mobil premium', pendukung: ['sarung mobil', 'cover mobil mewah', 'harga cover mobil premium'] },
    en: { utama: 'premium car cover', pendukung: ['fitted car cover', 'luxury car cover'] },
  },
  'spare-tire-cover': {
    id: { utama: 'cover ban serep premium', pendukung: ['sarung ban serep', 'cover ban serep kulit'] },
    en: { utama: 'premium spare tire cover', pendukung: ['spare wheel cover', 'leather spare tire cover'] },
  },
  'custom-print-spare-tire-cover': {
    id: { utama: 'custom print cover ban serep', pendukung: ['cover ban serep custom', 'cover ban serep logo'] },
    en: { utama: 'custom printed spare tire cover', pendukung: ['custom spare tire cover', 'logo spare tire cover'] },
  },
};

/** Kunci terjemahan artikel → kata kunci. */
export const kataKunciArtikel: Record<string, PerBahasa> = {
  'ukuran-cover-mobil': {
    id: { utama: 'ukuran cover mobil', pendukung: ['kelas kendaraan', 'cover mobil pas'] },
    en: { utama: 'car cover size', pendukung: ['vehicle class', 'car cover fit'] },
  },
  'bahan-cover-mobil': {
    id: { utama: 'bahan cover mobil premium', pendukung: ['lapisan dalam', 'merawat cover mobil'] },
    en: { utama: 'premium car cover material', pendukung: ['inner lining', 'car cover care'] },
  },
  'desain-cover-ban-serep': {
    id: { utama: 'desain cover ban serep', pendukung: ['custom print', 'resolusi file'] },
    en: { utama: 'spare tire cover design', pendukung: ['custom print', 'file resolution'] },
  },
};
