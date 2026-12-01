import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/user/:id', 
      name: 'user-detail',
      component: () => import('../views/UserDetailVIew.vue'),
      props: true 
    },
    {
      path: '/valeriy-sibirev',
      name: 'valeriy-sibirev',
      component: () => import('../views/UserDetailVIew.vue'),
      props: { id: '3' }
    },
    {
      path: '/teplyakova-lera',
      name: 'teplyakova-lera',
      component: () => import('../views/UserDetailVIew.vue'),
      props: { id: '2' }
    }
  ]
})

export default router
