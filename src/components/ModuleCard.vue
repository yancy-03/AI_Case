<template>
  <a :href="module.link" target="_blank" rel="noopener noreferrer" class="module-card">
    <h3 class="card-name">{{ module.name }}</h3>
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
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="detail-arrow">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </span>
    </div>
  </a>
</template>

<script setup>
defineProps({
  module: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.module-card {
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 14px;
  padding: 24px;
  border: 1px solid #e8ecf1;
  transition: all 0.3s ease;
  cursor: pointer;
  text-decoration: none;
}

.module-card:hover {
  border-color: #2dd4bf;
  box-shadow: 0 12px 36px rgba(45, 212, 191, 0.08), 0 4px 12px rgba(0, 0, 0, 0.04);
  transform: translateY(-3px);
}

.card-name {
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.4;
  margin-bottom: 10px;
}

.card-desc {
  font-size: 13px;
  color: #64748b;
  line-height: 1.75;
  margin-bottom: 16px;
  flex: 1;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 14px;
  border-top: 1px solid #f1f5f9;
}

.products-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.product-tag {
  font-size: 11px;
  font-weight: 500;
  color: #64748b;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 3px 10px;
  white-space: nowrap;
}

.detail-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: #0d9488;
  white-space: nowrap;
  flex-shrink: 0;
  transition: gap 0.25s ease;
}

.module-card:hover .detail-link {
  gap: 10px;
}

.detail-arrow {
  width: 16px;
  height: 16px;
}
</style>