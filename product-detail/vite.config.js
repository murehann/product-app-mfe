import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'
import federation from '@originjs/vite-plugin-federation'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    tailwindcss(),
    federation({
      name: 'ProductDetail',
      filename: 'remoteEntry.js',
      exposes: {
        './ProductView': './src/views/ProductView.vue',
      },
      shared: ['vue', 'pinia', 'vue-router'],
    }),
  ],
  preview: {
    port: 4174,
  },
  build: { minify: false, cssCodeSplit: false },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
