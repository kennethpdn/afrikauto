import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

function devAdminApiPlugin() {
  return {
    name: 'afrik-auto-dev-admin-api',
    configureServer(server) {
      const envDir = server.config.envDir || server.config.root || process.cwd();
      const env = loadEnv('development', envDir, '');
      if (env.ADMIN_PASSWORD && !process.env.ADMIN_PASSWORD) {
        process.env.ADMIN_PASSWORD = env.ADMIN_PASSWORD;
      }
      if (env.AUTH_SECRET && !process.env.AUTH_SECRET) {
        process.env.AUTH_SECRET = env.AUTH_SECRET;
      }

      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split('?')[0];
        if (
          url !== '/api/admin/login' &&
          url !== '/api/admin/session' &&
          url !== '/api/admin/logout'
        ) {
          return next();
        }

        const chunks = [];
        req.on('data', (chunk) => chunks.push(chunk));
        req.on('end', async () => {
          try {
            if (chunks.length > 0) {
              req.body = Buffer.concat(chunks).toString('utf8');
            }

            const wrappedRes = Object.assign(res, {
              status(code) {
                res.statusCode = code;
                return wrappedRes;
              },
              json(payload) {
                res.setHeader('Content-Type', 'application/json; charset=utf-8');
                res.end(JSON.stringify(payload));
                return wrappedRes;
              }
            });

            if (url === '/api/admin/login') {
              const mod = await import('./api/admin/login.js');
              return mod.default(req, wrappedRes);
            }
            if (url === '/api/admin/session') {
              const mod = await import('./api/admin/session.js');
              return mod.default(req, wrappedRes);
            }
            if (url === '/api/admin/logout') {
              const mod = await import('./api/admin/logout.js');
              return mod.default(req, wrappedRes);
            }
          } catch {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ error: 'Erreur interne.' }));
          }
        });
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), devAdminApiPlugin()],
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});
