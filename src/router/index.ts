import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/about', name: 'about', component: () => import('../views/About.vue') },
    { path: '/services', name: 'services', component: () => import('../views/Services.vue') },
    { path: '/cases', name: 'cases', component: () => import('../views/Cases.vue') },
    { path: '/contact', name: 'contact', component: () => import('../views/Contact.vue') },
  ],
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  }
})

export default router