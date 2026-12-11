import { describe, it, expect } from 'vitest';
import { alternateGroups, readBlogMeta, sitemapLinks } from '../../src/lib/sitemap-alternates';

const site = new URL('https://coverbanserep.com');

describe('sitemap alternates', () => {
  const groups = alternateGroups([
    { locale: 'id', slug: 'artikel-a', kunci: 'a' },
    { locale: 'en', slug: 'article-a', kunci: 'a' },
    { locale: 'id', slug: 'hanya-id' },
  ]);
  const links = (p: string) => sitemapLinks(new URL(p, site).href, site, groups);

  it('pairs products by slugId with hreflang id/en/x-default', () => {
    expect(links('/produk/cover-ban-serep-premium/')).toEqual([
      { lang: 'id', url: 'https://coverbanserep.com/produk/cover-ban-serep-premium/' },
      { lang: 'en', url: 'https://coverbanserep.com/en/products/spare-tire-cover/' },
      { lang: 'x-default', url: 'https://coverbanserep.com/produk/cover-ban-serep-premium/' },
    ]);
    expect(links('/en/products/spare-tire-cover/')?.[0]?.url).toBe('https://coverbanserep.com/produk/cover-ban-serep-premium/');
  });
  it('pairs static pages with different slugs', () => {
    expect(links('/en/privacy-policy/')?.map((l) => l.url)).toContain('https://coverbanserep.com/kebijakan-privasi/');
    expect(links('/tentang-kami/')?.map((l) => l.url)).toContain('https://coverbanserep.com/en/about/');
  });
  it('pairs blog posts by kunci, skips unpaired posts', () => {
    expect(links('/blog/artikel-a/')?.map((l) => l.url)).toContain('https://coverbanserep.com/en/blog/article-a/');
    expect(links('/blog/hanya-id/')).toBeUndefined();
  });
  it('pairs blog pagination only when both locales have the page', () => {
    expect(links('/blog/halaman/2/')).toBeUndefined();
    const many = alternateGroups(
      Array.from({ length: 20 }, (_, i) => [
        { locale: 'id' as const, slug: `a${i}`, kunci: `k${i}` },
        { locale: 'en' as const, slug: `b${i}`, kunci: `k${i}` },
      ]).flat(),
    );
    expect(sitemapLinks('https://coverbanserep.com/blog/halaman/2/', site, many)?.map((l) => l.url)).toContain(
      'https://coverbanserep.com/en/blog/page/2/',
    );
  });
  it('reads blog frontmatter and skips drafts', () => {
    const meta = readBlogMeta(['src/content/blog']);
    expect(meta).toContainEqual(expect.objectContaining({ locale: 'id', slug: 'cara-membaca-ukuran-ban-serep', kunci: 'ukuran-ban-serep', terbit: '2026-12-07' }));
    expect(meta).toContainEqual(expect.objectContaining({ locale: 'en', slug: 'how-to-read-spare-tire-size', kunci: 'ukuran-ban-serep', terbit: '2026-12-07' }));
  });
});

import { lastmodFor } from '../../src/lib/sitemap-alternates';

describe('lastmodFor', () => {
  const blog = [
    { locale: 'id' as const, slug: 'a', terbit: '2026-01-01', diperbarui: '2026-03-01' },
    { locale: 'id' as const, slug: 'b', terbit: '2026-02-01' },
    { locale: 'en' as const, slug: 'c', terbit: '2026-05-01' },
  ];
  const ctx = { blog, productDate: (_p: string) => '2026-06-01T00:00:00+00:00' as string | undefined };
  it('uses diperbarui ?? terbit for posts', () => {
    expect(lastmodFor('/blog/a/', ctx)).toBe(new Date('2026-03-01').toISOString());
    expect(lastmodFor('/blog/b/', ctx)).toBe(new Date('2026-02-01').toISOString());
  });
  it('blog index = newest post of that locale', () => {
    expect(lastmodFor('/blog/', ctx)).toBe(new Date('2026-03-01').toISOString());
    expect(lastmodFor('/en/blog/', ctx)).toBe(new Date('2026-05-01').toISOString());
  });
  it('products use file date, others omitted', () => {
    expect(lastmodFor('/produk/cover-ban-serep-premium/', ctx)).toBe('2026-06-01T00:00:00+00:00');
    expect(lastmodFor('/en/products/spare-tire-cover/', ctx)).toBe('2026-06-01T00:00:00+00:00');
    expect(lastmodFor('/tentang-kami/', ctx)).toBeUndefined();
    expect(lastmodFor('/blog/unknown/', ctx)).toBeUndefined();
  });
});
