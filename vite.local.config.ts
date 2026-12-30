// Local development config only — used by `npm run dev`.
// Figma Make serves `figma:asset/<hash>.png` imports itself. Locally we map
// them to matching files under src/imports, or a grey placeholder if missing.
import { defineConfig, mergeConfig, type Plugin } from 'vite'
import fs from 'fs'
import path from 'path'
import baseConfig from './vite.config'

const PREFIX = 'figma:asset/'
const PLACEHOLDER =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="100%" height="100%" fill="#ddd"/><text x="50%" y="50%" text-anchor="middle" fill="#888" font-family="sans-serif" font-size="24">Image missing locally</text></svg>',
  )

function indexImages(dir: string, map = new Map<string, string>()) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) indexImages(full, map)
    else if (!map.has(entry.name)) map.set(entry.name, full)
  }
  return map
}

function figmaAssets(): Plugin {
  const images = indexImages(path.resolve(__dirname, 'src'))
  return {
    name: 'local-figma-assets',
    enforce: 'pre',
    resolveId(id) {
      if (!id.startsWith(PREFIX)) return null
      const file = images.get(id.slice(PREFIX.length))
      if (file) return file
      console.warn(`[local-figma-assets] missing ${id}, using placeholder`)
      return '\0' + id
    },
    load(id) {
      if (id.startsWith('\0' + PREFIX)) return `export default ${JSON.stringify(PLACEHOLDER)}`
      return null
    },
  }
}

export default mergeConfig(baseConfig, defineConfig({
  plugins: [figmaAssets()],
  optimizeDeps: { exclude: [] },
}))
