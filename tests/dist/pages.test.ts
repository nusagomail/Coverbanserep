import { describe, it, expect } from 'vitest';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { listHtml, loadHtml, readDist } from './helpers';

const SITE = 'https://coverbanserep.com';
const WA = 'a[href*="wa.me/6285186800193"]';

const slugs: Record<string, string> = {
  'spare-tire-cover': 'cover-ban-serep-premium',
};

const productFiles = [
  ...Object.values(slugs).map((s) => `produk/${s}/index.html`),
  ...Object.keys(slugs).map((k) => `en/products/${k}/index.html`),
];

const expected = [
  'index.html',
  'tentang-kami/index.html',
  'kontak/index.html',
  'kebijakan-privasi/index.html',
  'produk/index.html',
  'en/index.html',
  'en/about/index.html',
  'en/contact/index.html',
  'en/privacy-policy/index.html',
  'en/products/index.html',
  ...productFiles,
  '404.html',
];

/** URL path a dist file is served at. */
const urlPath = (rel: string): string => '/' + rel.replace(/index\.html$/, '');
/** dist file for an absolute site URL. */
const fileFor = (href: string): string => {
  const p = new URL(href).pathname.replace(/^\//, '');
  return p.endsWith('/') || p === '' ? `${p}index.html` : p;
};

const html = () => listHtml();

/** Blog post pages whose source has no translation sharing its `kunci` (blog tests cover them). */
function singleLanguagePost(rel: string): boolean {
  const m = /^(en\/)?blog\/([^/]+)\/index\.html$/.exec(rel);
  if (!m || ['page', 'halaman'].includes(m[2])) return false;
  const root = join(process.cwd(), 'src/content/blog');
  const fm = (loc: string, f: string) => readFileSync(join(root, loc, f), 'utf8').split('---')[1];
  const kunci = (loc: string, f: string) => /^kunci:\s*(\S+)/m.exec(fm(loc, f))?.[1];
  const own = m[1] ? 'en' : 'id';
  const other = m[1] ? 'id' : 'en';
  const k = kunci(own, `${m[2]}.mdx`);
  if (!k) return true;
  return !readdirSync(join(root, other)).some((f) => kunci(other, f) === k);
}

describe('pages', () => {
  it('builds all 13 core pages', () => {
    expect(expected).toHaveLength(13);
    const all = html();
    for (const f of expected) expect(all, f).toContain(f);
  });

  it('every page has one h1, a unique title, a sized meta description, canonical and lang', () => {
    const titles = new Map<string, string>();
    for (const f of html()) {
      const doc = loadHtml(f);
      expect(doc.querySelectorAll('h1'), `${f} h1`).toHaveLength(1);

      const title = doc.querySelector('title')?.text.trim() ?? '';
      // A long title drops its ' | brand' suffix so search results do not cut it off.
      if (title.includes(' | ')) expect(title.length, `${f} title "${title}"`).toBeLessThanOrEqual(65);
      expect(title, `${f} title`).not.toBe('');
      expect(titles.get(title), `${f} duplicate title of ${titles.get(title)}`).toBeUndefined();
      titles.set(title, f);

      const desc = doc.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
      expect(desc.length, `${f} description "${desc}"`).toBeGreaterThanOrEqual(50);
      expect(desc.length, `${f} description "${desc}"`).toBeLessThanOrEqual(160);

      const lang = doc.querySelector('html')?.getAttribute('lang');
      expect(lang, `${f} lang`).toBe(f.startsWith('en/') ? 'en' : 'id');

      const canonical = doc.querySelector('link[rel="canonical"]')?.getAttribute('href');
      if (f === '404.html') {
        expect(doc.querySelector('meta[name="robots"]')?.getAttribute('content')).toContain('noindex');
        expect(canonical, '404 must not declare a canonical').toBeUndefined();
      } else {
        expect(canonical, `${f} canonical`).toBe(SITE + urlPath(f));
      }
    }
  });

  it('hreflang links are reciprocal and x-default points to the ID version', () => {
    for (const f of html()) {
      const doc = loadHtml(f);
      const en = doc.querySelector('link[hreflang="en"]')?.getAttribute('href');
      const id = doc.querySelector('link[hreflang="id"]')?.getAttribute('href');
      if (f === '404.html') continue;
      if (singleLanguagePost(f)) {
        expect(en && id, `${f} single-language post must not declare both languages`).toBeFalsy();
        continue;
      }
      expect(en, `${f} hreflang en`).toBeTruthy();
      expect(id, `${f} hreflang id`).toBeTruthy();
      const xd = doc.querySelector('link[hreflang="x-default"]')?.getAttribute('href');
      expect(xd, `${f} x-default`).toBe(id);

      const self = SITE + urlPath(f);
      const other = f.startsWith('en/') ? id! : en!;
      expect([en, id], `${f} lists itself`).toContain(self);
      const target = fileFor(other);
      expect(existsSync(join(process.cwd(), 'dist', target)), `${f} → ${target} exists`).toBe(true);
      const back = loadHtml(target)
        .querySelector(`link[hreflang="${f.startsWith('en/') ? 'en' : 'id'}"]`)
        ?.getAttribute('href');
      expect(back, `${target} points back to ${f}`).toBe(self);
    }
  });

  it('product pages have a WhatsApp link naming the product', () => {
    for (const f of productFiles) {
      const doc = loadHtml(f);
      // The product's name is the last breadcrumb; the h1 is a longer sales heading.
      const name = doc.querySelector('nav [aria-current="page"]')!.text.trim();
      expect(name.length, f).toBeGreaterThan(3);
      const links = doc.querySelectorAll(WA);
      const naming = links.filter(
        (a) => a.text.includes(name) && decodeURIComponent(a.getAttribute('href') ?? '').includes(name),
      );
      expect(naming.length, `${f} WA link mentioning "${name}"`).toBeGreaterThan(0);
    }
  });

  it('product without youtube renders no video section', () => {
    const base = join(process.cwd(), 'src/content/produk');
    for (const loc of ['id', 'en']) {
      for (const file of readdirSync(join(base, loc))) {
        const src = readFileSync(join(base, loc, file), 'utf8');
        const fm = src.split('---')[1];
        const slug = /^slug:\s*(\S+)/m.exec(fm)![1];
        const page = loc === 'id' ? `produk/${slug}/index.html` : `en/products/${slug}/index.html`;
        const hasYt = /^youtube:/m.test(fm);
        const yt = loadHtml(page).querySelectorAll('.yt');
        if (hasYt) expect(yt.length, page).toBeGreaterThan(0);
        else expect(yt, page).toHaveLength(0);
      }
    }
  });

  it('dist contains no TODO-KONFIRMASI and no map embeds', () => {
    const dist = join(process.cwd(), 'dist');
    const walk = (d: string): string[] =>
      readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
    for (const file of walk(dist).filter((p) => /\.(html|xml|txt|js|css|json|webmanifest)$/.test(p))) {
      const text = readFileSync(file, 'utf8');
      for (const bad of ['TODO-KONFIRMASI', 'maps.google', 'google.com/maps']) {
        expect(text.includes(bad), `${file} contains ${bad}`).toBe(false);
      }
    }
  });

  it('all JSON-LD blocks parse and carry @context', () => {
    for (const f of html()) {
      const blocks = loadHtml(f).querySelectorAll('script[type="application/ld+json"]');
      expect(blocks.length, f).toBeGreaterThan(0);
      for (const b of blocks) {
        const data = JSON.parse(b.text);
        expect(data['@context'], f).toBe('https://schema.org');
      }
    }
  });

  it('prices show on the home and product pages only, and each size has its own WhatsApp order button', () => {
    const price = /Rp \d{1,3}(?:\.\d{3})+/;
    const withPrices = new Set(['index.html', 'en/index.html', ...productFiles]);
    for (const f of listHtml()) {
      const doc = loadHtml(f);
      // No order form anywhere: orders go straight to WhatsApp.
      expect(doc.querySelectorAll('form, input, select, textarea').length, f).toBe(0);
      for (const box of doc.querySelectorAll('[data-order]')) box.remove();
      const main = doc.querySelector('main')?.text ?? '';
      if (withPrices.has(f)) {
        for (const p of ['Rp 429.000', 'Rp 479.000']) expect(main, f).toContain(p);
        // Struck-through regular prices sit in <s>, next to the price that applies.
        const coret = doc.querySelectorAll('main s').map((s) => s.text.trim());
        expect(coret, f).toEqual(expect.arrayContaining(['Rp 549.000', 'Rp 599.000']));
      }
      else expect(main, f).not.toMatch(price);
      expect(doc.querySelector('meta[name="description"]')?.getAttribute('content') ?? '', f).not.toMatch(price);
      expect(doc.querySelector('title')?.text ?? '', f).not.toMatch(price);
    }
    for (const f of productFiles) {
      const doc = loadHtml(f);
      const en = f.startsWith('en/');
      const box = doc.querySelector('[data-order]')!;
      expect(box, f).toBeTruthy();
      for (const [ukuran, harga, coret] of [['kecil', 'Rp 429.000', 'Rp 549.000'], ['besar', 'Rp 479.000', 'Rp 599.000']]) {
        const card = box.querySelector(`[data-ukuran="${ukuran}"]`)!;
        expect(card.text, `${f}: ${ukuran}`).toContain(harga);
        expect(card.querySelector('s')?.text.trim(), `${f}: ${ukuran}`).toBe(coret);
        const link = card.querySelector('a[href^="https://wa.me/"]')!;
        expect(link.text, `${f}: ${ukuran}`).toMatch(en ? /^\s*Order the (Small|Large) cover on WhatsApp\s*$/ : /^\s*Pesan Ukuran (Kecil|Besar) via WhatsApp\s*$/);
        const text = new URL(link.getAttribute('href')!).searchParams.get('text') ?? '';
        expect(text, f).toMatch(en ? /^Hello coverbanserep\.com, I would like to order:/ : /^Halo coverbanserep\.com, saya ingin memesan:/);
        expect(text, f).toContain(`${en ? 'Price' : 'Harga'}: ${harga}`);
      }
    }
    // Only the Product structured data carries prices, as IDR offers per size.
    for (const f of listHtml()) {
      for (const b of loadHtml(f).querySelectorAll('script[type="application/ld+json"]')) {
        const data = JSON.parse(b.text);
        if (data['@type'] === 'Product') {
          expect(data.offers.map((o: { price: number }) => o.price), f).toEqual([429000, 479000]);
          expect(data.offers.every((o: { priceCurrency: string }) => o.priceCurrency === 'IDR'), f).toBe(true);
          expect(data.offers.map((o: { priceSpecification?: { price: number } }) => o.priceSpecification?.price), f).toEqual([549000, 599000]);
          // A discount needs an end date; once it has passed, update varian (harga/hargaNormal) and diskonSampai.
          const hariIni = new Date().toISOString().slice(0, 10);
          for (const o of data.offers as { priceSpecification?: unknown; priceValidUntil?: string }[]) {
            if (!o.priceSpecification) continue;
            expect(o.priceValidUntil, `${f}: diskon tanpa diskonSampai`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
            expect(o.priceValidUntil! >= hariIni, `${f}: masa diskon berakhir ${o.priceValidUntil}; perbarui harga di frontmatter produk`).toBe(true);
          }
        } else expect(b.text, f).not.toMatch(/"offers"|"price"/);
      }
    }
  });

  it('home and product pages carry FAQ and product structured data', () => {
    const types = (f: string) =>
      loadHtml(f)
        .querySelectorAll('script[type="application/ld+json"]')
        .map((b) => JSON.parse(b.text)['@type']);
    expect(types('index.html')).toContain('FAQPage');
    expect(types('en/index.html')).toContain('FAQPage');
    for (const f of productFiles) {
      const ts = types(f);
      expect(ts, f).toContain('Product');
      expect(ts, f).toContain('BreadcrumbList');
      expect(ts, f).toContain('FAQPage');
    }
  });

  it('contact pages show phone, address and hours without a map', () => {
    for (const f of ['kontak/index.html', 'en/contact/index.html']) {
      const doc = loadHtml(f);
      const raw = readDist(f);
      expect(doc.querySelector('main a[href="tel:+6285186800193"]'), f).toBeTruthy();
      expect(doc.querySelector(`main ${WA}`), f).toBeTruthy();
      expect(doc.querySelector('main')!.text).toContain('Jl. Ry. Bani Arsyad No.10, Margasari, Kec. Karawaci, Kota Tangerang, Banten 15114');
      
      expect(raw).not.toContain('<iframe');
    }
    expect(loadHtml('kontak/index.html').querySelector('main')!.text).toContain('Senin–Sabtu 08.00–17.00 WIB');
    expect(loadHtml('en/contact/index.html').querySelector('main')!.text).toContain('Monday–Saturday 08:00–17:00 WIB');
  });
});
