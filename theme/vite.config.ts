import { cpSync, createReadStream, existsSync, statSync } from 'node:fs'
import { extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { type Plugin, defineConfig } from 'vite'

const sharedAssets = resolve(fileURLToPath(new URL('..', import.meta.url)), 'assets')

const MIME: Record<string, string> = {
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
}

function sharedAssetsPlugin(): Plugin {
  return {
    name: 'msa-shared-assets',
    configureServer(server) {
      server.middlewares.use('/assets', (req, res, next) => {
        const rel = decodeURIComponent((req.url ?? '/').split('?')[0]).replace(/^\/+/, '')
        const file = resolve(sharedAssets, rel)
        if (!file.startsWith(sharedAssets) || !existsSync(file) || !statSync(file).isFile())
          return next()
        const type = MIME[extname(file).toLowerCase()]
        if (type)
          res.setHeader('Content-Type', type)
        createReadStream(file).pipe(res)
      })
    },
    writeBundle(options) {
      if (options.dir && existsSync(sharedAssets))
        cpSync(sharedAssets, join(options.dir, 'assets'), { recursive: true })
    },
  }
}

export default defineConfig({
  plugins: [sharedAssetsPlugin()],
  server: {
    fs: {
      allow: [sharedAssets],
    },
  },
  resolve: {
    alias: [
      { find: /^\/assets\/(.*)/, replacement: `${sharedAssets}/$1` },
    ],
  },
})
