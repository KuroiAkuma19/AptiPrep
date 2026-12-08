import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

function jsonProfilesPlugin() {
  const dataDir = path.resolve(process.cwd(), 'data')
  const filePath = path.join(dataDir, 'profiles.json')

  return {
    name: 'aptiprep-json-profiles',
    configureServer(server) {
      server.middlewares.use('/api/profiles', (req, res, next) => {
        if (req.method === 'GET') {
          try {
            if (!fs.existsSync(filePath)) {
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ exists: false }))
              return
            }
            const raw = fs.readFileSync(filePath, 'utf8')
            const parsed = JSON.parse(raw)
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ exists: true, store: parsed }))
          } catch (err) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Failed to read profiles.json' }))
          }
          return
        }

        if (req.method === 'POST' || req.method === 'PUT') {
          let body = ''
          req.on('data', chunk => {
            body += chunk
            if (body.length > 5 * 1024 * 1024) req.destroy()
          })
          req.on('end', () => {
            try {
              const parsed = JSON.parse(body)
              if (!parsed || typeof parsed !== 'object' || !parsed.profiles) {
                res.statusCode = 400
                res.end(JSON.stringify({ error: 'Invalid profile payload' }))
                return
              }
              fs.mkdirSync(dataDir, { recursive: true })
              fs.writeFileSync(filePath, JSON.stringify(parsed, null, 2) + '\n', 'utf8')
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ ok: true, path: 'data/profiles.json' }))
            } catch {
              res.statusCode = 400
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ error: 'Invalid JSON' }))
            }
          })
          return
        }

        next()
      })
    }
  }
}

export default defineConfig({
  plugins: [react(), jsonProfilesPlugin()],
  base: "/AptiPrep",
  server: {
    watch: {
      ignored: ['**/data/**']
    }
  }
})
