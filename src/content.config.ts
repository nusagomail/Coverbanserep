import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { produkKeys } from './lib/content-pure';
import { ukuranCoverList } from './data/ukuran-ban';

// Keep entry ids as `<locale>/<file>` (e.g. `id/cover-ban-serep-premium`). The glob loader's default
// generateId would use the frontmatter `slug` field as the id, so we override it.
const generateId = ({ entry }: { entry: string }) =>
  entry.replace(/^(src\/content\/blog|tests\/fixtures\/blog)\//, '').replace(/\.(md|mdx)$/, '');

const produk = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/produk', generateId }),
  schema: ({ image }) =>
    z.object({
      kunci: z.enum(produkKeys),
      slug: z.string(),
      nama: z.string(),
      namaAlternatif: z.string(),
      urutan: z.number().int(),
      ringkasan: z.string().max(320),
      deskripsiMeta: z.string().min(50).max(160),
      gambar: z.array(z.object({ src: image(), alt: z.string().min(5) })).min(1),
      aplikasi: z.array(z.string()).min(3),
      fitur: z.array(z.string()).min(4),
      /** Harga terendah (Rupiah), dipakai untuk label "Mulai". Harus sama dengan harga varian termurah. */
      hargaMulai: z.number().int().positive(),
      /**
       * Cover sizes with their fixed price: kecil first, then besar. Which size a tire takes is worked out
       * in src/data/ukuran-ban.ts (ukuranCover). The first entry is selected by default in the order form.
       */
      varian: z
        .array(
          z.object({
            ukuran: z.enum(ukuranCoverList),
            nama: z.string(),
            catatan: z.string().optional(),
            harga: z.number().int().positive(),
          }),
        )
        .refine((v) => v.map((x) => x.ukuran).join() === ukuranCoverList.join(), 'varian must be kecil then besar'),
      warna: z.array(z.string()).min(1),
      /** Printed with the customer's own design: the order message asks them to send it. */
      customPrint: z.boolean().default(false),
      infoPesanan: z.array(z.string()).min(3),
      faq: z.array(z.object({ tanya: z.string(), jawab: z.string() })).min(3).max(6),
      youtube: z.string().regex(/^[A-Za-z0-9_-]{11}$/).optional(),
      terkait: z.array(z.enum(produkKeys)).max(3).default([]),
    })
    .refine((d) => d.hargaMulai === Math.min(...d.varian.map((v) => v.harga)), 'hargaMulai must equal the cheapest varian harga'),
});

const blog = defineCollection({
  // Test fixtures (e.g. a single-language post) are only loaded when INCLUDE_FIXTURES=1.
  loader: glob({
    pattern:
      process.env.INCLUDE_FIXTURES === '1'
        ? ['src/content/blog/**/*.mdx', 'tests/fixtures/blog/**/*.mdx']
        : ['src/content/blog/**/*.mdx'],
    base: '.',
    generateId,
  }),
  schema: ({ image }) =>
    z.object({
      kunci: z.string().optional(),
      judul: z.string(),
      deskripsi: z.string().min(50).max(160),
      terbit: z.coerce.date(),
      diperbarui: z.coerce.date().optional(),
      sampul: image(),
      sampulAlt: z.string(),
      tag: z.array(z.string()).default([]),
      produkTerkait: z.array(z.enum(produkKeys)).default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { produk, blog };
