<template>
  <a :href="card.link" target="_blank" rel="noopener noreferrer" class="case-card">
    <!-- Top accent bar -->
    <div class="card-accent"></div>

    <div class="card-body">
      <!-- Icon + Title row -->
      <div class="card-header">
        <div class="card-icon">{{ iconChar }}</div>
        <h3 class="card-title">{{ card.title }}</h3>
      </div>

      <!-- Tags -->
      <div class="card-tags">
        <span
          v-for="(tags, category) in card.tags"
          :key="category"
          class="tag-group"
        >
          <span class="tag-category">{{ category }}</span>
          <span
            v-for="tag in tags"
            :key="tag"
            class="tag"
          >
            {{ tag }}
          </span>
        </span>
      </div>

      <!-- Description -->
      <p class="card-desc">{{ card.description }}</p>

      <!-- Link arrow -->
      <div class="card-link">
        <span>查看详情</span>
        <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  </a>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  card: {
    type: Object,
    required: true
  }
})

const icons = ['', '◇', '△', '□', '○', '⬡', '', '▽', '◎']

const iconChar = computed(() => {
  return icons[(props.card.id - 1) % icons.length]
})
</script>

<style scoped>
.case-card {
  display: block;
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;
  position: relative;
}

.case-card:hover {
  border-color: #2dd4bf;
  box-shadow: 0 8px 24px rgba(45, 212, 191, 0.1);
  transform: translateY(-2px);
}

.card-accent {
  height: 3px;
  background: linear-gradient(90deg, #2dd4bf, #5eead4, #99f6e4);
}

.card-body {
  padding: 24px;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;
}

.card-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #f0fdfa, #ccfbf1);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: #0f766e;
  flex-shrink: 0;
}

.card-title {
  font-size: 17px;
  font-weight: 700;
  color: #1e293b;
  letter-spacing: 0.3px;
}

.card-tags {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
}

.tag-group {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.tag-category {
  font-size: 11px;
  color: #94a3b8;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  min-width: 52px;
}

.tag {
  display: inline-block;
  padding: 3px 10px;
  font-size: 12px;
  color: #0f766e;
  background: #f0fdfa;
  border: 1px solid #99f6e4;
  border-radius: 4px;
  font-weight: 500;
}

.card-desc {
  font-size: 14px;
  color: #64748b;
  line-height: 1.7;
  margin-bottom: 20px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-link {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: #2dd4bf;
  transition: gap 0.2s;
}

.case-card:hover .card-link {
  gap: 10px;
}

.arrow-icon {
  width: 16px;
  height: 16px;
}
</style>