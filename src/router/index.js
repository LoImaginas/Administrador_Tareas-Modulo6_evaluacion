import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import PendingTasksView from '../views/PendingTasksView.vue'
import AllTasksView from '../views/AllTasksView.vue'
import CompletedTasksView from '../views/CompletedTasksView.vue'

const routes = [

  { path: '/', component: HomeView },

  { path: '/pendientes', component: PendingTasksView },

  { path: '/todas', component: AllTasksView },

  { path: '/realizadas', component: CompletedTasksView }

]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router