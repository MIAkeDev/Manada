import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

await mkdir('.sites-runtime', { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const errors = [];
try {
  const page = await browser.newPage({ viewport: { width: 1774, height: 887 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  await page.addInitScript(() => sessionStorage.setItem('manada-coach-intro', 'seen'));
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.url().startsWith('http://127.0.0.1:5173') && response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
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
  await page.getByRole('heading', { name: 'Juega en Manada.' }).waitFor();
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  if (await page.locator('.nav-link').count() !== 2) throw new Error('Unexpected navigation options.');
  if (await page.locator('.whatsapp-button').getAttribute('href') !== 'https://wa.me/51932565916') throw new Error('Wrong WhatsApp contact.');
  if (await page.locator('.social-links a').count() !== 2) throw new Error('Social links missing.');
  await page.getByRole('button', { name: 'INSCRIPCIONES', exact: true }).click();
  if (await page.locator('.registration-form').evaluate(form => form.checkValidity())) throw new Error('Empty registration is valid.');
  await page.getByLabel('Nombre completo del deportista').fill('María Prueba');
  await page.getByLabel('Edad', { exact: true }).fill('12');
  await page.getByLabel('Teléfono de contacto').fill('999111222');
  await page.getByLabel('Apoderado o contacto responsable').fill('Ana Prueba');
  await page.locator('select[name="experience"]').selectOption('Principiante');
  await page.evaluate(() => { window.open = url => { window.registrationUrl = url; }; });
  await page.getByRole('button', { name: 'Enviar' }).click();
  const destination = await page.evaluate(() => window.registrationUrl);
  const message = new URL(destination).searchParams.get('text');
  if (!destination.startsWith('https://wa.me/51932565916?') || !message.includes('María Prueba') || !message.includes('12 años') || !message.includes('Ana Prueba') || !message.includes('999111222') || !message.includes('Principiante')) throw new Error('Registration message incomplete.');
  await page.screenshot({ path: '.sites-runtime/registration-desktop.png' });
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'detached' });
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
  await page.getByRole('button', { name: 'INSCRIPCIONES', exact: true }).click();
  const dialog = await page.getByRole('dialog').boundingBox();
  if (dialog.x < 0 || dialog.width > 390) throw new Error('Registration dialog exceeds mobile viewport.');
  await page.screenshot({ path: '.sites-runtime/registration-mobile.png' });
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'Abrir menú' }).click();
  await page.getByRole('button', { name: 'EL CLUB', exact: true }).click();
  await page.getByRole('heading', { name: 'El básquet nos une. La Manada nos hace crecer.' }).waitFor();
  if (await page.getByRole('dialog').count()) throw new Error('Club still opens as a dialog.');
  for (const viewport of [{width:1440,height:960},{width:768,height:1024},{width:390,height:844},{width:320,height:740}]) {
    await page.setViewportSize(viewport);
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) throw new Error(`Club overflows at ${viewport.width}px.`);
    for (const selector of ['.club-team', '.club-court']) {
      if (!await page.locator(selector).evaluate(img => img.complete && img.naturalWidth > 0)) throw new Error(`Club image failed: ${selector}`);
    }
    await page.screenshot({path:`.sites-runtime/club-${viewport.width}.png`,fullPage:true});
  }
  if (!(await page.locator('.club-hours').innerText()).includes('5:00 p. m. – 6:15 p. m.')) throw new Error('Missing Baby Basket schedule.');
  if (!(await page.locator('.club-hours').innerText()).includes('6:15 p. m. – 7:30 p. m.')) throw new Error('Missing Minibasket schedule.');
  if (await page.locator('.club-reel iframe').getAttribute('src') !== 'https://www.instagram.com/reel/DblKOLSRhJp/embed/') throw new Error('Wrong reel.');
  await page.getByRole('link', {name:'Conoce nuestros horarios'}).click();
  await page.waitForURL('**/#club-horarios');
  if (!await page.locator('.club-page').isVisible()) throw new Error('Schedule anchor left the club view.');
  await page.getByRole('button', {name:'Quiero inscribirme'}).click();
  await page.locator('.registration-form').waitFor({state:'visible'});
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'detached' });
  await page.reload({waitUntil:'domcontentloaded'});
  await page.locator('.club-page').waitFor({state:'visible'});
  await page.getByRole('button', {name:'Abrir menú'}).click();
  await page.getByRole('button', {name:'INICIO',exact:true}).click();
  await page.locator('.hero-copy').waitFor({state:'visible'});
  const animated = await browser.newPage({ viewport: { width: 1440, height: 960 } });
  animated.on('pageerror', error => errors.push(error.message));
  await animated.goto('http://127.0.0.1:5173/#inicio', { waitUntil: 'domcontentloaded' });
  await animated.getByRole('button', { name: 'EL CLUB', exact: true }).click();
  await animated.locator('.club-page').waitFor({state:'visible'});
  await animated.waitForTimeout(600);
  await animated.getByRole('button', {name:'INSCRIPCIONES',exact:true}).click();
  await animated.locator('.registration-form').waitFor({state:'visible'});
  await animated.keyboard.press('Escape');
  await animated.getByRole('dialog').waitFor({state:'detached'});
  await animated.goBack({waitUntil:'domcontentloaded'});
  await animated.locator('.hero-copy').waitFor({state:'visible'});
  await animated.close();
  if (errors.length) throw new Error(errors.join('\n'));
  console.log('PASS: Reference spacing, responsive layout, local assets, navigation, dialogs, and floating WhatsApp icon.');
} finally { await browser.close(); }
