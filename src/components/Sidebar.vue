<template>
  <aside class="sidebar">
    <div class="sidebar-header">
      <h2 class="sidebar-title">AI管理控制台</h2>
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
        </div>
      </div>
    </nav>
  </aside>
</template>

<script setup>
defineProps({
  activeKey: { type: String, default: 'portal' }
})

defineEmits(['nav-click'])

const navGroups = [
  {
    title: '体验与管理层',
    items: [
      {
        key: 'portal',
        path: '/portal',
        label: '门户与体验',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>'
      }
    ]
  },
  {
    title: 'Agent编排与生命周期层',
    items: [
      {
        key: 'agent',
        path: '/agent',
        label: 'Agent 编排与生命周期',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a4 4 0 014 4v2a4 4 0 01-8 0V6a4 4 0 014-4z"/><path d="M16 14H8a4 4 0 00-4 4v2h16v-2a4 4 0 00-4-4z"/></svg>'
      }
    ]
  },
  {
    title: '模型网关与路由层',
    items: [
      {
        key: 'gateway',
        path: '/gateway',
        label: '模型网关与智能路由',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16v16H4z"/><path d="M9 9h6v6H9z"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/></svg>'
      },
      {
        key: 'model-catalog',
        path: '/model-catalog',
        label: '模型目录与资源管理',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 10h8M8 14h4"/></svg>'
      }
    ]
  },
  {
    title: '知识、工具与集成层',
    items: [
      {
        key: 'knowledge',
        path: '/knowledge',
        label: '知识库与检索增强',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>'
      },
      {
        key: 'tools',
        path: '/tools',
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
        path: '/security',
        label: '安全合规与内容治理',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
      },
      {
        key: 'operations',
        path: '/operations',
        label: '运营观测与分析',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="M7 16l4-8 4 4 5-9"/></svg>'
      },
      {
        key: 'infra',
        path: '/infra',
        label: '基础设施与部署运维',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/></svg>'
      }
    ]
  }
]
</script>

<style scoped>
.sidebar {
  width: 260px;
  min-height: 100vh;
  background: #fff;
  border-right: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

.sidebar-header {
  padding: 28px 24px 20px;
  border-bottom: 1px solid #f1f5f9;
}

.sidebar-title {
  font-size: 20px;
  font-weight: 800;
  background: linear-gradient(135deg, #14b8a6, #0d9488);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: 0.5px;
}

.sidebar-nav {
  padding: 12px 12px 24px;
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
  margin-top: 12px;
}

.nav-group-title {
  font-size: 11px;
  font-weight: 700;
  color: #94a3b8;
  letter-spacing: 1px;
  padding: 6px 14px 4px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s ease;
  color: #475569;
  font-size: 14px;
  font-weight: 500;
  margin: 0 2px;
}

.nav-item:hover {
  background: #f1f5f9;
  color: #1e293b;
}

.nav-item.active {
  background: #f0fdfa;
  color: #0f766e;
  font-weight: 600;
}

.nav-icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.nav-icon svg {
  width: 18px;
  height: 18px;
}

.nav-label {
  white-space: normal;
  line-height: 1.4;
}
</style>