import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import Home from './views/Home.vue'
import FAQ from './views/FAQ.vue'
import Download from './views/Download.vue'
import './assets/css/globals.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/faq', component: FAQ },
    { path: '/download', component: Download }
  ]
})

const app = createApp(App)
app.use(router)
app.mount('#app')
