import { realpathSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Under Bazel's processwrapper-sandbox, inputs in cwd are symlinks to execroot
// while outputs must be written to cwd/dist. Aligning root with realpath keeps
// HTML/chunk names relative while letting Rolldown follow pnpm symlinks.
const root = dirname(realpathSync('index.html'))

export default defineConfig({
  root,
  plugins: [vue()],
  build: {
    outDir: resolve('dist'),
    emptyOutDir: true
  },
  resolve: {
    alias: {
      '@': resolve(root, 'src')
    }
  }
})
