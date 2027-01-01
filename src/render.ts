import { COPY } from './i18n.ts';
import {
  ARROW_UP_RIGHT_SVG,
  DDR_MARK_SVG,
  GLOBE_SVG,
  KATANA_RULE_SVG,
  PLATFORM_ICONS,
} from './icons.ts';
import { SECTIONS, SITE_CONFIG } from './links.ts';
import type { Lang, LinkItem, LinkSection } from './types.ts';

export const META_CSP =
  "default-src 'none'; style-src 'self'; script-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none';";

export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderLinkCard(item: LinkItem, lang: Lang): string {
  const dict = COPY[lang];
  const noteHtml = item.noteKey
    ? `<span class="link-note" data-i="${escapeHtml(item.noteKey)}">${escapeHtml(dict[item.noteKey])}</span>`
    : '';

  return `<li class="link-item">
          <a class="link-card" href="${escapeHtml(item.href)}" target="_blank" rel="noopener noreferrer">
            <span class="link-left">
              <span class="link-icon" aria-hidden="true">${PLATFORM_ICONS[item.icon]}</span>
              <span class="link-body">
                <span class="link-name">${escapeHtml(item.label)}</span>
                ${noteHtml}
              </span>
            </span>
            <span class="link-right">
              <span class="link-handle">${escapeHtml(item.handle)}</span>
              ${ARROW_UP_RIGHT_SVG}
            </span>
          </a>
        </li>`;
}

function renderSection(section: LinkSection, lang: Lang): string {
  const dict = COPY[lang];
  const headingId = `section-${section.id}`;
  const cards = section.items.map((item) => renderLinkCard(item, lang)).join('\n');

  return `<section class="link-section" aria-labelledby="${escapeHtml(headingId)}">
        <h2 class="section-label" id="${escapeHtml(headingId)}" data-i="${escapeHtml(section.titleKey)}">${escapeHtml(dict[section.titleKey])}</h2>
        <ul class="link-list">
${cards}
        </ul>
      </section>`;
}

export function renderHtml(lang: Lang = 'en'): string {
  const dict = COPY[lang];
  const sectionsHtml = SECTIONS.map((section) => renderSection(section, lang)).join('\n');
  const ogImage = `${SITE_CONFIG.canonicalUrl}icon-512.png`;

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <meta http-equiv="Content-Security-Policy" content="${escapeHtml(META_CSP)}">
  <meta name="theme-color" content="#0E0E10">
  <title>${escapeHtml(dict.title)}</title>
  <meta name="description" content="${escapeHtml(dict.description)}">
  <link rel="canonical" href="${escapeHtml(SITE_CONFIG.canonicalUrl)}">
  <meta property="og:title" content="${escapeHtml(SITE_CONFIG.brandName)}">
  <meta property="og:description" content="${escapeHtml(dict.description)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${escapeHtml(SITE_CONFIG.canonicalUrl)}">
  <meta property="og:image" content="${escapeHtml(ogImage)}">
  <meta property="og:image:width" content="512">
  <meta property="og:image:height" content="512">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${escapeHtml(SITE_CONFIG.brandName)}">
  <meta name="twitter:description" content="${escapeHtml(dict.description)}">
  <meta name="twitter:image" content="${escapeHtml(ogImage)}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon-180.png">
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <header class="site-nav">
    <a class="brand-lockup" href="/" aria-label="${escapeHtml(SITE_CONFIG.brandName)}">
      ${DDR_MARK_SVG}
      <span class="brand-sep" aria-hidden="true"></span>
      <span class="brand-wordmark">${escapeHtml(SITE_CONFIG.brandName)}</span>
    </a>
    <nav class="nav-right" aria-label="Quick links">
      <a class="nav-link" href="${escapeHtml(SITE_CONFIG.mcUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(SITE_CONFIG.mcNavLabel)} <span aria-hidden="true">&#8599;</span></a>
      <span class="nav-sep" aria-hidden="true"></span>
      <button type="button" class="lang-btn" id="lang-btn" aria-label="${escapeHtml(dict.langLabel)}">${GLOBE_SVG}<span id="lang-code">${lang.toUpperCase()}</span></button>
    </nav>
  </header>
  <main class="hub-main">
    <header class="hero">
      <h1 class="hero-title">${escapeHtml(SITE_CONFIG.brandName)}</h1>
      ${KATANA_RULE_SVG}
      <p class="hero-sub" data-i="subtitle">${escapeHtml(dict.subtitle)}</p>
    </header>
    <div class="sections">
${sectionsHtml}
    </div>
  </main>
  <footer class="site-footer">
    <a href="mailto:${escapeHtml(SITE_CONFIG.email)}">${escapeHtml(SITE_CONFIG.email)}</a>
    <a href="${escapeHtml(SITE_CONFIG.devUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(SITE_CONFIG.devLabel)} <span aria-hidden="true">&#8599;</span></a>
  </footer>
  <script src="/app.js"></script>
</body>
</html>
`;
}
