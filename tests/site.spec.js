import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { projects, personal } from '../src/data/portfolio.js';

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

for (const width of [320, 390, 720, 768, 912, 1366, 1920]) {
  test('layout ' + width, async ({ page }) => {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('response', res => { if (res.status() >= 400) errors.push(res.url()); });
    await page.setViewportSize({width, height: 850});
    await page.goto('./');
    await expect(page.locator('h1')).toHaveText(/Jonatha.*Figueiredo/);
    await page.locator('#projects .text-button').click();
    for (const lang of ['pt-BR', 'en']) {
      await page.locator('button[lang="' + lang + '"]').click();
      await images(page);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      expect(await page.locator('h1').evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
      expect(await page.locator('header').evaluate(header => {
        const nav = header.querySelector('nav').getBoundingClientRect();
        return !nav.width || (nav.right < header.querySelector('.tools').getBoundingClientRect().left
          && nav.left > header.querySelector('.brand').getBoundingClientRect().right);
      })).toBeTruthy();
    }
    expect(errors).toEqual([]);
  });
}

test('idioma, persistência e link em inglês', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await page.getByRole('button', {name: 'English'}).click();
  await expect(page).toHaveTitle(/Full-Stack Developer/);
  await page.goto('./');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.goto('?lang=pt-BR#about');
  await expect(page.getByText('Sobre mim', {exact: false})).toBeInViewport();
  await page.goto('?lang=en#wikiai');
  await expect(page.getByRole('dialog')).toContainText('ZIM collections');
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.getByRole('button', {name: 'WikiAI Offline'})).toBeInViewport();
});

test('menu móvel e navegação por teclado', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.goto('./');
  const button = page.locator('.menu-button');
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('nav a').first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(button).toBeFocused();
  await button.click();
  await page.getByRole('link', {name:'Contato'}).click();
  await expect(page.locator('nav')).toBeHidden();
  await expect(page.locator('form')).toBeInViewport();
  await page.locator('footer a').click();
  await expect(page.locator('h1')).toBeInViewport();
});

test('filtros, histórico, foco e próxima ficha', async ({page}) => {
  await page.goto('./');
  await page.getByRole('link', {name:'Ver projetos'}).click();
  await expect(page.locator('article')).toHaveCount(3);
  await page.getByRole('button',{name:'Ver todos'}).click();
  for (const [type, name] of [['web','Web'], ['mobile','Mobile'], ['infra','Infraestrutura']]) {
    await page.getByRole('button',{name, exact:true}).click();
    await expect(page.locator('article button')).toHaveText(projects.filter(p => p.types.includes(type)).map(p => p.title));
  }
  await page.getByRole('button',{name:'English'}).click();
  await expect(page.locator('article')).toHaveCount(2);
  const first = page.locator('article button').first();
  await first.click();
  await expect(page.locator('dialog')).toContainText('Survival Server');
  await page.getByRole('button',{name:'Next project'}).click();
  await expect(page.locator('dialog')).toContainText('Backup Guardian');
  await page.goBack();
  await expect(page.locator('dialog')).toHaveCount(0);
  await expect(first).toBeFocused();
  await page.goForward();
  await expect(page.locator('dialog')).toContainText('Backup Guardian');
  await page.getByRole('button',{name:'Close'}).click();
  await expect(page.locator('dialog')).toHaveCount(0);
});

test('telas originais, mockups, fotos e repositórios', async ({page}) => {
  await page.goto('./');
  await page.locator('#projects .text-button').click();
  for (const p of projects) {
    await page.getByRole('button',{name:p.title,exact:true}).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toContainText(p.pt.detail);
    if(p.photo && p.desktop) await dialog.locator('summary').click();
    await images(page);
    for (const type of ['desktop','mobile']) {
      if (!p[type]) continue;
      await expect(dialog.locator('.' + type + ' img')).toHaveAttribute('src', './project-screenshots/' + p[type]);
      await expect(dialog.locator('a[href="./project-screenshots/' + p[type] + '"]')).toHaveCount(1);
    }
    if (p.repo) await expect(dialog.locator('.primary')).toHaveAttribute('href', personal.github + '/' + p.repo);
    else await expect(dialog.locator('.primary')).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
  }
});

test('contato valida campos e copia o e-mail sem transmitir o formulário', async ({page}) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', {
    value: { writeText(value) { window.copied = value; } },
  }));
  await page.goto('./#contact');
  await page.locator('form button').click();
  await expect(page.locator('input[name=name]')).toBeFocused();
  await page.locator('input[name=name]').fill('Teste');
  await page.locator('input[name=email]').fill('sem-arroba');
  await page.locator('textarea').fill('Mensagem de teste');
  expect(await page.locator('form').evaluate(form => form.checkValidity())).toBeFalsy();
  await page.locator('input[name=email]').fill('teste@example.com');
  expect(await page.locator('form').evaluate(form => form.checkValidity())).toBeTruthy();
  await expect(page.locator('.email a')).toHaveAttribute('href', 'mailto:' + personal.email);
  await page.locator('.email button').click();
  await expect(page.getByRole('status')).toHaveText('E-mail copiado');
  expect(await page.evaluate(() => window.copied)).toBe(personal.email);
});

test('conteúdo funciona com armazenamento desativado', async ({page}) => {
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', {get(){throw new Error('blocked');}}));
  await page.goto('./?lang=en');
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await page.getByRole('button',{name:'Português do Brasil'}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','pt-BR');
});

test('WCAG A e AA em português e inglês, inclusive com diálogo aberto', async ({page}) => {
  await page.goto('./');
  await page.locator('#projects .text-button').click();
  await audit(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button',{name:'English'}).click();
  await audit(page);
  await page.locator('article button').first().click();
  await page.locator('dialog').waitFor();
  await audit(page);
});
