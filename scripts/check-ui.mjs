import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

await mkdir('.sites-runtime', { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const errors = [];
try {
  const page = await browser.newPage({ viewport: { width: 1672, height: 941 }, deviceScaleFactor: 1 });
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (!await page.locator('.team-photo').evaluate(img => img.complete && img.naturalWidth > 0)) throw new Error('Team photo did not load.');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.screenshot({ path: '.sites-runtime/desktop.png', fullPage: true });
  for (const viewport of [{ width: 1340, height: 748 }, { width: 1830, height: 917 }, { width: 1366, height: 768 }]) {
    await page.setViewportSize(viewport);
    for (const selector of ['.training-position', '.stats-position', '.values-position', '.join-button']) {
      const bounds = await page.locator(selector).boundingBox();
      if (!bounds || bounds.y < 0 || bounds.y + bounds.height > viewport.height) throw new Error(`Clipped ${selector} at ${viewport.width}x${viewport.height}`);
    }
    await page.screenshot({ path: `.sites-runtime/desktop-${viewport.width}.png`, fullPage: true });
  }
  await page.getByRole('button', { name: 'ÚNETE AL EQUIPO', exact: true }).click();
  await page.getByRole('dialog').waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'Ver categorías', exact: true }).click();
  await page.getByRole('heading', { name: 'Un lugar en el equipo.' }).waitFor();
  await page.keyboard.press('Escape');
  if (await page.getByRole('dialog').count()) throw new Error('Dialog did not close with Escape.');
  await page.getByRole('button', { name: 'Ver próximo entrenamiento: sábado 14 de junio de 9 a 11' }).click();
  await page.getByRole('heading', { name: 'Nos vemos en la cancha.' }).waitFor();
  await page.getByRole('button', { name: 'Cerrar', exact: true }).click();
  await page.setViewportSize({ width: 390, height: 844 });
  const stageWidth = await page.locator('.hero-stage').evaluate(el => el.getBoundingClientRect().width);
  if (stageWidth > 391) throw new Error('Hero canvas exceeds the mobile viewport.');
  await page.screenshot({ path: '.sites-runtime/mobile.png', fullPage: true });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  if (overflow) throw new Error('Horizontal overflow on mobile.');
  await page.getByRole('button', { name: 'Abrir menú', exact: true }).click();
  await page.getByRole('button', { name: 'EL CLUB', exact: true }).click();
  await page.getByRole('heading', { name: 'Somos una manada.' }).waitFor();
  await page.keyboard.press('Escape');
  await page.setViewportSize({ width: 320, height: 740 });
  if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw new Error('Horizontal overflow on small mobile.');
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.screenshot({ path: '.sites-runtime/tablet.png', fullPage: true });
  if (errors.length) throw new Error(errors.join('\n'));
  console.log('PASS: Desktop and mobile navigation, dialogs, keyboard dismissal, local assets, and mobile overflow. Screenshots saved.');
} finally {
  await browser.close();
}
