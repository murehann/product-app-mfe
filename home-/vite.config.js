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
      name: "Home",
      remotes: {
        "ProductDetail": "http://localhost:4174/assets/remoteEntry.js",
        "Wishlists": "http://localhost:4175/assets/remoteEntry.js",
      },
      shared: ['vue', 'pinia', 'vue-router']
    })
  ],
  server: {
    port: 5173
  },
  build: {
    port: 4173
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
