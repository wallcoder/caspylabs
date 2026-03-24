import MainLayout from '@/views/layouts/MainLayout.vue'
import Home from '@/views/pages/Home.vue'
import { createRouter, createWebHistory } from 'vue-router'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'main-layout',
      component: MainLayout,
      children: [
        {
          path: '',
          name: 'home',
          component: Home
        }
      ]

    },
  ],
})

export default router
