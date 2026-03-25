import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // LightningCSS doesn't understand some of Tailwind v4's new @theme/@utility rules.
    // Disable CSS minification so the build succeeds without requiring additional dependencies.
    cssMinify: false,
  },
})