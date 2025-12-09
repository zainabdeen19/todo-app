import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Fail if port is taken so Vite won't auto-pick the backend's port and cause a proxy loop
    strictPort: true,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        secure: false,
        configure: (proxy, options) => {
          // Prevent proxying back to the Vite server itself in case ports collide.
          proxy.on('proxyReq', (proxyReq, req, res, options) => {
            try {
              const host = req.headers.host || '';
              if (host.includes(String(options.target?.port || ''))) {
                // abort if proxy target looks like the current dev server
                proxyReq.abort();
              }
            } catch (_) {
              // ignore
            }
          });

          proxy.on('error', (err, req, res) => {
            console.error('Proxy error:', err);
            if (!res) return;
            try {
              if (!res.headersSent) {
                if (typeof (res as any).status === 'function' && typeof (res as any).json === 'function') {
                  // Express-like response
                  (res as any).status(500).json({ error: 'Proxy error', message: err.message });
                } else if (typeof (res as any).writeHead === 'function') {
                  // Node's http.ServerResponse
                  (res as any).writeHead(500, { 'Content-Type': 'application/json' });
                  (res as any).end(JSON.stringify({ error: 'Proxy error', message: err.message }));
                }
              }
            } catch (e) {
              // swallow errors when writing the error response
              try { (res as any).end(); } catch (_) { /* ignore */ }
            }
          });
        }
      }
    }
  }
})