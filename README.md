# dahdor.gg

Static link hub for `dahdor`, deployed to [dahdor.gg](https://dahdor.gg) on Cloudflare Workers Static Assets.

Built with Bun 1.5 and zero runtime dependencies: TypeScript static generation, EN/ES language toggle (`dahdor-lang`), Lacquer Crimson design system matching `mc.dahdor.gg`, and strict CSP headers.

## Structure

- `src/links.ts` — Data-driven channel and community links (adding a link is a single object entry)
- `src/i18n.ts` — Bilingual EN/ES copy shared between static HTML rendering and the client script
- `src/icons.ts` — Inline monochrome SVG brand and platform icons
- `src/styles.ts` — Lacquer Crimson palette, grid/glow backdrop, and reduced-motion-safe transitions
- `src/render.ts` — Static HTML renderer
- `src/client.ts` — Minimal client language switcher bundled to `dist/app.js`
- `public/` — Brand favicons, touch/OG icons, and Cloudflare `_headers`

## Edge Redirects

Short redirect paths on `dahdor.gg` (such as `/discord` and `/mods`) are managed as Cloudflare Single Redirect Rules at the zone edge. Because Cloudflare evaluates Single Redirect Rules before Custom Domain Workers, those paths resolve directly at the edge without invoking this Worker, and `wrangler.jsonc` keeps `not_found_handling: "none"`.

## Development

Requires [Bun 1.5+](https://bun.sh).

```sh
bun install
bun run build    # Generate static site into dist/
bun run preview  # Serve dist/ at http://127.0.0.1:4173
bun run verify   # Format, lint, type check, tests, and production build
```
