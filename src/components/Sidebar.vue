<template>
  <aside class="sidebar">
    <div class="sidebar-header">
      <div class="logo-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/>
          <path d="M2 17l10 5 10-5"/>
          <path d="M2 12l10 5 10-5"/>
        </svg>
      </div>
      <div class="logo-text">
        <h2 class="sidebar-title">AI 控制台</h2>
        <span class="sidebar-subtitle">Enterprise Platform</span>
      </div>
    </div>
    <div class="perspective-toggle">
      <button
        :class="['toggle-btn', { active: perspective === 'dev' }]"
        @click="$emit('perspective-change', 'dev')"
      >用户</button>
      <button
        :class="['toggle-btn', { active: perspective === 'user' }]"
        @click="$emit('perspective-change', 'user')"
      >治理能力</button>
    </div>
    <nav class="sidebar-nav">
      <div v-for="group in navGroups" :key="group.title" class="nav-group">
        <div class="nav-group-title">{{ group.title }}</div>
        <div
          v-for="item in group.items"
          :key="item.key"
          :class="['nav-item', { active: activeKey === item.key }]"
          @click="$emit('nav-click', item.key)"
        >
          <span class="nav-icon" v-html="item.icon"></span>
          <span class="nav-label">{{ item.label }}</span>
          <span v-if="activeKey === item.key" class="nav-indicator"></span>
        </div>
      </div>
    </nav>
    <div class="sidebar-footer">
      <div class="footer-dot"></div>
      <span>v1.0 · All Systems Operational</span>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { userNavGroups } from '../data/Modules2.js'

const props = defineProps({
  activeKey: { type: String, default: 'portal' },
  perspective: { type: String, default: 'dev' }
})

const emit = defineEmits(['nav-click', 'perspective-change'])

const devGroups = [
  {
    title: '体验与管理层',
    items: [
      {
        key: 'portal',
        label: '门户与体验',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>'
      }
    ]
  },
  {
    title: 'Agent编排与生命周期层',
    items: [
      {
        key: 'agent',
        label: 'Agent 编排与生命周期',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="5" r="3"/><path d="M12 8v3"/><rect x="8" y="12" width="8" height="8" rx="2"/></svg>'
      }
    ]
  },
  {
    title: '模型网关与路由层',
    items: [
      {
        key: 'gateway',
        label: '模型网关与智能路由',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg>'
      },
      {
        key: 'model-catalog',
        label: '模型目录与资源管理',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/></svg>'
      }
    ]
  },
  {
    title: '知识、工具与集成层',
    items: [
      {
        key: 'knowledge',
        label: '知识库与检索增强',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>'
      },
      {
        key: 'tools',
        label: '工具与 API 集成',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>'
      }
    ]
  },
  {
    title: '治理、运营与基础设施层',
    items: [
      {
        key: 'security',
        label: '安全合规与内容治理',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
      },
      {
        key: 'operations',
        label: '运营观测与分析',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>'
      },
      {
        key: 'infra',
        label: '基础设施与部署运维',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><circle cx="6" cy="6" r="0.5" fill="currentColor"/><circle cx="6" cy="18" r="0.5" fill="currentColor"/></svg>'
      }
    ]
  }
]

const navGroups = computed(() => props.perspective === 'user' ? userNavGroups : devGroups)
</script>

<style scoped>
.sidebar {
  width: 272px;
  min-height: 100vh;
  background: linear-gradient(180deg, #fafcfd 0%, #f6f9fb 100%);
  border-right: 1px solid var(--color-border-light);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  position: relative;
}

.sidebar-header {
  padding: 28px 24px 24px;
  display: flex;
  align-items: center;
  gap: 14px;
  border-bottom: 1px solid var(--color-border-light);
}

.logo-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, var(--color-primary-light), var(--color-primary-dark));
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(13, 148, 136, 0.25);
}

.logo-icon svg {
  width: 22px;
  height: 22px;
}

.logo-text {
  display: flex;
  flex-direction: column;
}

.sidebar-title {
  font-size: 18px;
  font-weight: 800;
  color: var(--color-text);
  letter-spacing: -0.3px;
  line-height: 1.3;
}

.sidebar-subtitle {
  font-size: 10px;
  font-weight: 500;
  color: var(--color-text-muted);
  letter-spacing: 1.5px;
  text-transform: uppercase;
}

.perspective-toggle {
  display: flex;
  margin: 4px 14px;
  padding: 3px;
  background: var(--color-bg-alt);
  border-radius: var(--radius-sm);
  gap: 2px;
}

.toggle-btn {
  flex: 1;
  padding: 8px 0;
  border: none;
  border-radius: 6px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  background: transparent;
  color: var(--color-text-muted);
  transition: all 0.25s ease;
  letter-spacing: 0.3px;
}

.toggle-btn:hover {
  color: var(--color-text-secondary);
}

.toggle-btn.active {
  background: #fff;
  color: var(--color-primary-dark);
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}

.sidebar-nav {
  padding: 16px 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow-y: auto;
  flex: 1;
}

.nav-group {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 14px;
}

.nav-group-title {
  font-size: 10.5px;
  font-weight: 700;
  color: var(--color-text-muted);
  letter-spacing: 1.2px;
  text-transform: uppercase;
  padding: 4px 14px 6px;
}

.nav-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 14px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all var(--transition-base);
  color: var(--color-text-secondary);
  font-size: 13.5px;
  font-weight: 500;
}

.nav-item:hover {
  color: var(--color-text);
  background: var(--color-bg-alt);
}

.nav-item.active {
  color: var(--color-primary-dark);
  font-weight: 600;
  background: linear-gradient(135deg, var(--color-primary-bg), #e6fffa);
}

.nav-icon {
  position: relative;
  z-index: 1;
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform var(--transition-base);
}

.nav-item:hover .nav-icon {
  transform: scale(1.1);
}

.nav-item.active .nav-icon {
  color: var(--color-primary);
}

.nav-icon svg {
  width: 18px;
  height: 18px;
}

.nav-label {
  position: relative;
  z-index: 1;
  white-space: normal;
  line-height: 1.5;
}

.nav-indicator {
  position: absolute;
  right: 12px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-primary);
  animation: indicatorIn 0.3s ease;
}

@keyframes indicatorIn {
  from { transform: scale(0); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.sidebar-footer {
  padding: 16px 24px;
  border-top: 1px solid var(--color-border-light);
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  color: var(--color-text-muted);
  font-weight: 500;
}

.footer-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 6px rgba(34, 197, 94, 0.5);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
</style>
