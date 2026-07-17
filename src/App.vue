<template>
  <div class="app-layout">
    <Sidebar :activeKey="activeKey" @nav-click="scrollToSection" />
    <main class="app-content" ref="mainContent">
      <section
        v-for="(group, idx) in allGroups"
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
import { ref } from 'vue'
import Sidebar from './components/Sidebar.vue'
import ModuleCard from './components/ModuleCard.vue'
import { pages } from './data/modules.js'

const mainContent = ref(null)
const activeKey = ref('portal')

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

const allGroups = [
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
  background: #f1f5f9;
  overflow-y: auto;
  height: 100vh;
  scroll-behavior: smooth;
}

.section-group {
  margin: 0 32px 32px;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}

.section-group:first-child {
  margin-top: 32px;
}

.section-topbar {
  background: #fff;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 22px 28px;
}

.section-accent {
  width: 4px;
  height: 24px;
  border-radius: 2px;
  flex-shrink: 0;
}

.section-title {
  font-size: 17px;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: 0.3px;
}

.grid-container {
  padding: 24px 28px 28px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  background: #f8fafc;
}
</style>