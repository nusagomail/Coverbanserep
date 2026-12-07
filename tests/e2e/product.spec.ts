import { test, expect } from '@playwright/test';

const WA = 'a[href^="https://wa.me/6285186800193"]';
const waText = async (loc: import('@playwright/test').Locator) =>
  new URL((await loc.getAttribute('href')) ?? '').searchParams.get('text') ?? '';

test('product page asks about the product on WhatsApp', async ({ page }) => {
  await page.goto('/produk/cover-mobil/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Cover Mobil');

  const ask = page.locator(`main ${WA}`, { hasText: 'Tanya Cover Mobil' }).first();
  await expect(ask).toBeVisible();
  await expect(ask).toHaveAttribute('target', '_blank');
  await expect(ask).toHaveAttribute('rel', 'noopener noreferrer');
  expect(await waText(ask)).toContain('*Cover Mobil*');

  // Hero image is the LCP candidate: eager + high priority.
  const hero = page.locator('main figure img').first();
  await expect(hero).toHaveAttribute('loading', 'eager');
  await expect(hero).toHaveAttribute('fetchpriority', 'high');
});

test('order builder updates price, subtotal and the WhatsApp message', async ({ page }) => {
  await page.goto('/produk/cover-mobil/');
  const box = page.locator('[data-order]');
  const link = box.locator('[data-order-link]');

  expect(await waText(link)).toContain('City car / Hatchback – Standar (Rp 185.000)');

  await box.locator('label', { hasText: 'MPV / SUV – Premium Waterproof' }).click();
  await box.locator('label', { hasText: 'Hitam' }).click();
  await box.getByRole('button', { name: 'Tambah jumlah' }).click();

  await expect(box.locator('[data-order-price]')).toHaveText('Rp 375.000');
  await expect(box.locator('[data-order-subtotal]')).toHaveText('Rp 750.000');
  const msg = await waText(link);
  expect(msg).toContain('saya ingin memesan *Cover Mobil*');
  expect(msg).toContain('- Varian: MPV / SUV – Premium Waterproof (Rp 375.000)');
  expect(msg).toContain('- Warna: Hitam');
  expect(msg).toContain('- Jumlah: 2');
  expect(msg).toContain('- Estimasi subtotal: Rp 750.000');

  await box.getByRole('spinbutton', { name: 'Jumlah' }).fill('0');
  await box.getByRole('spinbutton', { name: 'Jumlah' }).blur();
  await expect(box.getByRole('spinbutton', { name: 'Jumlah' })).toHaveValue('1');
});

test('custom print order asks the customer to send a design', async ({ page }) => {
  await page.goto('/en/products/custom-print-spare-tire-cover/');
  const msg = await waText(page.locator('[data-order-link]'));
  expect(msg).toContain('I would like to order *Custom Printed Spare Tire Cover*');
  expect(msg).toContain('I will send my design/logo in this chat.');
});

test('english product page uses the english name in WhatsApp text', async ({ page }) => {
  await page.goto('/en/products/car-cover/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Car Cover');
  const ask = page.locator(`main ${WA}`, { hasText: 'Ask about Car Cover' }).first();
  expect(await waText(ask)).toContain("I'm interested in *Car Cover*");
});

test('breadcrumb and related products navigate', async ({ page }) => {
  await page.goto('/produk/cover-mobil/');
  const crumb = page.getByRole('navigation', { name: 'Jejak halaman' });
  await expect(crumb.locator('[aria-current="page"]')).toHaveText('Cover Mobil');
  await crumb.getByRole('link', { name: 'Produk' }).click();
  await expect(page).toHaveURL(/\/produk\/$/);

  await page.goto('/produk/cover-mobil/');
  await page.locator('main').getByRole('link', { name: 'Cover Ban Serep', exact: true }).click();
  await expect(page).toHaveURL(/\/produk\/cover-ban-serep\/$/);
});

test('language switcher keeps the same product', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/produk/cover-motor/');
  await page.locator('header nav[aria-label="Bahasa"] a[hreflang="en"]:visible').click();
  await expect(page).toHaveURL(/\/en\/products\/motorcycle-cover\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('home lists all products with prices and cards are fully clickable', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Jual Cover Mobil dan Motor yang Pas di Kendaraan Anda');
  const cards = page.locator('main article').filter({ has: page.locator('a[href^="/produk/"]') });
  await expect(cards).toHaveCount(4);
  for (const c of await cards.all()) await expect(c).toContainText(/Mulai\s*Rp \d/);

  // Clicking the card's image area (not the title) still opens the product.
  const card = cards.filter({ hasText: 'Cover Motor' });
  await card.scrollIntoViewIfNeeded();
  const box = (await card.locator('img').boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 3);
  await expect(page).toHaveURL(/\/produk\/cover-motor\/$/);
});

test('home lists the latest articles', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Car and Motorcycle Covers That Fit Your Vehicle');
  await expect(page.getByRole('heading', { name: 'Tips & guides' })).toHaveCount(1);
  await expect(
    page.getByRole('link', { name: 'How to choose the right car cover size for a snug fit' }),
  ).toHaveAttribute('href', '/en/blog/how-to-choose-car-cover-size/');
  await expect(page.locator('.yt')).toHaveCount(0);
});

test('faq items expand', async ({ page }) => {
  await page.goto('/produk/cover-mobil/');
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
