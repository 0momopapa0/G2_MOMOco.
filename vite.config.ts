import { readFileSync } from 'node:fs'
import { defineConfig, loadEnv } from 'vite'
import { tokenMiddleware } from './server/token-middleware.mjs'
import { summaryMiddleware } from './server/summary-middleware.mjs'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const https = env.DEV_TLS_CERT && env.DEV_TLS_KEY
    ? { cert: readFileSync(env.DEV_TLS_CERT), key: readFileSync(env.DEV_TLS_KEY) }
    : undefined
  return {
    base: './',
    plugins: [{
      name: 'development-stt-token',
      configureServer(server) {
        server.middlewares.use(tokenMiddleware(env.SONIOX_API_KEY))
        server.middlewares.use(summaryMiddleware(env.OPENAI_API_KEY, env.OPENAI_SUMMARY_MODEL || undefined))
      },
    }],
    server: { host: true, port: 5173, https },
    build: { target: 'esnext' },
  }
})
