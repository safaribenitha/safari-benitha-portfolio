import path from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));

export function viteOptions() {
  return {
    root,
    configFile: false,
    cacheDir: 'node_modules/.vite',
    plugins: [react()],
  };
}

export { root };
