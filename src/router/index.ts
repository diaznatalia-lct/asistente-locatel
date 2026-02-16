import { createRouter, createWebHistory } from 'vue-router'
import VitaFlow from '../views/VitaFlow.vue'

const routes = [
  { path: '/', name: 'Vita', component: VitaFlow },
  { 
    path: '/categoria',
    name: 'Categoria',
    component: () => import('../views/Categoria.vue')
  }
]
export default createRouter({
  history: createWebHistory(),
  routes
})
