import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

await mkdir('.sites-runtime', { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const errors = [];
try {
  const page = await browser.newPage({ viewport: { width: 1774, height: 887 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  await page.addInitScript(() => sessionStorage.setItem('manada-coach-intro', 'seen'));
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  for (const selector of ['.wordmark', '.art-photo', '.brand img', '.whatsapp-button img']) {
    if (!await page.locator(selector).evaluate(img => img.complete && img.naturalWidth > 0)) throw new Error(`Image failed: ${selector}`);
  }
  const mark = await page.locator('.wordmark').boundingBox();
  const button = await page.locator('.join-button').boundingBox();
  const logo = await page.locator('.brand').boundingBox();
  if (Math.abs(mark.x-108)>3 || Math.abs(mark.y-264)>3) throw new Error('Brand placement differs from the reference.');
  if (Math.abs(button.x-120)>3 || Math.abs(button.y-664)>10) throw new Error(`CTA placement differs from the reference: ${JSON.stringify(button)}`);
  if (button.width > 300 || button.height > 65 || logo.width > 160) throw new Error('Button or logo was not reduced.');
  if (!(await page.locator('.brand img').getAttribute('src')).endsWith('/assets/logo-portada.png')) throw new Error('Header does not use the restored logo.');
  if (await page.locator('.floating-accents > span').count() !== 3) throw new Error('Missing floating decorations.');
  await page.screenshot({ path: '.sites-runtime/white-desktop.png', fullPage: true });
  await page.getByRole('button', { name: 'ÚNETE AL EQUIPO', exact: true }).click();
  await page.getByRole('dialog').waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'Ver categorías', exact: true }).click();
  await page.getByRole('heading', { name: 'Un lugar en el equipo.' }).waitFor();
  await page.keyboard.press('Escape');
  if (await page.getByRole('dialog').count()) throw new Error('Escape did not close the dialog.');
  for (const viewport of [{width:1366,height:768},{width:390,height:844},{width:320,height:740},{width:768,height:1024}]) {
    await page.setViewportSize(viewport);
    const stage = await page.locator('.hero-stage').boundingBox();
    if (stage.width > viewport.width+1) throw new Error('Hero exceeds viewport width.');
    const floatingIcon = await page.locator('.whatsapp-button').boundingBox();
    if (floatingIcon.x < 0 || floatingIcon.y < 0 || floatingIcon.y+floatingIcon.height > viewport.height) throw new Error('WhatsApp icon is outside the viewport.');
    await page.screenshot({ path: `.sites-runtime/white-${viewport.width}.png`, fullPage: true });
  }
  await page.setViewportSize({width:390,height:844});
  await page.getByRole('button', { name: 'Abrir menú' }).click();
  await page.getByRole('button', { name: 'EL CLUB', exact: true }).click();
  await page.getByRole('heading', { name: 'Somos una manada.' }).waitFor();
  await page.keyboard.press('Escape');
  if (errors.length) throw new Error(errors.join('\n'));
  console.log('PASS: Reference spacing, responsive layout, local assets, navigation, dialogs, and floating WhatsApp icon.');
} finally { await browser.close(); }
