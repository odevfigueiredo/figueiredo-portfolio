import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { getPortfolioData, techOrbit } from '../src/data/portfolio.js';

const { projects, personal } = getPortfolioData();
test.beforeEach(({page}) => {
  page.on('pageerror', error => { throw error; });
});
const openSite = async (page, suffix = '') => {
  await page.goto('./' + suffix);
  await expect(page.locator('main h1')).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
};

async function images(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(Array.from(document.images, img => {
      img.loading = 'eager';
      return img.decode();
    }));
  });
}

async function audit(page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  expect(violations.map(v => [v.id, v.nodes.map(n => [n.target, n.failureSummary])])).toEqual([]);
}


async function checkBounds(page, selector) {
  const overflow = await page.locator(selector).evaluateAll(nodes => nodes.flatMap(node => {
    const rect = node.getBoundingClientRect();
    if (!rect.width || (rect.left >= -1 && rect.right <= innerWidth + 1)) return [];
    return [node.tagName + '.' + node.className + ' ' + Math.round(rect.left) + '–' + Math.round(rect.right)];
  }));
  expect(overflow).toEqual([]);
}

for (const width of [320, 390, 720, 768, 912, 1366, 1920]) {
  test('layout ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await openSite(page);
    await images(page);
    await expect(page.locator('.brand')).toHaveAttribute('src', './odevfigueiredo.svg');
    await expect(page.locator('.planet-orbit-icon')).toHaveCount(techOrbit.length);
    await expect(page.locator('.project-card')).toHaveCount(8);
    await expect(page.locator('.mockup.both')).toHaveCount(5);
    await expect(page.locator('.mockup img')).toHaveCount(13);
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    await expect(page.locator('.planet-stage')).toBeInViewport();
    await expect(page.locator('.hero-title')).toHaveCSS('opacity', '1');
    await checkBounds(page, 'header button, .hero-title span, .hero-actions button, .planet-orbit-icon, .project-card, .project-filter-button, .tech-matrix-chip, .contact-link, form, .timeline-item');
    expect(await page.locator('.hero-title span').last().evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThan(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}

test('idioma, persistência e link direto', async ({ page }) => {
  await openSite(page);
  await page.getByTitle('English').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toContainText(/Jonatha\s*Figueiredo/);
  await expect(page.locator('#home')).toContainText('Full-Stack Developer');
  await expect(page).toHaveURL(/lang=en/);
  await openSite(page);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await openSite(page, '?lang=pt-BR#wikiai');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.locator('h1')).toHaveText('WikiAI Offline');
  await page.getByTitle('English').click();
  await expect(page.locator('main')).toContainText('About the project');
  await expect(page).toHaveURL(/lang=en#wikiai$/);
});

test('navegação móvel e teclado', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openSite(page);
  await page.getByRole('navigation').getByRole('button',{name: 'Perfil'}).click();
  await expect(page.locator('#about h2')).toBeInViewport();
  await page.getByRole('navigation').getByRole('button',{name: 'Projetos'}).click();
  await expect(page.locator('#projects h2')).toBeInViewport();
  await page.locator('.project-card button').first().press('Enter');
  await expect(page.locator('h1')).toHaveText('Survival Server');
  await expect(page.locator('h1')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.locator('#projects')).toBeFocused();
  await page.getByRole('navigation').getByRole('button',{name: 'Início'}).click();
  await expect(page.locator('.hero-title')).toBeInViewport();
});

test('filtros, histórico e próxima ficha', async ({ page }) => {
  await openSite(page, '#projects');
  const filters = page.locator('.project-filter-button');
  const keys = ['all','web','mobile','infra'];
  await expect(filters).toHaveCount(keys.length);
  for (const key of [...keys, 'web']) {
    const filter = filters.nth(keys.indexOf(key));
    await filter.click();
    await expect(filter).toHaveAttribute('aria-pressed','true');
    await expect(page.locator('.project-card')).toHaveCount(projects.filter(p=>key==='all'||p.types.includes(key)).length);
  }
  await page.getByTitle('English').click();
  await expect(filters.nth(1)).toHaveAttribute('aria-pressed','true');
  await page.locator('.project-card button').first().click();
  await expect(page.locator('h1')).toHaveText('Survival Server');
  await page.locator('main').getByRole('button',{name:/Next/}).click();
  await expect(page.locator('h1')).toHaveText('WikiAI Offline');
  await page.goBack();
  await expect(page.locator('h1')).toHaveText('Survival Server');
  await page.goBack();
  await expect(filters.nth(1)).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('#projects h2')).toBeInViewport();
});

test('8 estudos em tela estreita, capturas originais e repositórios', async ({ page }) => {
  test.setTimeout(90000);
  await page.setViewportSize({width: 320, height: 740});
  for (const project of getPortfolioData('en').projects) {
    await openSite(page, '?lang=en#' + project.slug);
    await expect(page.locator('h1')).toHaveText(project.title);
    await images(page);
    await checkBounds(page, '.case-panel, .case-mini, .mockup, .feature-row, h1, .screen-links a, main button, .tech-card');
    if (project.repo) await expect(page.locator('main a[href*="github.com"]')).toHaveAttribute('href', project.repo);
    for (const type of ['desktop','mobile']) {
      if (!project[type]) continue;
      const src = './project-screenshots/' + project[type];
      await expect(page.locator('.mockup .' + type + ' img')).toHaveAttribute('src',src);
      await expect(page.locator('.screen-links a[href="' + src + '"]')).toHaveCount(1);
    }
  }
});

test('validação, copiar e-mail e envio interceptado antes de sair do navegador', async ({page}) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', {
    value: { writeText: async value => { window.copied = value; } },
  }));
  let payload;
  await page.route('https://formsubmit.co/**', async route => {
    payload = new URLSearchParams(route.request().postData());
    // WebKit cannot fulfill a mocked 303. Simulate the return to the supplied URL.
    await route.fulfill({
      status: 200,
      contentType: 'text/html',
      body: '<script>location.replace(' + JSON.stringify(payload.get('_next')) + ')</script>',
    });
  });
  await openSite(page, '?lang=pt#contact');
  expect(personal.email).toBe('odevfigueiredo@gmail.com');
  await expect(page.locator('#contact a[href^="mailto:"]')).toHaveAttribute('href','mailto:' + personal.email);
  await page.getByRole('button', {name:'Copiar e-mail'}).click();
  await expect(page.getByRole('status')).toHaveText('E-mail copiado');
  expect(await page.evaluate(() => window.copied)).toBe(personal.email);
  await page.locator('form button').click();
  expect(payload).toBeUndefined();
  expect(await page.locator('form').evaluate(el => el.checkValidity())).toBe(false);
  await page.locator('[name="name"]').fill('Teste');
  await page.locator('[name="email"]').fill('teste@example.org');
  await page.locator('textarea').fill('Mensagem de teste');
  await expect(page.locator('form')).toHaveAttribute('action','https://formsubmit.co/' + personal.email);
  await page.locator('form button').click();
  await expect(page.locator('h1')).toHaveText('Mensagem recebida!');
  expect(payload.get('message')).toBe('Mensagem de teste');
  await page.locator('main button').first().click();
  await expect(page.locator('#home')).toBeVisible();
});

test('conteúdo funciona com armazenamento desativado', async ({page}) => {
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', {get(){throw new Error('blocked');}}));
  await openSite(page);
  await page.getByTitle('English').click();
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await page.getByTitle('Português do Brasil').click();
  await expect(page.locator('html')).toHaveAttribute('lang','pt-BR');
});

test('acessibilidade WCAG A e AA em português e inglês', async ({page}) => {
  test.setTimeout(90000);
  await openSite(page);
  await expect(page.locator('.hero-title')).toHaveCSS('opacity','1');
  await audit(page);
  await page.setViewportSize({width:390,height:844});
  await page.getByTitle('English').click();
  await audit(page);
  await openSite(page, '?lang=en#fintrack');
  await expect(page.locator('main > section')).toHaveCSS('opacity','1');
  await audit(page);
  await page.locator('pre').focus();
  await expect(page.locator('pre')).toBeFocused();
  await page.locator('.skip-link').press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await expect(page.locator('h1')).toHaveText('FinTrack');
});

test('planeta sem WebGL e preferência de reduzir movimento', async ({page}) => {
  await page.addInitScript(() => {
    const native = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type,...args) {
      return type === 'webgl2' ? null : native.call(this, type, ...args);
    };
  });
  await openSite(page);
  await expect(page.locator('.planet-fallback')).toHaveCSS('opacity','1');
  await expect(page.locator('.planet-orbit-node').first()).toHaveCSS('animation-play-state','paused');
  const coords = await page.locator('.planet-orbit-node').evaluateAll(nodes => nodes.map(n=>getComputedStyle(n).transform));
  expect(new Set(coords).size).toBe(techOrbit.length);
  await page.addStyleTag({content: '.planet-orbit-icon, .planet-fallback span {pointer-events: auto}'});
  // Inspect the stacking order at the center of a far and a near badge.
  const topElement = index => page.locator('.planet-orbit-icon').nth(index).evaluate(el => {
    const r = el.getBoundingClientRect();
    const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    return hit?.closest('.planet-orbit-icon') ? 'badge' : hit?.closest('.planet-fallback') ? 'planet' : 'outside';
  });
  await expect.poll(() => topElement(3)).toBe('planet');
  await expect.poll(() => topElement(10)).toBe('badge');
  await page.emulateMedia({reducedMotion:'no-preference'});
  await expect(page.locator('.planet-orbit-node').first()).toHaveCSS('animation-play-state','running');
});

test('ícones correspondem às tecnologias dos projetos publicados', () => {
  const technologies = new Set(projects.flatMap(p => p.tech));
  expect(techOrbit).toHaveLength(14);
  for (const item of techOrbit) expect(technologies.has(item.label),item.label).toBe(true);
  expect(projects.every(p => p.repo.startsWith(personal.github + '/') && (p.desktop || p.mobile))).toBe(true);
});

// Read the actual rendered pixels only in tests. The production renderer
// can discard its drawing buffer as soon as a frame has been presented.
function keepFrames() {
  const getContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function(kind, opts) {
    return getContext.call(this, kind, kind === 'webgl2' ? {...opts,preserveDrawingBuffer:true} : opts);
  };
}

function inspectOrbit(canvas) {
  const gl = canvas.getContext('webgl2');
  const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
  const data = new Uint8Array(w * h * 4);
  gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, data);
  let colors = 0, moment = 0, behind = 0, front = 0;
  for (let i = 0; i < w*h; i++) {
    const r=data[i*4], g=data[i*4+1], b=data[i*4+2];
    // The blue and green badges, the yellow Python logo and the white
    // Next.js logo are distinct from the red surface inside the disk.
    if (Math.max(g,b) < r + 30 && !(g > 185 && r > 180)) continue;
    const x = (i % w) / w - .5, y = Math.floor(i / w) / h - .5;
    colors++;
    moment += i;
    if (y > 0 && x*x + y*y < .19**2) behind++;
    if (y < 0 && x*x + y*y < .21**2) front++;
  }
  return {colors, moment, behind, front};
}

test('o planeta oculta a parte traseira da órbita e deixa a frente visível', async ({page, browserName}) => {
  await page.addInitScript(keepFrames);
  await openSite(page);
  if (browserName !== 'chromium' && !await page.evaluate(() => !!document.createElement('canvas').getContext('webgl2'))) {
    // Check a full half-turn in the native CSS renderer on headless devices.
    await expect(page.locator('[data-renderer=fallback]')).toBeVisible();
    const node = page.locator('.planet-orbit-node').first();
    for (const [phase, z] of [[0.25, '1'], [0.75, '4']]) {
      await node.evaluate((el, phase) => el.style.setProperty('--phase', -phase), phase);
      await expect(node).toHaveCSS('z-index', z);
    }
    return;
  }
  const canvas = page.locator('[data-renderer=webgl] canvas');
  await expect(canvas).toBeVisible({timeout:15000});
  await expect(page.locator('.planet-icon-orbit')).toBeHidden();
  const sample = await canvas.evaluate(inspectOrbit);
  expect(sample.colors).toBeGreaterThan(250);
  expect(sample.behind).toBe(0);
  expect(sample.front).toBeGreaterThan(25);
});

test('3D, ícones em movimento, ponteiro e pausa', async ({page, browserName}) => {
  await page.addInitScript(keepFrames);
  await page.emulateMedia({reducedMotion: 'no-preference'});
  await openSite(page);
  const stage = page.locator('.planet-stage');
  const nodes = stage.locator('.planet-orbit-node');
  await expect(nodes).toHaveCount(techOrbit.length);
  expect(await nodes.evaluateAll(els => els.map(n=>n.title))).toEqual(techOrbit.map(t=>t.label));
  if (browserName === 'chromium') {
    await expect(stage).toHaveAttribute('data-renderer','webgl',{timeout:15000});
    await expect(stage.locator('canvas')).toBeVisible();
    expect(await stage.locator('canvas').evaluate(el=>el.getContext('webgl2').drawingBufferWidth)).toBeGreaterThan(250);
  }
  await expect(page.locator('.particle')).toHaveCount(34);
  await page.mouse.move(50,250);
  await expect(page.locator('html')).toHaveCSS('--mouse-x','50px');
  const webgl = await stage.getAttribute('data-renderer') === 'webgl';
  const positions = webgl
    ? async () => [(await stage.locator('canvas').evaluate(inspectOrbit)).moment]
    : () => nodes.evaluateAll(els => els.map(n=>getComputedStyle(n).transform));
  const start = await positions();
  await expect.poll(async () => (await positions()).every((pos,i)=>pos!==start[i])).toBe(true);
  await page.emulateMedia({reducedMotion: 'reduce'});
  await expect(page.locator('.cursor-spotlight')).toHaveCSS('display','none');
  await page.waitForTimeout(200);
  const paused = await positions();
  await page.waitForTimeout(300);
  expect(await positions()).toEqual(paused);
  if (browserName === 'chromium') {
    const canvas = stage.locator('canvas');
    await canvas.evaluate(el => {
      window.lose = el.getContext('webgl2').getExtension('WEBGL_lose_context');
      window.lose.loseContext();
    });
    await expect(stage).toHaveAttribute('data-renderer','fallback');
    await expect(stage.locator('.planet-fallback')).toHaveCSS('opacity','1');
    await page.evaluate(() => window.lose.restoreContext());
    await expect(stage).toHaveAttribute('data-renderer','webgl');
    await expect(canvas).toBeVisible();
  }
});
