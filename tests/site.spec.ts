import { byId } from '../src/lib/catalog';
import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('renders public pages, locale alternates and legacy 301s', async ({ page, request }) => {
  const legacy = await request.get('/en/piston-mahle-marine', { maxRedirects: 0 });
  expect(legacy.status()).toBe(301);
  expect(legacy.headers().location).toContain('/en/products/marine-mahle-piston');
  await page.goto('/tr');
  await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
  await expect(page.locator('link[rel="alternate"][hreflang="de"]')).toHaveAttribute('href', /\/de$/);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await page.getByRole('link', { name: 'DE · Deutsch', exact: true }).first().click();
  await expect(page).toHaveURL(/\/de$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  const missing = await page.goto('/de/nicht-vorhanden');
  expect(missing?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Seite nicht gefunden.' })).toBeVisible();
});
test('queries, filters and paginates the real catalogue', async ({ page }, testInfo) => {
  await page.goto('/tr/urunler');
  await expect(page.getByText('90 ürün bulundu')).toBeVisible();
  await page.getByRole('navigation', { name: 'Sonuç sayfaları' }).getByRole('link', { name: '2', exact: true }).click();
  await expect(page).toHaveURL(/page=2/);
  await page.goBack();
  await expect(page).not.toHaveURL(/page=2/);
  const query = page.getByRole('searchbox', { name: 'Ürün ara' });
  await query.fill('PİSTON');
  await query.press('Enter');
  await expect(page).toHaveURL(/q=P/);
  const mobile = testInfo.project.name.endsWith('-mobile');
  if (mobile) await page.getByRole('button', { name: 'Filtreler' }).click();
  const filters = mobile ? page.getByRole('dialog') : page.locator('.catalog-sidebar');
  await filters.getByLabel('Marin Yedek Parçaları').check();
  await filters.getByRole('button', { name: 'Filtrele' }).click();
  await expect(page).toHaveURL(/q=P.*category=marine/);
  await expect(page.locator('.product-card')).toHaveCount(3);
  await page.locator('.product-card').first().getByRole('link', { name: 'Ürün detayı' }).click();
  await expect(page.getByRole('link', { name: 'Kataloğa dön' }).first()).toHaveAttribute('href', /category=marine/);
  await page.goto('/en/products?q=no-such-part-0000');
  await expect(page.getByRole('heading', { name: 'No products match your search.' })).toBeVisible();
});
test('shows the gallery or its fallback and preserves a multi-item quote list', async ({ page }) => {
  await page.goto('/tr/urunler/piston-marin');
  const images = byId('piston-marin')?.images ?? [];
  if (images.length > 0) {
    await expect(page.locator('.gallery-image img')).toBeVisible();
    if (images.length > 1) {
      await expect(page.locator('.gallery-thumbs button')).toHaveCount(images.length);
      await page.locator('.gallery-thumbs button').nth(1).click();
    }
    await page.getByRole('button', { name: 'Görseli büyüt' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('button', { name: 'Görseli büyüt' })).toBeFocused();
  } else {
    await expect(page.getByText('Ürün görseli mevcut değil')).toBeVisible();
  }
  await page.locator('.detail-copy').getByRole('button', { name: 'Teklif listesine ekle' }).click();
  await page.getByRole('link', { name: 'EN · English', exact: true }).first().click();
  await expect(page).toHaveURL(/\/en\/products\/marine-piston/);
  await expect(page.getByRole('button', { name: 'Added to quote list' }).first()).toHaveAttribute('aria-pressed', 'true');
  await page.goto('/en/piston-mahle-marine');
  await page.getByRole('button', { name: 'Add to quote list' }).first().click();
  await page.goto('/en/request-a-quote');
  await expect(page.locator('.quote-list li')).toHaveCount(2);
  await page.getByRole('spinbutton', { name: 'Quantity · Piston', exact: true }).fill('4');
  await page.reload();
  await expect(page.getByRole('spinbutton', { name: 'Quantity · Piston', exact: true })).toHaveValue('4');
  await page.getByRole('button', { name: 'Remove · Piston · Mahle' }).click();
  await expect(page.locator('.quote-list li')).toHaveCount(1);
  await page.getByRole('button', { name: 'Clear list' }).click();
  await expect(page.locator('.quote-list li')).toHaveCount(0);
});
test('validates forms in German and returns a real demo acceptance', async ({ page }) => {
  await page.goto('/de/angebot-anfordern');
  await page.getByRole('button', { name: 'Anfrage senden' }).click();
  await expect(page.getByText('Geben Sie eine gültige E-Mail-Adresse ein.')).toBeVisible();
  await page.getByLabel('Vor- und Nachname').fill('İlke Öztürk');
  await page.getByLabel('Unternehmen').fill('Musterhandel GmbH');
  await page.getByLabel('E-Mail-Adresse').fill('demo@example.test');
  await page.getByLabel('Beschreibung der Anfrage').fill('Anfrage für einen Kolben mit technischen Angaben.');
  await page.getByRole('button', { name: 'Anfrage senden' }).click();
  await expect(page.getByRole('status')).toContainText('Demoanfrage angenommen.');
  await expect(page.getByRole('status')).toContainText(/GL-[0-9A-F]{14}/);
});
test('keeps navigation keyboard accessible and layout within viewport', async ({ page }, testInfo) => {
  await page.goto('/de');
  await page.keyboard.press(testInfo.project.name.startsWith('webkit') && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab');
  await expect(page.getByRole('link', { name: 'Zum Inhalt' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
  const mobile = testInfo.project.name.endsWith('-mobile');
  if (mobile) {
    const menu = page.getByRole('button', { name: 'Menü öffnen' });
    await menu.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).toBeFocused();
  } else {
    const trigger = page.locator('.nav-popover summary').first();
    await trigger.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.nav-popover').first()).toHaveAttribute('open', '');
    await page.keyboard.press('Escape');
    await expect(page.locator('.nav-popover').first()).not.toHaveAttribute('open', '');
  }
  for (const width of mobile ? [320, 375, 390, 430, 768] : [1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), String(width)).toBeTruthy();
  }
  const accessibility = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
  expect(accessibility.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto('/de/produkte');
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
});

test('renders core pages without JavaScript and recovers from a form network failure', async ({ browser, page, baseURL }, info) => {
  test.skip(info.project.name !== 'chromium-desktop', 'Representative SSR and fault injection');
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const staticPage = await context.newPage();
  await staticPage.goto('/de/produkte?q=Kolben');
  await expect(staticPage.getByRole('heading', { name: 'Produkte', exact: true })).toBeVisible();
  await expect(staticPage.locator('.product-card').first()).toBeVisible();
  await context.close();
  await page.goto('/en/contact');
  await page.route('**/api/contact', route => route.abort(), { times: 1 });
  await page.getByLabel('Full name').fill('Ada Example');
  await page.getByLabel('Company name').fill('Example Company');
  await page.getByLabel('Email address').fill('demo@example.test');
  await page.getByLabel('Request description').fill('Can you send details about this part?');
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.locator('.request-form').getByRole('alert')).toContainText('We could not accept the request.');
  await expect(page.getByLabel('Request description')).toHaveValue('Can you send details about this part?');
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.getByRole('status')).toContainText('Demo request accepted.');
});
