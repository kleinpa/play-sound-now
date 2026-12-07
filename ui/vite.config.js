import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Under Bazel every input is a symlink into the execroot; preserveSymlinks
// keeps resolved paths sandbox-relative for aspect_rules_js + Vite 8.
export default defineConfig({
  plugins: [vue()],
  resolve: {
    preserveSymlinks: true,
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
