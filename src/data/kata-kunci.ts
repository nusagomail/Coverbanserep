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
    id: { utama: 'cover ban serep mobil', pendukung: ['jual cover ban serep', 'sarung ban serep mobil', 'cover ban serep SUV'] },
    en: { utama: 'car spare tire covers', pendukung: ['buy a spare tire cover', 'spare wheel cover', 'SUV spare tire cover'] },
  },
  products: {
    id: { utama: 'koleksi cover ban serep', pendukung: ['harga cover ban serep', 'cover ban serep custom'] },
    en: { utama: 'spare tire cover collection', pendukung: ['spare tire cover price', 'custom spare tire cover'] },
  },
  about: {
    id: { utama: 'spesialis cover ban serep', pendukung: ['cover ban serep premium', 'custom print'] },
    en: { utama: 'spare tire cover specialist', pendukung: ['premium spare tire cover', 'Indonesia'] },
  },
  contact: {
    id: { utama: 'order cover ban serep via WhatsApp', pendukung: ['pesan cover ban serep', 'kontak coverbanserep.com'] },
    en: { utama: 'order spare tire covers on WhatsApp', pendukung: ['buy a spare tire cover', 'contact coverbanserep.com'] },
  },
  blog: {
    id: { utama: 'panduan cover ban serep', pendukung: ['ukuran ban serep', 'merawat cover ban serep'] },
    en: { utama: 'spare tire cover guides', pendukung: ['spare tire size', 'spare tire cover care'] },
  },
};

export const kataKunciProduk: Record<ProdukKey, PerBahasa> = {
  'spare-tire-cover': {
    id: { utama: 'cover ban serep mobil premium', pendukung: ['jual cover ban serep premium', 'cover ban serep custom', 'cover ban serep custom logo', 'cover ban serep Jeep'] },
    en: { utama: 'premium car spare tire cover', pendukung: ['custom spare tire cover', 'custom logo spare tire cover', 'Jeep spare tire cover'] },
  },
};

/** Kunci terjemahan artikel → kata kunci. */
export const kataKunciArtikel: Record<string, PerBahasa> = {
  'ukuran-ban-serep': {
    id: { utama: 'ukuran cover ban serep', pendukung: ['cara membaca ukuran ban', 'kode ukuran ban', '265/70 R17'] },
    en: { utama: 'spare tire cover size', pendukung: ['how to read your tire size', 'tire size code', '265/70 R17'] },
  },
  'merawat-cover-ban-serep': {
    id: { utama: 'cara merawat cover ban serep', pendukung: ['membersihkan cover ban', 'perawatan kulit sintetis'] },
    en: { utama: 'how to care for a spare tire cover', pendukung: ['cleaning the cover', 'synthetic leather care'] },
  },
  'desain-cover-ban-serep': {
    id: { utama: 'cover ban serep custom logo', pendukung: ['desain cover ban serep', 'cetak logo cover ban'] },
    en: { utama: 'custom logo spare tire cover', pendukung: ['spare tire cover design', 'logo printing'] },
  },
};
