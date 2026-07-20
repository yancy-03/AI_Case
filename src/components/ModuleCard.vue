<template>
  <component :is="module.link ? 'a' : 'div'"
    v-bind="module.link ? { href: module.link, target: '_blank', rel: 'noopener noreferrer' } : {}"
    class="module-card" :style="{ '--card-accent': accentColor }">
    <div class="card-accent-bar"></div>
    <div class="card-body">
      <div class="card-header">
        <h3 class="card-name">{{ module.name }}</h3>
        <span v-if="module.status" :class="['status-badge', statusClass]">{{ statusLabel }}</span>
      </div>
      <p class="card-desc">{{ module.description }}</p>
      <div class="card-footer">
        <span class="products-tags">
          <span
            v-for="p in module.products.split(' · ')"
            :key="p"
            class="product-tag"
          >{{ p }}</span>
        </span>
        <span class="detail-link">
          查看详情
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="detail-arrow">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </span>
      </div>
    </div>
    <div class="card-glow"></div>
  </component>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  module: { type: Object, required: true }
})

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

const accentColor = computed(() => {
  const hash = props.module.name.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0)
  return accents[hash % accents.length]
})

const statusMap = {
  building: '在建中',
  completed: '已完成',
  launched: '新上线'
}

const statusLabel = computed(() => statusMap[props.module.status] || '')

const statusClass = computed(() => `status-${props.module.status}`)
</script>

<style scoped>
.module-card {
  position: relative;
  display: flex;
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  overflow: hidden;
  transition: all var(--transition-slow);
  cursor: pointer;
  text-decoration: none;
  isolation: isolate;
}

.module-card:hover {
  border-color: transparent;
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.card-accent-bar {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: var(--card-accent);
  border-radius: 0 2px 2px 0;
  opacity: 0;
  transition: opacity var(--transition-base);
}

.module-card:hover .card-accent-bar {
  opacity: 1;
}

.card-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 22px 24px;
  z-index: 1;
}

.card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 8px;
}

.card-name {
  font-size: 15px;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.4;
  transition: color var(--transition-base);
  flex: 1;
}

.status-badge {
  flex-shrink: 0;
  font-size: 10.5px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 20px;
  white-space: nowrap;
  letter-spacing: 0.3px;
}

.status-building {
  background: rgba(251, 191, 36, 0.12);
  color: #92400e;
}

.status-completed {
  background: rgba(59, 130, 246, 0.1);
  color: #1e40af;
}

.status-launched {
  background: rgba(16, 185, 129, 0.1);
  color: #065f46;
}

.module-card:hover .card-name {
  background: var(--card-accent);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.card-desc {
  font-size: 12.5px;
  color: var(--color-text-secondary);
  line-height: 1.7;
  margin-bottom: 14px;
  flex: 1;
}

.card-footer {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
}

.products-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  flex: 1;
  min-width: 0;
}

.product-tag {
  font-size: 10.5px;
  font-weight: 500;
  color: var(--color-text-muted);
  background: var(--color-bg-alt);
  border-radius: 5px;
  padding: 2px 8px;
  white-space: nowrap;
  transition: all var(--transition-fast);
}

.module-card:hover .product-tag {
  color: var(--color-text-secondary);
  background: var(--color-border-light);
}

.detail-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--color-primary);
  white-space: nowrap;
  flex-shrink: 0;
  transition: all var(--transition-base);
  opacity: 0.75;
  padding-bottom: 2px;
}

.module-card:hover .detail-link {
  opacity: 1;
  gap: 8px;
}

.detail-arrow {
  width: 15px;
  height: 15px;
  transition: transform var(--transition-base);
}

.module-card:hover .detail-arrow {
  transform: translateX(2px);
}

.card-glow {
  position: absolute;
  inset: -1px;
  border-radius: var(--radius-lg);
  background: var(--card-accent);
  opacity: 0;
  z-index: -1;
  transition: opacity var(--transition-slow);
  filter: blur(8px);
}

.module-card:hover .card-glow {
  opacity: 0.06;
}
</style>
