import { createRouter, createWebHistory } from 'vue-router'
import TauxChanges from '../views/TauxChanges.vue'
import TauxChangesCompo from '../views/TauxChangesCompo.vue'

const routes = [
  { path: '/',            component: TauxChanges },
  { path: '/composition', component: TauxChangesCompo }
]

export default createRouter({
  history: createWebHistory(),
  routes
})