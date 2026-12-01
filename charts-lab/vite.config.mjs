import { defineConfig } from 'vite';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Кроме index.html собираем перенаправления со старых адресов шаблонов.
const root = fileURLToPath(new URL('.', import.meta.url));
const input = Object.fromEntries(
  readdirSync(root)
    .filter((f) => f.endsWith('.html'))
    .map((f) => [f.slice(0, -5), root + f]),
);

export default defineConfig({ base: './', build: { manifest: true, rollupOptions: { input } } });
