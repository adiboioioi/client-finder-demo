import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { opportunities } from './examples.mjs';
import { dashboard, evidencePage } from './views.mjs';
import { preview } from './preview.mjs';

export async function buildStatic(output) {
  await mkdir(output, { recursive: true });
  await Promise.all([
    writeFile(join(output, 'index.html'), dashboard(new URLSearchParams(), { root: './', suffix: '/', browserFilters: true })),
    writeFile(join(output, '.nojekyll'), ''),
    copyFile(new URL('./public/style.css', import.meta.url), join(output, 'style.css')),
    copyFile(new URL('./public/filter.js', import.meta.url), join(output, 'filter.js')),
    copyFile(new URL('./public/motion.js', import.meta.url), join(output, 'motion.js')),
    copyFile(new URL('./docs/dashboard.png', import.meta.url), join(output, 'og-image.png'))
  ]);

  const options = { root: '../../', suffix: '/' };
  for (const lead of opportunities) {
    const evidence = join(output, 'evidence', lead.id);
    const concept = join(output, 'preview', lead.id);
    await Promise.all([mkdir(evidence, { recursive: true }), mkdir(concept, { recursive: true })]);
    await Promise.all([
      writeFile(join(evidence, 'index.html'), evidencePage(lead, options)),
      writeFile(join(concept, 'index.html'), preview(lead, options))
    ]);
  }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  await buildStatic(process.argv[2] ?? 'dist');
}
