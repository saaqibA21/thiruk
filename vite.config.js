import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { handler as geminiHandler } from './netlify/functions/gemini.js'

function attachGeminiProxy(middlewares, apiKey) {
  const handleProxy = (req, res) => {
    if (apiKey && !process.env.GEMINI_API_KEY) {
      process.env.GEMINI_API_KEY = apiKey;
    }
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', async () => {
      try {
        const result = await geminiHandler({
          httpMethod: req.method,
          body: Buffer.concat(chunks).toString('utf8')
        });
        res.statusCode = result.statusCode;
        Object.entries(result.headers || {}).forEach(([k, v]) => res.setHeader(k, v));
        res.end(result.body);
      } catch {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'Local Gemini proxy error' }));
      }
    });
  };
  middlewares.use('/api/gemini', handleProxy);
  middlewares.use('/.netlify/functions/gemini', handleProxy);
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    base: './',
    plugins: [
      react(),
      {
        name: 'gemini-server-proxy',
        configureServer(server) {
          attachGeminiProxy(server.middlewares, env.GEMINI_API_KEY);
        },
        configurePreviewServer(server) {
          attachGeminiProxy(server.middlewares, env.GEMINI_API_KEY);
        }
      }
    ],
    server: {
      port: 5174,
      strictPort: true,
      proxy: {
        '/api/log': {
          target: 'http://localhost:5175',
          changeOrigin: true
        }
      }
    }
  };
})
