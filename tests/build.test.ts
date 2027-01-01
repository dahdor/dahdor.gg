import { beforeAll, describe, expect, test } from 'bun:test';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { buildSite } from '../scripts/build.ts';
import { COPY } from '../src/i18n.ts';
import { SECTIONS, SITE_CONFIG } from '../src/links.ts';
import { META_CSP, renderHtml } from '../src/render.ts';
import type { CopyKey } from '../src/types.ts';

const ROOT = join(import.meta.dir, '..');
const DIST = join(ROOT, 'dist');

describe('dahdor.gg static build', () => {
  let html = '';
  let headers = '';
  let appJs = '';

  beforeAll(async () => {
    await buildSite(ROOT);
    html = readFileSync(join(DIST, 'index.html'), 'utf8');
    headers = readFileSync(join(DIST, '_headers'), 'utf8');
    appJs = readFileSync(join(DIST, 'app.js'), 'utf8');
  });

  test('renders all expected channel and community links', () => {
    const expectedHrefs = [
      'https://www.youtube.com/@dahdor',
      'https://www.twitch.tv/dahdor',
      'https://kick.com/dahdor',
      'https://www.tiktok.com/@dahdor',
      'https://x.com/dahdxr',
      'https://www.instagram.com/dahdxr/',
      'https://dahdor.gg/discord',
      'https://discord.gg/HuJZWET6HU',
    ];

    for (const href of expectedHrefs) {
      expect(html).toContain(`href="${href}"`);
    }

    expect(html).not.toContain('mc.dahdor.gg');
    expect(html.toLowerCase()).not.toContain('smp');
    expect(html.toLowerCase()).not.toContain('minecraft');

    const totalConfigured = SECTIONS.reduce((sum, section) => sum + section.items.length, 0);
    expect(totalConfigured).toBe(expectedHrefs.length);
  });

  test('includes footer contact, portfolio link, and lowercase brand wordmark', () => {
    expect(html).toContain(`href="mailto:${SITE_CONFIG.email}"`);
    expect(html).toContain(`>${SITE_CONFIG.email}<`);
    expect(html).toContain(`href="${SITE_CONFIG.devUrl}"`);
    expect(html).toContain(`${SITE_CONFIG.devLabel}`);
    expect(html).toContain('<h1 class="hero-title">dahdor</h1>');
    expect(html).toContain('<span class="brand-wordmark">dahdor</span>');
  });

  test('covers every data-i translation key in EN and ES and bundles translations in app.js', () => {
    const keys = [...html.matchAll(/data-i="([^"]+)"/g)].map((m) => m[1] as CopyKey);
    expect(keys.length).toBeGreaterThan(0);

    for (const key of keys) {
      expect(COPY.en[key]).toBeTruthy();
      expect(COPY.es[key]).toBeTruthy();
    }

    const esHtml = renderHtml('es');
    expect(esHtml).toContain('<html lang="es">');
    expect(esHtml).toContain(`<meta name="description" content="${COPY.es.description}">`);
    expect(esHtml).toContain(COPY.es.sectionChannels);
    expect(esHtml).toContain(COPY.es.sectionCommunity);
    expect(html).not.toContain('hero-sub');
    expect(esHtml).not.toContain('hero-sub');

    expect(appJs).toContain('dahdor-lang');
    expect(appJs).toContain(COPY.es.sectionChannels);
    expect(appJs).toContain(COPY.en.sectionChannels);
    expect(appJs).toContain(COPY.es.descDiscord);
    expect(appJs).toContain(COPY.en.descDiscord);
  });

  test('has no broken local asset references in dist/', () => {
    const localRefs = [...html.matchAll(/(?:href|src)="(\/[^"]*)"/g)]
      .map((m) => m[1] ?? '')
      .filter((ref) => ref !== '/');

    expect(localRefs.length).toBeGreaterThan(0);

    for (const ref of localRefs) {
      const target = join(DIST, ref.slice(1));
      expect(existsSync(target)).toBe(true);
    }

    expect(existsSync(join(DIST, 'icon-512.png'))).toBe(true);
  });

  test('includes strict CSP, canonical URL, and Open Graph / Twitter meta tags', () => {
    expect(html).toContain(`http-equiv="Content-Security-Policy"`);
    expect(html).toContain(META_CSP.replaceAll("'", '&#39;'));
    expect(META_CSP).not.toContain('unsafe-inline');
    expect(META_CSP).not.toContain('unsafe-eval');
    expect(META_CSP).not.toContain('frame-ancestors');

    expect(headers).toContain("Content-Security-Policy: default-src 'none'");
    expect(headers).toContain("frame-ancestors 'none'");
    expect(headers).toContain('X-Content-Type-Options: nosniff');
    expect(headers).toContain('X-Frame-Options: DENY');

    expect(html).toContain('<link rel="canonical" href="https://dahdor.gg/">');
    expect(html).toContain('<meta property="og:url" content="https://dahdor.gg/">');
    expect(html).toContain('<meta property="og:image" content="https://dahdor.gg/icon-512.png">');
    expect(html).toContain('<meta name="twitter:card" content="summary">');
  });
});
