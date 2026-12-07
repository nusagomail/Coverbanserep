import { bisnis } from '../data/bisnis';
import type { Locale } from '../i18n/ui';
import { rupiah } from './format';

export interface LlmsProduct {
  nama: string;
  ringkasan: string;
  /** Site-relative path with trailing slash. */
  path: string;
  aplikasi: string[];
  fitur: string[];
  varian: { nama: string; harga: number }[];
  faq: { tanya: string; jawab: string }[];
  /** Markdown body text of the product page. */
  body?: string;
}

const abs = (site: URL, path: string) => new URL(path, site).href;
const minPrice = (p: LlmsProduct) => Math.min(...p.varian.map((v) => v.harga));

export function buildLlmsTxt(site: URL, data: Record<Locale, LlmsProduct[]>): string {
  const list = (items: LlmsProduct[], from: string) =>
    items.map((p) => `- [${p.nama}](${abs(site, p.path)}): ${p.ringkasan} (${from} ${rupiah(minPrice(p))})`).join('\n');
  return `# ${bisnis.nama}

> ${bisnis.nama} menjual cover mobil, cover motor, cover ban serep, dan cover ban serep custom print. Pemesanan melalui WhatsApp, dikirim ke seluruh Indonesia. ${bisnis.nama} sells car covers, motorcycle covers, spare tire covers and custom-printed spare tire covers, ordered on WhatsApp and shipped across Indonesia.

## Produk

${list(data.id, 'mulai')}

## Products

${list(data.en, 'from')}

## Kontak / Contact

- WhatsApp: [${bisnis.teleponTampil}](https://wa.me/${bisnis.waNumber})
- Jam kerja / Hours: ${bisnis.jam.id} / ${bisnis.jam.en}
- Alamat / Address: ${bisnis.alamatSatuBaris}
- Area layanan / Service area: seluruh Indonesia / all of Indonesia
- Website: ${abs(site, '/')}
- English: ${abs(site, '/en/')}
- Teks lengkap / Full text: ${abs(site, '/llms-full.txt')} , ${abs(site, '/en/llms-full.txt')}
`;
}

const labels: Record<Locale, { uses: string; features: string; prices: string; faq: string; intro: string }> = {
  id: {
    uses: 'Cocok untuk',
    features: 'Fitur',
    prices: 'Harga',
    faq: 'Pertanyaan umum',
    intro: 'Cover mobil, cover motor, dan cover ban serep (polos maupun custom print). Pesan via WhatsApp, kirim ke seluruh Indonesia.',
  },
  en: {
    uses: 'Suitable for',
    features: 'Features',
    prices: 'Prices',
    faq: 'FAQ',
    intro: 'Car covers, motorcycle covers and spare tire covers (plain or custom printed). Order on WhatsApp, shipped across Indonesia.',
  },
};

export function buildLlmsFull(site: URL, locale: Locale, produk: LlmsProduct[]): string {
  const l = labels[locale];
  const sections = produk.map((p) => {
    const faq = p.faq.map((f) => `**${f.tanya}**\n${f.jawab}`).join('\n\n');
    const body = p.body?.trim() ? `\n${p.body.trim()}\n` : '';
    return `## ${p.nama}

${abs(site, p.path)}

${p.ringkasan}
${body}
### ${l.prices}

${p.varian.map((v) => `- ${v.nama}: ${rupiah(v.harga)}`).join('\n')}

### ${l.uses}

${p.aplikasi.map((a) => `- ${a}`).join('\n')}

### ${l.features}

${p.fitur.map((a) => `- ${a}`).join('\n')}

### ${l.faq}

${faq}`;
  });
  return `# ${bisnis.nama}\n\n> ${l.intro}\n\nWhatsApp: ${bisnis.teleponTampil}\n\n${sections.join('\n\n')}\n`;
}
