import { defineConfig } from 'vite';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// В сборку попадают все страницы из корня charts-lab (index.html и страницы вариантов вроде shares.html),
// иначе vite собирает только index.html
const root = fileURLToPath(new URL('.', import.meta.url));
const input = Object.fromEntries(
  readdirSync(root)
    .filter((f) => f.endsWith('.html'))
    .map((f) => [f.slice(0, -5), root + f]),
);

export default defineConfig({ base: './', build: { manifest: true, rollupOptions: { input } } });
