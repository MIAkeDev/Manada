import { chromium } from 'playwright';
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'] });
const url = 'http://127.0.0.1:5173/';
const errors = [];
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
  await page.addInitScript(() => { window.introTrace = []; window.addEventListener('scroll', () => window.introTrace.push({ y: scrollY, time: performance.now() }), { passive: true }); });
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(500);
  if (await page.evaluate(() => scrollY) > 4) throw new Error('Cover was not shown initially.');
  await page.waitForFunction(() => Math.abs(document.querySelector('#coach-section').getBoundingClientRect().top) < 8, { timeout: 6000 });
  await page.waitForTimeout(850);
  if (await page.locator('.coach-orbit').count() !== 5) throw new Error('Missing circular photographs.');
  if (await page.locator('.experience-entry').count() !== 3) throw new Error('Missing year cards.');
  if (!(await page.locator('.coach-portrait').getAttribute('src')).includes('princi-medio-cuerpo')) throw new Error('Portrait does not use princi.');
  const elapsed = await page.evaluate(() => window.introTrace.at(-1).time - window.introTrace[0].time);
  if (elapsed < 1800) throw new Error(`Automatic scroll is too fast: ${elapsed}ms, ${JSON.stringify(await page.evaluate(() => window.introTrace))}`);
  for (const selector of ['.coach-portrait', '.coach-orbit img']) {
    if (!await page.locator(selector).evaluateAll(images => images.every(img => img.complete && img.naturalWidth > 0))) throw new Error('Photo failed to load.');
  }
  await page.locator('#coach-section').screenshot({ path: '.sites-runtime/coach-desktop.png' });
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(1800);
  if (await page.evaluate(() => scrollY) > 4) throw new Error('Introduction repeated after returning to the cover.');
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => Math.abs(document.querySelector('#coach-section').getBoundingClientRect().top) < 8);
  for (const width of [768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.locator('#coach-section').scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw new Error(`Horizontal overflow at ${width}px.`);
    if (width <= 390 && (await page.locator('.coach-visual').boundingBox()).height > 410) throw new Error('The mobile coach composition is too tall.');
    await page.locator('#coach-section').screenshot({ path: `.sites-runtime/coach-${width}.png` });
  }

  const manual = await browser.newPage({ viewport: { width: 1440, height: 960 } });
  await manual.addInitScript(() => window.addEventListener('load', () => setTimeout(() => document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })), 400), { once: true }));
  await manual.goto(url, { waitUntil: 'load' });
  await manual.waitForTimeout(2000);
  if (await manual.evaluate(() => scrollY) > 4) throw new Error('Pointer interaction did not cancel automatic scrolling.');
  const wheel = await browser.newPage({ viewport: { width: 1440, height: 960 } });
  await wheel.addInitScript(() => window.addEventListener('load', () => setTimeout(() => { window.dispatchEvent(new WheelEvent('wheel')); window.scrollBy(0, 150); }, 400), { once: true }));
  await wheel.goto(url, { waitUntil: 'load' });
  await wheel.waitForTimeout(1800);
  if (await wheel.evaluate(() => scrollY) > 400) throw new Error('Manual wheel scroll was overridden.');
  const interrupted = await browser.newPage({ viewport: { width: 1440, height: 960 } });
  await interrupted.addInitScript(() => window.addEventListener('load', () => setTimeout(() => window.dispatchEvent(new WheelEvent('wheel')), 2500), { once: true }));
  await interrupted.goto(url, { waitUntil: 'load' });
  await interrupted.waitForTimeout(4500);
  if (await interrupted.evaluate(() => scrollY) > 860) throw new Error('Wheel input did not stop the animated scroll.');

  const reduced = await browser.newPage({ reducedMotion: 'reduce' });
  await reduced.goto(url, { waitUntil: 'load' });
  await reduced.waitForTimeout(2000);
  if (await reduced.evaluate(() => scrollY) > 4) throw new Error('Reduced motion did not prevent automatic scrolling.');
  const disabled = await reduced.locator('.coach-orbit-drift').evaluateAll(es => es.every(e => getComputedStyle(e).animationName === 'none'));
  if (!disabled) throw new Error('Floating animations ignore reduced motion.');
  const anchored = await browser.newPage();
  await anchored.goto(`${url}#inicio`, { waitUntil: 'load' });
  await anchored.waitForTimeout(2000);
  if (await anchored.evaluate(() => scrollY) > 4) throw new Error('The intro overrode an anchor link.');
  if (errors.length) throw new Error(errors.join('\n'));
  console.log('PASS: Coach photos, timeline, desktop/mobile layout, initial 1.5s intro, interaction cancellation, one-time behavior, anchors and reduced motion.');
} finally { await browser.close(); }
