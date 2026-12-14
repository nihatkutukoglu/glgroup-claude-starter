import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const output = 'docs/qa/';
const origin = process.env.TEST_BASE_URL ?? 'http://localhost:3000';
const routes = {
  home: '/tr', gaskets: '/tr/sektorler/contalik-malzemeler', rail: '/tr/sektorler/rayli-sistemler',
  marine: '/tr/sektorler/marin', automotive: '/tr/sektorler/otomotiv-agir-vasita',
  catalog: '/tr/urunler', product: '/tr/urunler/piston-marin', rfq: '/de/angebot-anfordern',
};
await mkdir(output, { recursive: true });
const browser = await chromium.launch();
try {
  for (const [width, height, label] of [[1440, 960, 'desktop'], [390, 844, 'mobile']]) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    for (const [name, route] of Object.entries(routes)) {
      const response = await page.goto(new URL(route, origin).href, { waitUntil: 'load' });
      if (response?.status() !== 200) throw new Error(`${route} returned ${response?.status()}`);
      await page.evaluate(async () => {
        await document.fonts.ready;
        const visible = Array.from(document.images).filter(img => img.getBoundingClientRect().top < window.innerHeight && img.getBoundingClientRect().bottom > 0);
        await Promise.all(visible.map(img => img.decode()));
      });
      await page.screenshot({ path: `${output}${name}-${label}.png`, fullPage: name === 'home' });
    }
    if (label === 'mobile') {
      await page.getByRole('button', { name: 'Menü öffnen' }).click();
      await page.screenshot({ path: `${output}menu-mobile.png` });
    }
    await page.close();
  }
} finally {
  await browser.close();
}
