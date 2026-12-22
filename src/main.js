import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/styles/main.css'

const redirect = new URLSearchParams(window.location.search).get('redirect')
if (redirect) {
  try {
    const target = new URL(redirect, window.location.origin)
    if (target.origin === window.location.origin && redirect.startsWith('/') && !redirect.startsWith('//')) {
      window.history.replaceState({}, '', `${target.pathname}${target.search}${target.hash}`)
    }
  } catch {
    // Ignore invalid redirect values.
  }
}

createApp(App).use(router).mount('#app')
