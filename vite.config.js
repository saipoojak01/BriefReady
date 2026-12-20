import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Local-development helper.
 *
 * On Vercel, files inside /api become serverless functions automatically.
 * `vite` alone does not know about them, so this tiny plugin mounts
 * /api/analyze.js as middleware in the dev server. This means
 * `npm run dev` runs BOTH the React app and the API — no Vercel login needed.
 * It is only used in development; it is not part of the production build.
 */
function localApi() {
  return {
    name: 'local-api',
    configureServer(server) {
      server.middlewares.use('/api/analyze', async (req, res) => {
        // Give the handler the same helpers Vercel provides: res.status() and res.json()
        res.status = (code) => {
          res.statusCode = code;
          return res;
        };
        res.json = (data) => {
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify(data));
        };

        // Read and parse the body like Vercel does for JSON requests
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const raw = Buffer.concat(chunks).toString('utf8');
        try {
          req.body = raw ? JSON.parse(raw) : undefined;
        } catch {
          req.body = raw; // handler will answer with 400 for invalid JSON
        }

        try {
          const mod = await server.ssrLoadModule('/api/analyze.js');
          await mod.default(req, res);
        } catch (err) {
          console.error(err);
          res.status(500).json({ ok: false, error: { code: 'INTERNAL_ERROR', message: 'Dev API crashed.' } });
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localApi()],
});
