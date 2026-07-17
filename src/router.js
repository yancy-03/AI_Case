import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', redirect: '/portal' },
  { path: '/portal', name: 'Portal', component: () => import('./views/PortalPage.vue') },
  { path: '/agent', name: 'Agent', component: () => import('./views/AgentPage.vue') },
  { path: '/gateway', name: 'Gateway', component: () => import('./views/GatewayPage.vue') },
  { path: '/model-catalog', name: 'ModelCatalog', component: () => import('./views/ModelCatalogPage.vue') },
  { path: '/knowledge', name: 'Knowledge', component: () => import('./views/KnowledgePage.vue') },
  { path: '/tools', name: 'Tools', component: () => import('./views/ToolsPage.vue') },
  { path: '/security', name: 'Security', component: () => import('./views/SecurityPage.vue') },
  { path: '/operations', name: 'Operations', component: () => import('./views/OperationsPage.vue') },
  { path: '/infra', name: 'Infra', component: () => import('./views/InfraPage.vue') }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router