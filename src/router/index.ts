import { createRouter, createWebHistory } from 'vue-router'

import AttractionDetailView from '../views/AttractionDetailView.vue'
import AttractionsView from '../views/AttractionsView.vue'
import HomeView from '../views/HomeView.vue'
import MineView from '../views/MineView.vue'
import RoutesView from '../views/RoutesView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/attractions', name: 'attractions', component: AttractionsView },
    {
      path: '/attractions/:id',
      name: 'attraction-detail',
      component: AttractionDetailView
    },
    { path: '/routes', name: 'routes', component: RoutesView },
    { path: '/mine', name: 'mine', component: MineView }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
