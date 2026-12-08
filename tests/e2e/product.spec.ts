import { test, expect } from '@playwright/test';

const WA = 'a[href^="https://wa.me/6285186800193"]';
const waText = async (loc: import('@playwright/test').Locator) =>
  new URL((await loc.getAttribute('href')) ?? '').searchParams.get('text') ?? '';

test('product page asks about the product on WhatsApp', async ({ page }) => {
  await page.goto('/produk/cover-ban-serep-premium/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Cover Ban Serep Premium');

  const ask = page.locator(`main ${WA}`, { hasText: 'Tanya Cover Ban Serep Premium' }).first();
  await expect(ask).toBeVisible();
  await expect(ask).toHaveAttribute('target', '_blank');
  await expect(ask).toHaveAttribute('rel', 'noopener noreferrer');
  expect(await waText(ask)).toContain('*Cover Ban Serep Premium*');

  // Hero image is the LCP candidate: eager + high priority.
  const hero = page.locator('main figure img').first();
  await expect(hero).toHaveAttribute('loading', 'eager');
  await expect(hero).toHaveAttribute('fetchpriority', 'high');
});

test('order form shows prices, totals and shipping, and writes them into the message', async ({ page }) => {
  await page.goto('/produk/cover-ban-serep-premium/');
  const box = page.locator('[data-order]');
  const link = box.locator('[data-order-link]');

  await expect(box.locator('[data-sum-total]')).toHaveText('Rp 799.000');
  let msg = await waText(link);
  expect(msg).toContain('Mobil (merek, tipe, tahun): ');
  expect(msg).toContain('Ukuran cover: Ukuran Kecil\n');

  await box.locator('label', { hasText: 'Ukuran Besar' }).click();
  // Only black: no colour choice is shown, but the message names it.
  await expect(box.getByRole('radiogroup', { name: 'Warna' })).toHaveCount(0);
  await box.getByRole('button', { name: 'Tambah jumlah' }).click();
  await expect(box.locator('[data-sum-subtotal]')).toHaveText('2 × Rp 999.000');
  await expect(box.locator('[data-sum-total]')).toHaveText('Rp 1.998.000');

  await box.getByLabel('Provinsi').selectOption('Jawa Tengah');
  await expect(box.locator('[data-sum-ship]')).toHaveText('Gratis');
  msg = await waText(link);
  expect(msg).toContain('*Cover Ban Serep Premium*\nUkuran cover: Ukuran Besar');
  expect(msg).toContain('Warna: Hitam');
  expect(msg).toContain('Harga: 2 × Rp 999.000\nOngkir: Gratis (Jawa & Bali)\n*Total: Rp 1.998.000*');

  await box.getByLabel('Provinsi').selectOption('Sulawesi Selatan');
  await expect(box.locator('[data-sum-ship]')).toHaveText('Dikonfirmasi via WhatsApp');
  await expect(box.locator('[data-sum-total]')).toHaveText('Rp 1.998.000 + ongkir');

  await box.getByRole('spinbutton', { name: 'Jumlah' }).fill('0');
  await box.getByRole('spinbutton', { name: 'Jumlah' }).blur();
  await expect(box.getByRole('spinbutton', { name: 'Jumlah' })).toHaveValue('1');
});

test('the order is only sent once the delivery details are complete', async ({ page, context }) => {
  await page.goto('/produk/cover-ban-serep-premium/');
  const box = page.locator('[data-order]');
  const link = box.locator('[data-order-link]');

  // Missing details: no WhatsApp tab opens, the fields are flagged and the first one is focused.
  let opened = false;
  context.on('page', () => (opened = true));
  await link.click();
  await expect(box.locator('[data-order-error]')).toBeVisible();
  await expect(box.getByLabel('Nama penerima')).toHaveAttribute('aria-invalid', 'true');
  await expect(box.getByLabel('Nama penerima')).toBeFocused();
  await expect(box.getByLabel('Provinsi')).toHaveAttribute('aria-invalid', 'true');
  expect(opened).toBe(false);

  await box.getByLabel('Nama penerima').fill('Andi Pratama');
  await expect(box.getByLabel('Nama penerima')).not.toHaveAttribute('aria-invalid');
  await box.getByLabel('Nomor HP / WhatsApp').fill('0812 3456 7890');
  await box.getByLabel('Alamat lengkap').fill('Jl. Melati No. 5, RT 02/RW 03, Cidokom');
  await box.getByLabel('Kecamatan, kota/kabupaten').fill('Gunung Sindur, Kab. Bogor');
  await box.getByLabel('Provinsi').selectOption('Jawa Barat');
  await box.getByLabel(/Kode pos/).fill('16340');
  await box.getByLabel(/Catatan/).fill('Mohon kabari sebelum kirim');

  const msg = await waText(link);
  expect(msg).toContain(
    [
      '*Data pengiriman*',
      'Nama penerima: Andi Pratama',
      'No. HP: 0812 3456 7890',
      'Alamat: Jl. Melati No. 5, RT 02/RW 03, Cidokom',
      'Kecamatan, kota/kabupaten: Gunung Sindur, Kab. Bogor',
      'Provinsi: Jawa Barat',
      'Kode pos: 16340',
      'Catatan: Mohon kabari sebelum kirim',
    ].join('\n'),
  );

  // Complete: the click goes through and opens WhatsApp in a new tab (offline here, so only the tab is checked).
  const [wa] = await Promise.all([context.waitForEvent('page'), link.click()]);
  expect(await link.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/6285186800193\?text=/);
  await expect(box.locator('[data-order-error]')).toBeHidden();
  await wa.close();
});

test('choosing a car fills the tire size and picks the matching cover', async ({ page }) => {
  await page.goto('/produk/cover-ban-serep-premium/');
  const box = page.locator('[data-order]');
  const link = box.locator('[data-order-link]');

  await box.getByLabel('Mobil', { exact: true }).selectOption({ label: 'Jeep Wrangler JL Rubicon (2018+)' });
  await expect(box.getByLabel('Lebar')).toHaveValue('285');
  await expect(box.locator('[data-tire-result]')).toContainText('285/70 R17: diameter ±831 mm, cocok dengan cover Ukuran Besar.');
  await expect(box.getByRole('radio', { name: /Ukuran Besar/ })).toBeChecked();
  let msg = await waText(link);
  expect(msg).toContain('Ukuran cover: Ukuran Besar\nMobil: Jeep Wrangler JL Rubicon (2018+)\nUkuran ban: 285/70 R17 (diameter ±831 mm)');

  // Changing the tire by hand keeps the car and re-picks the cover.
  await box.getByLabel('Lebar').selectOption('195');
  await box.getByLabel('Profil').selectOption('80');
  await box.getByLabel('Ring', { exact: true }).selectOption('15');
  await expect(box.getByRole('radio', { name: /Ukuran Kecil/ })).toBeChecked();
  msg = await waText(link);
  expect(msg).toContain('Ukuran cover: Ukuran Kecil\n');
  expect(msg).toContain('Ukuran ban: 195/80 R15 (diameter ±693 mm)');

  // R17 and larger rims take the large cover even when the tire is under 80 cm across.
  await box.getByLabel('Ring', { exact: true }).selectOption('17');
  await expect(box.getByRole('radio', { name: /Ukuran Besar/ })).toBeChecked();

  // Not sure of the size: ask for a sidewall photo instead.
  await box.getByLabel(/Belum tahu ukuran ban/).check();
  await expect(box.getByLabel('Lebar')).toBeDisabled();
  msg = await waText(link);
  expect(msg).toContain('Ukuran ban: belum tahu, foto dinding ban saya kirim di chat ini');
});

test('ticking the print option asks the customer to send a design', async ({ page }) => {
  await page.goto('/en/products/spare-tire-cover/');
  const box = page.locator('[data-order]');
  const link = box.locator('[data-order-link]');
  expect(await waText(link)).not.toContain('design/logo');
  await box.getByLabel(/Print my own logo or design/).check();
  const msg = await waText(link);
  expect(msg).toContain('I would like to order:\n\n*Premium Spare Tire Cover*');
  expect(msg).toContain('Cover size: Small\n');
  expect(msg).toContain("Printed design: Yes (free), I'll send my design/logo in this chat");
});

test('english product page uses the english name in WhatsApp text', async ({ page }) => {
  await page.goto('/en/products/spare-tire-cover/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Premium Spare Tire Cover');
  const ask = page.locator(`main ${WA}`, { hasText: 'Ask about the Premium Spare Tire Cover' }).first();
  expect(await waText(ask)).toContain("I'm interested in *Premium Spare Tire Cover*");
});

test('breadcrumb navigates', async ({ page }) => {
  await page.goto('/produk/cover-ban-serep-premium/');
  const crumb = page.getByRole('navigation', { name: 'Jejak halaman' });
  await expect(crumb.locator('[aria-current="page"]')).toHaveText('Cover Ban Serep Premium');
  await crumb.getByRole('link', { name: 'Produk' }).click();
  await expect(page).toHaveURL(/\/produk\/$/);
});

test('language switcher keeps the same product', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/produk/cover-ban-serep-premium/');
  await page.locator('header nav[aria-label="Bahasa"] a[hreflang="en"]:visible').click();
  await expect(page).toHaveURL(/\/en\/products\/spare-tire-cover\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('home shows the one product without prices', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Cover ban serep premium untuk SUV dan jip');
  const rows = page.locator('#produk li');
  await expect(rows).toHaveCount(1);
  await expect(rows.nth(0)).toContainText('Ukuran Kecil dan Besar');
  await expect(page.locator('main')).not.toContainText('Rp ');
  await rows.nth(0).getByRole('link', { name: 'Cover Ban Serep Premium', exact: true }).click();
  await expect(page).toHaveURL(/\/produk\/cover-ban-serep-premium\/$/);
});

test('collection page cards are fully clickable', async ({ page }) => {
  await page.goto('/produk/');
  const card = page.locator('main article').filter({ hasText: 'Cover Ban Serep Premium' });
  await card.scrollIntoViewIfNeeded();
  const box = (await card.locator('img').boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 3);
  await expect(page).toHaveURL(/\/produk\/cover-ban-serep-premium\/$/);
});

test('home lists the latest articles', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Premium spare tire covers for SUVs and jeeps');
  await expect(page.getByRole('heading', { name: 'Guides', exact: true })).toHaveCount(1);
  await expect(
    page.getByRole('link', { name: 'How to read your spare tire size before ordering a cover' }),
  ).toHaveAttribute('href', '/en/blog/how-to-read-spare-tire-size/');
  await expect(page.locator('.yt')).toHaveCount(0);
});

test('faq items expand', async ({ page }) => {
  await page.goto('/produk/cover-ban-serep-premium/');
  const item = page.locator('main details').first();
  await expect(item).not.toHaveAttribute('open', '');
  await item.locator('summary').click();
  await expect(item).toHaveAttribute('open', '');
  await expect(item.locator('p')).toBeVisible();
});

test('contact page offers WhatsApp and phone without a map', async ({ page }) => {
  await page.goto('/kontak/');
  await expect(page.locator(`main ${WA}`)).toBeVisible();
  await expect(page.locator('main a[href="tel:+6285186800193"]')).toBeVisible();
  await expect(page.locator('main address')).toContainText('Gunung Sindur');
  await expect(page.locator('iframe')).toHaveCount(0);
});

test('unknown url shows the bilingual 404 page', async ({ page }) => {
  const res = await page.goto('/tidak-ada-halaman-ini/');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Halaman Tidak Ditemukan');
  await expect(page.getByRole('link', { name: 'Kembali ke Beranda' })).toHaveAttribute('href', '/');
  await expect(page.getByRole('link', { name: 'Back to Home' })).toHaveAttribute('href', '/en/');
});
