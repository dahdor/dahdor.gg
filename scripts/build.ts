import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { renderHtml } from '../src/render.ts';
import { STYLES_CSS } from '../src/styles.ts';

export async function buildSite(rootDir: string = join(import.meta.dir, '..')): Promise<void> {
  const outdir = join(rootDir, 'dist');
  const publicDir = join(rootDir, 'public');

  rmSync(outdir, { recursive: true, force: true });
  mkdirSync(outdir, { recursive: true });

  const clientBuild = await Bun.build({
    entrypoints: [join(rootDir, 'src', 'client.ts')],
    outdir,
    naming: 'app.js',
    target: 'browser',
    format: 'iife',
    minify: true,
  });

  if (!clientBuild.success) {
    for (const log of clientBuild.logs) {
      console.error(log);
    }
    throw new Error('Failed to bundle client script');
  }

  writeFileSync(join(outdir, 'styles.css'), STYLES_CSS, 'utf8');
  writeFileSync(join(outdir, 'index.html'), renderHtml('en'), 'utf8');

  cpSync(publicDir, outdir, { recursive: true });
}

if (import.meta.main) {
  await buildSite();
}
