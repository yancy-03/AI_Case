<template>
  <div class="app-layout">
    <Sidebar
      :activeKey="activeKey"
      :perspective="perspective"
      @nav-click="scrollToSection"
      @perspective-change="switchPerspective"
    />
    <main class="app-content" ref="mainContent">
      <section
        v-for="(group, idx) in currentGroups"
        :key="group.key"
        :id="group.key"
        class="section-group"
      >
        <div class="section-topbar">
          <div class="section-header">
            <span class="section-accent" :style="{ background: accents[idx % accents.length] }"></span>
            <h2 class="section-title">{{ group.title }}</h2>
          </div>
        </div>
        <div class="grid-container">
          <ModuleCard
            v-for="mod in group.modules"
            :key="mod.name"
            :module="mod"
            @mouseenter="activeKey = group.key"
          />
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Sidebar from './components/Sidebar.vue'
import ModuleCard from './components/ModuleCard.vue'
import { pages } from './data/modules.js'
import { userPages } from './data/Modules2.js'

const mainContent = ref(null)
const activeKey = ref('portal')
const perspective = ref('dev')

const accents = [
  'linear-gradient(135deg, #14b8a6, #0d9488)',
  'linear-gradient(135deg, #6366f1, #4f46e5)',
  'linear-gradient(135deg, #f59e0b, #d97706)',
  'linear-gradient(135deg, #3b82f6, #2563eb)',
  'linear-gradient(135deg, #ec4899, #db2777)',
  'linear-gradient(135deg, #8b5cf6, #7c3aed)',
  'linear-gradient(135deg, #10b981, #059669)',
  'linear-gradient(135deg, #f97316, #ea580c)',
  'linear-gradient(135deg, #06b6d4, #0891b2)'
]

const devGroups = [
  { key: 'portal', title: pages.portal.title, modules: pages.portal.modules, columns: pages.portal.columns },
  { key: 'agent', title: pages.agent.title, modules: pages.agent.modules, columns: pages.agent.columns },
  { key: 'gateway', title: pages.gateway.title, modules: pages.gateway.modules, columns: pages.gateway.columns },
  { key: 'model-catalog', title: pages['model-catalog'].title, modules: pages['model-catalog'].modules, columns: pages['model-catalog'].columns },
  { key: 'knowledge', title: pages.knowledge.title, modules: pages.knowledge.modules, columns: pages.knowledge.columns },
  { key: 'tools', title: pages.tools.title, modules: pages.tools.modules, columns: pages.tools.columns },
  { key: 'security', title: pages.security.title, modules: pages.security.modules, columns: pages.security.columns },
  { key: 'operations', title: pages.operations.title, modules: pages.operations.modules, columns: pages.operations.columns },
  { key: 'infra', title: pages.infra.title, modules: pages.infra.modules, columns: pages.infra.columns }
]

const userGroups = [
  { key: 'access', title: userPages.access.title, modules: userPages.access.modules, columns: userPages.access.columns },
  { key: 'cost', title: userPages.cost.title, modules: userPages.cost.modules, columns: userPages.cost.columns },
  { key: 'audit', title: userPages.audit.title, modules: userPages.audit.modules, columns: userPages.audit.columns },
  { key: 'quality', title: userPages.quality.title, modules: userPages.quality.modules, columns: userPages.quality.columns },
  { key: 'compliance', title: userPages.compliance.title, modules: userPages.compliance.modules, columns: userPages.compliance.columns },
  { key: 'data-gov', title: userPages['data-gov'].title, modules: userPages['data-gov'].modules, columns: userPages['data-gov'].columns },
  { key: 'change', title: userPages.change.title, modules: userPages.change.modules, columns: userPages.change.columns },
  { key: 'ops-gov', title: userPages['ops-gov'].title, modules: userPages['ops-gov'].modules, columns: userPages['ops-gov'].columns }
]

const currentGroups = computed(() => perspective.value === 'user' ? userGroups : devGroups)

function switchPerspective(p) {
  perspective.value = p
  // Reset activeKey to first item of the new perspective
  const firstKey = p === 'user' ? 'access' : 'portal'
  activeKey.value = firstKey
  // Scroll to top
  if (mainContent.value) {
    mainContent.value.scrollTop = 0
  }
}

function scrollToSection(key) {
  activeKey.value = key
  const el = document.getElementById(key)
  if (el && mainContent.value) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<style>
.app-layout {
  display: flex;
  min-height: 100vh;
}

.app-content {
  flex: 1;
  min-width: 0;
  background: var(--color-bg);
  overflow-y: auto;
  height: 100vh;
  scroll-behavior: smooth;
}

.section-group {
  margin: 0 28px 28px;
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: box-shadow var(--transition-base);
}

.section-group:hover {
  box-shadow: var(--shadow-md);
}

.section-group:first-child {
  margin-top: 28px;
}

.section-topbar {
  background: var(--color-surface);
}

.section-header {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 20px 28px;
}

.section-accent {
  width: 5px;
  height: 28px;
  border-radius: 3px;
  flex-shrink: 0;
}

.section-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text);
  letter-spacing: -0.2px;
}

.grid-container {
  padding: 20px 28px 28px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  background: var(--color-bg-alt);
}
</style>
