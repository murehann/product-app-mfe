import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { useWishlistStore } from './stores/wishlists'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.provide('wishlistStore', useWishlistStore())

app.mount('#app')
