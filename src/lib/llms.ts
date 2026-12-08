import { bisnis } from '../data/bisnis';
import type { Locale } from '../i18n/ui';

export interface LlmsProduct {
  nama: string;
  ringkasan: string;
  /** Site-relative path with trailing slash. */
  path: string;
  aplikasi: string[];
  fitur: string[];
  varian: { nama: string; catatan?: string }[];
  faq: { tanya: string; jawab: string }[];
  /** Markdown body text of the product page. */
  body?: string;
}

const abs = (site: URL, path: string) => new URL(path, site).href;

export function buildLlmsTxt(site: URL, data: Record<Locale, LlmsProduct[]>): string {
  const list = (items: LlmsProduct[]) => items.map((p) => `- [${p.nama}](${abs(site, p.path)}): ${p.ringkasan}`).join('\n');
  return `# ${bisnis.nama}

> ${bisnis.nama} membuat cover ban serep premium dan custom print cover ban serep untuk SUV dan Jeep. Ukuran Kecil dan Besar, hitam polos, cetak logo tanpa biaya tambahan; harga tercantum di form pesanan pada halaman produk. Pemesanan melalui WhatsApp, dikirim ke seluruh Indonesia, gratis ongkir Jawa & Bali. ${bisnis.nama} makes premium spare tire covers and custom printed spare tire covers for SUVs and Jeeps: Small and Large, plain black, logo printing at no extra cost; prices are shown in the order form on the product page. Ordered on WhatsApp and shipped across Indonesia, free shipping to Java and Bali.

## Produk

${list(data.id)}

## Products

${list(data.en)}

## Kontak / Contact

- WhatsApp: [${bisnis.teleponTampil}](https://wa.me/${bisnis.waNumber})
- Jam kerja / Hours: ${bisnis.jam.id} / ${bisnis.jam.en}
- Alamat / Address: ${bisnis.alamatSatuBaris}
- Area layanan / Service area: seluruh Indonesia, gratis ongkir Jawa & Bali / all of Indonesia, free shipping to Java and Bali
- Website: ${abs(site, '/')}
- English: ${abs(site, '/en/')}
- Teks lengkap / Full text: ${abs(site, '/llms-full.txt')} , ${abs(site, '/en/llms-full.txt')}
`;
}

const labels: Record<Locale, { uses: string; features: string; prices: string; faq: string; intro: string }> = {
  id: {
    uses: 'Cocok untuk',
    features: 'Fitur',
    prices: 'Pilihan ukuran',
    faq: 'Pertanyaan umum',
    intro: 'Cover ban serep premium untuk SUV dan Jeep, hitam polos maupun custom print (desain cetak gratis). Pesan via WhatsApp, kirim ke seluruh Indonesia, gratis ongkir Jawa & Bali.',
  },
  en: {
    uses: 'Suitable for',
    features: 'Features',
    prices: 'Size options',
    faq: 'FAQ',
    intro: 'Premium spare tire covers for SUVs and Jeeps, plain black or custom printed (free print design). Order on WhatsApp, shipped across Indonesia, free shipping to Java and Bali.',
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

${p.varian.map((v) => `- ${v.nama}${v.catatan ? ` (${v.catatan})` : ''}`).join('\n')}

### ${l.uses}

${p.aplikasi.map((a) => `- ${a}`).join('\n')}

### ${l.features}

${p.fitur.map((a) => `- ${a}`).join('\n')}

### ${l.faq}

${faq}`;
  });
  return `# ${bisnis.nama}\n\n> ${l.intro}\n\nWhatsApp: ${bisnis.teleponTampil}\n\n${sections.join('\n\n')}\n`;
}
