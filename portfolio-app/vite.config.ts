import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'serve-public-subdirectories',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (req.url && req.url.startsWith('/p/')) {
            const cleanUrl = req.url.split('?')[0].replace(/\/+$/, '');
            const candidate = path.join(server.config.publicDir, cleanUrl, 'index.html');
            if (fs.existsSync(candidate)) {
              req.url = `${cleanUrl}/index.html`;
            }
          }
          next();
        });
      },
    },
  ],
});
